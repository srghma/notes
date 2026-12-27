# Con-Panqueque: Proved Theorems and Verification Status

## Scope & Method

- **Repository**: `/home/srghma/projects/con-panqueque`
- **Commit**: `73f2c16` ("Nat.pow with base 0 or 1; map the input file; limit workers by memory")
- **Method**: Source inspection of the current clone at HEAD. Builds were **not** run. The three git submodules (`deps/con-leche`, `deps/con-ron`, `deps/flapjack`) are **not initialized** (empty directories), so the repository cannot be compiled in its current state. All findings are from reading source files.
- **Scale**: 1000 Lean files (repository-owned, excluding `.git`, `deps/`, build artifacts), ~8811 theorem/lemma declarations across 915 files. This is a **non-exhaustive** list of headline results.

## Status Legend

| Status | Meaning |
|--------|---------|
| **PROVED** | Declaration with an actual proof, no `sorry`/`admit` in that declaration |
| **ASSUMED** | `sorry`, `axiom`, `Parameter`, `Conjecture`, `Hypothesis`, or explicit unverified assumption |
| **INTENDED** | Mentioned only as a goal/comment/README claim |
| **ABSENT** | No relevant declaration found |

---

## Headline Proved Results

### 1. Memory Layout: `ExprAt` Uniqueness and Monotonicity

**File**: `ConPanqueque/ExprRep.lean`

| Theorem | Line | Status | Description |
|---------|------|--------|-------------|
| `ConPanqueque.Rep.exprAt_unique` | 233 | **PROVED** | A pointer `p` in heap `h` represents at most one `ConLeche.Expr`: `ExprAt h p e → ExprAt h p e' → e = e'`. Proved by induction on the `ExprAt` derivation, using uniqueness of component predicates (`natAt_unique`, `nameAt_unique`, `levelAt_unique`, `levelsAt_unique`, `litAt_unique`, `strAt_unique`). |
| `ConPanqueque.Rep.exprAt_mono` | 89 | **PROVED** | `ExprAt` is monotone under heap extension: `Sub h h' → ExprAt h p e → ExprAt h' p e`. Essential for reasoning about an append-only arena. |
| `ConPanqueque.Rep.exprAt_data` | 70 | **PROVED** | Every expression node is a nonzero block with its packed data word at offset 8. |
| `ConPanqueque.Rep.strAt_unique` | 131 | **PROVED** | String uniqueness in the arena. |
| `ConPanqueque.Rep.natAt_unique` | 157 | **PROVED** | Natural number uniqueness (odd-tagged small values). |
| `ConPanqueque.Rep.nameAt_unique` | 164 | **PROVED** | Name uniqueness in the arena. |
| `ConPanqueque.Rep.levelAt_unique` | 186 | **PROVED** | Universe level uniqueness. |
| `ConPanqueque.Rep.levelsAt_unique` | 210 | **PROVED** | Level list uniqueness. |
| `ConPanqueque.Rep.litAt_unique` | 223 | **PROVED** | Literal uniqueness. |
| `ConPanqueque.Rep.exprDataBody_spec` | 113 | **PROVED** | The Pancake program `exprDataBody` correctly reads the data word at offset 8 of an `ExprAt` block. |

**Supporting predicates** (all in `ConPanqueque/ExprRep.lean` and `ConPanqueque/Rep.lean`):
- `ExprAt h p e` — separation logic predicate: a block `[tag, data, fields…]` per constructor of `ConLeche.Expr`
- `NameAt`, `LevelAt`, `LevelsAt`, `LitAt`, `StrAt`, `NatAt` — component predicates
- All have corresponding `_mono` (heap extension) and `_unique` theorems

### 2. Main Soundness Theorem (Sequential)

**File**: `ConPanqueque/Start/Main4.lean`

