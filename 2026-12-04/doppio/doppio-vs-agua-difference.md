# Doppio vs con-agua — why Doppio is much faster

## The short answer

| | Doppio | con-agua |
|---|---|---|
| **Language** | x86-64 assembly, written directly by AI ("neurocompiled") | A custom first-order language **L**, compiled by a **verified compiler** to x86-64 |
| **Compiler in the trusted path** | None. The binary *is* the proof. | Yes. `compile_correct` proves the compiler preserves semantics. |
| **Runtime in the trusted path** | None. | None (the verified part). `main.c` is a small trusted harness. |
| **Code generation** | Hand-tuned per function by the AI. | Generated mechanically from L by the verified compiler. |
| **Optimisation freedom** | Unlimited — the AI can pick registers, instruction order, branch layout, inline anything. | Limited to what the verified compiler can emit and the simulation proof can cover. |
| **Memory model** | Hand-managed single arena, fixed layout. | Fixed-size arrays, two tiers, explicit `abort` on overflow. |
| **Parallelism** | Single-threaded (one vCPU in the benchmark). | Optional `--jobs=N`; 6.2× speedup at 16 threads. |
| **Mathlib benchmark** | 55.76 s, 10.65 GiB peak RSS, 99 G user-space instructions (1 vCPU, 2026-12-24). | Not published on the same fixture; single-threaded perf is behind Doppio. |

Doppio is faster because **it is hand-written assembly with no compiler or verified-code-generation
overhead**, while con-agua's assembly is the output of a verified compiler that must preserve a
simulation relation to L, which limits the optimisations it can apply.

## The long answer — where the overhead lives

### 1. No compiler vs. a verified compiler

Doppio's README is explicit:

> "Neurocompiled" means that AI agents wrote it directly, with no compiler in between, down to the
> first instructions of the process.

The proof of Doppio talks about the bytes of the binary directly. There is no compiler correctness
theorem. The AI could:

- pick the best register assignment per function,
- reorder instructions to hide latencies,
- inline anything it wanted,
- lay out branches for the common case,
- use every x86-64 idiom (LEA tricks, `movzbl` for tag dispatch, etc.).

con-agua's assembly is the output of `ConAgua/Compiler/`, which must satisfy `compile_correct`:
the generated assembly must simulate the L program. The compiler is a pipeline
(inliner → bounds-check analysis → layout → entry stub), each step proved correct. That proof
constrains what the compiler can emit:

- The inliner has to preserve the simulation; it cannot inline across the simulation boundary
  freely.
- The layout is a static map (`Compiler.Tab.pos64`); the compiler cannot reshuffle memory to suit
  a hot path.
- Every call has to follow the calling convention the simulation proof knows about.

The DESIGN.md journal for con-agua calls this out directly:

> "the call overhead of a validator that is mostly small functions"

and lists deviations where the L code has to do extra work to stay in lock-step with the twin.

### 2. Hand-tuned hot paths vs. generated code

Look at `doppio/checker/asm/whnf.s`:

```asm
whnf:
    subq $1, 64(%r14)        ; fuel--
    jb cl_exhausted
    movzbl (%r15,%rdi,4), %eax   ; tag dispatch in 2 instructions
    cmpl $3, %eax
    je whnf__easy
    ...
```

The hot path of `whnf` — the single most-called function in a kernel checker — is a hand-tuned
sequence of maybe 10 instructions for the common case. The AI wrote it that way because it could
see the whole function and the profile.

con-agua's `whnf` is an L function in `ConAgua/Arena/`, compiled by the verified compiler. The
compiler emits a correct translation, but it cannot know which branches are hot; it cannot
rearrange the function around a profile; it must emit code that the simulation proof can relate
back to the L AST.

### 3. No runtime vs. a thin runtime

Doppio has no runtime at all. Memory is a single pre-sized arena; the only failure mode is
`cl_exhausted`, which triggers a single retry (`cl_again`). Fuel is one `subq; jb` per step.

con-agua's verified part also has no malloc, but it has:

- **Two-tier arrays** (tier 0 + tier 1, addressed by bit 40) to mirror con-ron's scratch/promoted
  memory. Every tiered access is `tierA a t`, a small piece of extra work.
- **Explicit abort on overflow** instead of a single retry. The L code has to check capacity and
  `abort` — more branches.
- **A C harness** (`main.c`) that does the I/O and thread spawning. Not in the verified path, but
  still work.

### 4. Single-threaded vs. parallel

Doppio's published Mathlib number is single-threaded: "We kept one AMD EPYC 9R14 vCPU online."

con-agua supports `--jobs=N` and reports 1.8×, 3.1×, 4.6×, 6.2× speedup at 2, 4, 8, 16 threads.
On a 20-core machine, con-agua at 16 threads would be ~6× faster than its single-threaded self —
but still, per the OVERVIEW, at the same order of magnitude as Doppio on one core. Doppio's
per-core efficiency is higher.

### 5. Proof strategy: bytes vs. compiler correctness

This is the deepest difference and the reason the speed gap exists at all.

- **Doppio's proof** is: *these bytes, decoded as x86-64, are the program I proved correct.*
  The trusted base is Kraken (x86 semantics) + the decoder (`AsmRead/`) + con-leche. No compiler.
  Because there is no compiler, there is no compiler overhead.

- **con-agua's proof** is: *the assembly simulates L, L simulates the twin, the twin simulates
  con-leche.* The trusted base is Kraken + the compiler correctness proof + the twin refinement
  proofs + con-leche. The compiler correctness proof is what lets con-agua write the checker in L
  instead of assembly — but it is also what forces the assembly to be a mechanical translation of
  L, with all the overhead that implies.

con-agua trades speed for **a different trusted base**: instead of trusting "the AI wrote correct
assembly," it trusts "the verified compiler preserves semantics." That is a meaningful gain in
assurance (the compiler is proved, the AI is not), and it is the whole point of con-agua's
existence. But it costs cycles.

### 6. What con-agua's own docs say about the cost

From `DESIGN.md`:

> "the call overhead of a validator that is mostly small functions"

> "The flat cost grows faster than linearly: each writer frames every field"

> "a round past 3/4 of the default region grows it in place ... performance (memory)"

The deviations log (`docs/deviations.md`) is full of entries labelled "performance" where the L
code has to do something slightly suboptimal to stay in lock-step with the twin or to fit the
verified compiler's model. Doppio has no such constraint — the AI could just write the fast
version.

## Summary

Doppio is faster because it is **assembly written directly by an AI with no compiler in the loop
and no simulation proof to satisfy**. con-agua is slower by design: it is the output of a
**verified compiler** translating a **small first-order language** whose semantics must be related
to a **twin** that mirrors con-ron. Every layer of that stack adds a little overhead; together
they add up to a meaningful per-core speed gap.

The trade-off is intentional:

- Doppio: fastest possible checked binary, trusted base = Kraken + decoder + con-leche.
- con-agua: a *different* trusted base = Kraken + verified compiler + twin + con-leche, at the
  cost of some cycles.

Both theorems end at con-leche. They just get there by different roads, and the roads have
different speed limits.