| Theorem | Line | Status | Description |
|---------|------|--------|-------------|
| `ConPanqueque.Start.main_pipeline_prelude` | 625 | **PROVED** | **The headline result.** If the emitted Pancake program `mainBody3` (with `die` replacement and constant narrowing) returns from the initial state, then: the read input parses via `ConLeche.Frontend.parseChunks`, con-leche's built-in prelude parses (`builtinPreludeE = .ok pre`), and con-leche's pure checker accepts the input prepared with that prelude: `∃ E, ConLeche.PureRun pins (preparePrelude pre r.decls).toList Env.empty E`. |
| `ConPanqueque.Start.main_pipeline_prelude_P` | 541 | **PROVED** | Same for the proved program `mainBody3P` (before `die` replacement and narrowing). |
| `ConPanqueque.Start.main_pipeline_prelude_D` | 596 | **PROVED** | Same for `mainBody3D` (after `die` replacement, before narrowing). |
| `ConPanqueque.Start.main_verdict3` | 510 | **PROVED** | Core verdict theorem for the full program. |
| `ConPanqueque.Start.core_verdict3` | 476 | **PROVED** | Core verdict for the program body. |
| `ConPanqueque.Start.parseChunks_one` | 529 | **PROVED** | Bridges the program's parse to con-leche's `parseChunks`. |

**Refinement chain** (each step proved):
1. `mainBody3P` (proved program) → `mainBody3D` (via `dieT_sim`, `ConPanqueque/Logic/Die.lean`)
2. `mainBody3D` → `mainBody3` (via `narrowT_sim`, `ConPanqueque/Logic/NarrowDefs.lean`)
3. Each failure exit `hang` replaced by tail call to `die` — only adds ways to stop

### 3. Main Soundness Theorem (Parallel Pool)

**File**: `ConPanqueque/Start/PoolTop.lean`

| Theorem | Line | Status | Description |
|---------|------|--------|-------------|
| `ConPanqueque.Start.main_pipeline_pool` | 185 | **PROVED** | Same conclusion as `main_pipeline_prelude` for the pool program `mainBodyPool`, under the additional hypothesis `ParallelAll procs` (every record position claimed by some process; all processes read the same input and pin file). |

### 4. Hash Function Refinement

**File**: `ConPanqueque/Hash.lean`

| Theorem | Line | Status | Description |
|---------|------|--------|-------------|
| `ConPanqueque.Hash.mixHashBody_spec` | ~95 | **PROVED** | The Pancake program `mixHashBody` correctly computes `leanMixHash` (the written-out definition of Lean's `lean_uint64_mix_hash`). |
| `ConPanqueque.Hash.eval_mixExp` | ~110 | **PROVED** | The Pancake expression `mixExp` evaluates to `leanMixHash`. |

### 5. Bridge to con-leche (Sequential Fold)

**File**: `ConPanqueque/Bridge/SeqFold.lean`

| Theorem | Line | Status | Description |
|---------|------|--------|-------------|
| `ConPanqueque.Bridge.SeqOK.fold` | 360 | **PROVED** | The sequential fold invariant: an accepting twin `checkDeclsPure .verified` run is an accepting con-leche `checkDeclsPure` run on the denoted stream. |
| `ConPanqueque.Bridge.kind_thm` | 153 | **PROVED** | Theorem declaration kind bridging. |
| `ConPanqueque.Bridge.kind_defn` | 222 | **PROVED** | Definition declaration kind bridging. |
| `ConPanqueque.Bridge.kind_opaque` | 178 | **PROVED** | Opaque declaration kind bridging. |
| `ConPanqueque.Bridge.kind_ind` | 516 | **PROVED** | Inductive declaration kind bridging. |
| `ConPanqueque.Bridge.kind_quot` | 481 | **PROVED** | Quotient declaration kind bridging. |
| `ConPanqueque.Bridge.kind_stdAx` | 540 | **PROVED** | Standard axiom kind bridging. |
| `ConPanqueque.Bridge.kind_sorry` | 365 | **PROVED** | `sorryAx` handling. |

### 6. Prelude Processing

**File**: `ConPanqueque/Prelude/`

The program parses con-leche's built-in prelude itself:
- `Prelude/Text.lean` — `preludeText_eq`: kernel-only definitional check of the `include_str` literal
- `Prelude/OverPass.lean` — `overP_spec`: the override pass matches con-leche's `frontOf`
- `Prelude/Hoist.lean` — hoist check makes `hoistTargets` empty
- `Prelude/Prep.lean`, `Prelude/Final.lean` — the fold runs over `(preparePrelude pre r.decls).toList`

---

## Assumptions and Gaps

### ASSUMED: `RuntimeAssumptions` (Hash.lean)

Five Lean runtime hash functions are **assumed** to equal their written-out definitions:
- `mixHash` = `leanMixHash`
- `mixHash32` = `leanMixHash32`
- `String.hash` = `leanStringHash`
- `ByteArray.hash` = `leanStringHash` of bytes
- `ConLeche.natHash` = `leanNatHash`

These were compared with the running Lean 4.37 runtime on sample values — **a test, not a proof**.

### ASSUMED: `System.Platform.numBits = 64`

64-bit platform assumption.

### ASSUMED: `ParallelAll` (PoolTop.lean, docs/SOUNDNESS.md A5)

For the parallel pool theorem only: the C harness must ensure every record position is claimed by some process, and all processes read the same input/pin file. This is a hand-verified assumption about `pancake/ffi_checker.c`.

### Standard Lean Axioms

The proofs use `propext`, `Classical.choice`, `Quot.sound` — the standard Lean axioms. No `sorry`, `native_decide`, or `bv_decide` in the proofs.

### Known Gaps (from STATUS.md)

1. **Not con-leche's real verdict**: The theorem reaches con-leche's *pure* checker at pin list `[]`, not the cached checker (`Cached.checkDecls`) that con-leche's executable uses.
2. **No completeness**: "con-leche accepts ⇒ port accepts" is not proved.
3. **Coverage gaps**: Several input shapes that con-leche accepts are rejected by the port (all sound rejections): JSON escapes in object keys, `-0`, certain header values, constructor records in different order, nested inductives through definitions, very large `Nat` powers, record indices with huge gaps, some tolerated axioms outside the three standard ones.
4. **Toolchain composition**: No theorem composes Flapjack's compiler correctness with the Pancake semantics used here — assumed to fit together.
5. **C harness**: `pancake/ffi_checker.c` is read by hand, not formally verified.

### No `sorry` in Proofs

A grep for `\bsorry\b` across all `ConPanqueque/**/*.lean` files finds only one match, in a **comment** (`ConPanqueque/T/Ind/ClassConst.lean:7`), not in any proof. There are no `axiom`, `Parameter`, `Conjecture`, or `Hypothesis` declarations in the repository-owned code.

---

## Model / Soundness / Completeness Assessment

### Consistency
**PROVED (relative)**: The main theorems are proved in Lean's kernel under the standard axioms plus `RuntimeAssumptions`. The Pancake semantics (Flapjack's Lean port) is used as the operational model.

### Soundness
**PROVED (one direction)**: If the compiled Pancake checker **accepts** an input, then con-leche's **pure** checker accepts it (prepared with the built-in prelude). This is the soundness direction: no false accepts relative to con-leche's pure checker.

### Completeness
**NOT PROVED**: The converse — if con-leche accepts, the port accepts — is not proved. Known counterexamples exist (see Coverage gaps above).

### Subject Reduction / Normalization
Not applicable in the traditional sense — this is a compiler correctness proof, not a type safety proof for a language. The "reduction" is the refinement chain from Pancake program to con-leche's pure checker.

### Semantic/Set-Theoretic Model
The Pancake operational semantics (Flapjack's `PanSemStateFiniteExact`) serves as the model. The separation logic (`ConPanqueque/Logic/Sep.lean`) provides the heap model for memory reasoning. No set-theoretic model of the source language is constructed.

---

## con-leche Dependency Status

| Submodule | Pinned Commit | Initialized? | Notes |
|-----------|--------------|--------------|-------|
| `deps/con-leche` | `e3f386af` | **NO** (empty directory) | From `leanprover/con-leche`. Provides `ConLeche.Expr`, `ConLeche.Frontend`, `ConLeche.PureRun`, etc. |
| `deps/con-ron` | `bec27833` | **NO** (empty directory) | From `flamingoponderado/con-ron`. Branch `env-subst-4.37`. Provides bridge theorems. |
| `deps/flapjack` | `cbf9ed06` | **NO** (empty directory) | From `flamingoponderado/flapjack`. Branch `lean-v4.37.0`. Provides Pancake syntax/semantics/compiler. |

**Critical**: All three submodules are empty. The repository **cannot be built** without `git submodule update --init`. The analysis above is from source inspection of the repository-owned code only; the dependency source is not present in this clone.

The `ConLeche.Expr` datatype (inherited from con-leche) is referenced throughout but its definition is not available in this clone. The `ExprAt` predicates in `ConPanqueque/ExprRep.lean` are written against `ConLeche.Expr` constructors (`bvar`, `fvar`, `sort`, `const`, `app`, `lam`, `forallE`, `letE`, `lit`, `proj`) — these match the description in `01-index.md`.
