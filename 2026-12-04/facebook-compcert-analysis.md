> https://research.meta.ai/blog/code-proof-for-everybody
>
> https://github.com/facebookresearch/leanified-hoare-logic vs https://github.com/facebookresearch/proofcert/ vs https://github.com/facebookresearch/lean-compcert/
>
>
> non of 3 is a dep of non of 3? whats the diff btw them?

### 1. Are none of the 3 a dependency of any of the others?

**Correct — none of the three is a build/code dependency of any of the others.** All three repositories explicitly build on **Lean 4 core only (`v4.35`), with no external Lean dependencies**:
* `leanified-hoare-logic`: `lake build (Lean 4.35, no dependencies)`
* `proofcert`: `Lean core only — no external Lean dependencies`
* `lean-compcert`: `Lean core only, no external dependencies`

**Important nuance on `proofcert` vs. `lean-compcert`:**
They share the same Lean 4 translation of CompCert 3.17's C semantics (`Csem`), and their READMEs link to each other as *related repositories*, **but `proofcert` does not import `lean-compcert`.** Instead, `proofcert` vendors only the C frontend/semantics subset inside its own `compcert-port/` directory. A big practical reason is **licensing**: `lean-compcert` includes CompCert's backend and is under CompCert's **INRIA Non-Commercial License only**, whereas the C semantics subset in `proofcert` comes from CompCert's dual-licensed files and is **LGPL-2.1-or-later / Apache-2.0** (explicitly avoiding the INRIA Non-Commercial license).

*(Note: A fourth repo mentioned in the blog post, `facebookresearch/code-proof`, is the coding-agent skill that ties this ecosystem together—for instance, using `proofcert` for its **Cert** lane.)*

---

### 2. What is the difference between them?

| Repo | What it is | Target Language | What it proves | License |
| :--- | :--- | :--- | :--- | :--- |
| **`leanified-hoare-logic` (LHL)** | Research lab & LLM verification benchmark | Toy imperative language (integers, arrays, loops, procedures; plus a separate `LHLConc` concurrency library) | Proves Hoare triples `{pre} prog {post}` using 4 methods (operational semantics, Hoare logic, WP, VCGen) to evaluate LLM provers | Apache-2.0 |
| **`proofcert`** | **Source-level C verifier** (powers the blog's **Cert** lane) | Real sequential **C** (exported to AST via Rust or OCaml/Rocq frontends) | Proves a specific C program has **no undefined behavior** and satisfies its **functional specification** against CompCert `Csem` | LGPL-2.1+ (CompCert `Csem` port) & Apache-2.0 (verifier/tools) |
| **`lean-compcert`** | **Certified C compiler & interpreter** (1-to-1 Lean 4 port of CompCert 3.17) | Full **C-to-x86-64** compilation pipeline | Proves **compiler correctness** (`backward_simulation`: the generated x86-64 assembly preserves the behavior of the source C program) | CompCert INRIA Non-Commercial only |

---

### Summary of their roles

1. **`leanified-hoare-logic` (The Theory / Lab)**
   A minimal, self-contained formalization of Hoare logic in Lean 4 over a small toy language. Meta uses it to benchmark how well LLMs prove programs using different verification styles (direct operational semantics vs. Hoare logic vs. weakest preconditions vs. VCGen). It is also the conceptual basis for the blog's **Breeze** mode (where LLMs vibe-translate code into an LHL-like intermediate language).

2. **`proofcert` (The C Program Verifier)**
   Takes real C code, parses it into CompCert's `Csyntax` AST, and uses a weakest-precondition calculus (`CsemDirect`) in Lean 4 to prove that **your C code is safe (no UB) and meets your spec**. It stops at the C semantics level and does not compile C to machine code.

3. **`lean-compcert` (The C Compiler & Semantics Port)**
   A full port of the entire CompCert 3.17 compiler from Rocq (Coq) to Lean 4, including the `Cexec` reference interpreter and the `x86c` compiler to x86-64 assembly. Rather than verifying properties of user C programs like `proofcert`, it proves that **the compiler itself** faithfully translates C to x86-64 assembly.

> is code repeated btw these 3? answer using matrix

**Yes — code/logic is heavily repeated between `proofcert` and `lean-compcert`, while `leanified-hoare-logic` shares essentially zero functional code with either.**

### 1. Pairwise Code Overlap Matrix

| | `leanified-hoare-logic` (LHL) | `proofcert` | `lean-compcert` |
| :--- | :--- | :--- | :--- |
| **`leanified-hoare-logic`** | — | **None** (different language, semantics, WP, and toolchain; only Meta repo boilerplate like `CONTRIBUTING.md`) | **None** (no CompCert code, no C semantics, no exporters) |
| **`proofcert`** | **None** | — | **High overlap in C frontend/semantics** (`Csem`, `Cstrategy`, `Memory`, `Globalenvs`, `Values`, s-exp loader, OCaml `csyntax2sexp` exporter, kernel replay scripts) |
| **`lean-compcert`** | **None** | **High overlap in C frontend/semantics** (same CompCert 3.17 lineage, though `lean-compcert` refactored to a 1-to-1 mirror layout `CompCert/<dir>/<File>.lean` and adds backend/x86_64) | — |

---

### 2. Component Presence Matrix (Where the duplication lives)

| Component / Functionality | `leanified-hoare-logic` | `proofcert` | `lean-compcert` | Notes on Repetition |
| :--- | :---: | :---: | :---: | :--- |
| **Toy Imperative Language (`LHL/Core.lean`) + `LHLConc`** | ✅ | ❌ | ❌ | Unique to LHL |
| **LLM Benchmark Harness (`runner/`, `grade/`, `tasks/`)** | ✅ | ❌ | ❌ | Unique to LHL |
| **CompCert 3.17 `Csem`, `Cstrategy`, `Memory`, `Globalenvs`, `Values` (Lean 4)** | ❌ | ✅ (`compcert-port/` + 6 files in `verifier/`) | ✅ (`CompCert/{lib,common,cfrontend}/`) | **Repeated** (same CompCert 3.17 definitions ported to Lean 4; `proofcert` vendors only the LGPL-dual subset to avoid INRIA Non-Commercial licensing) |
| **OCaml/Rocq `C -> sexp` Exporter (from CompCert frontend)** | ❌ | ✅ (`exporter/` `csyntax2sexp-lgpl`) | ✅ (`tools/csyntax2sexp`) | **Repeated concept/lineage** (`proofcert` adds a standalone Rust exporter `csyntax2sexp-rs` and strips non-LGPL files) |
| **Lean S-expression AST Loader** | ❌ | ✅ (`compcert-port/`) | ✅ (`CompCert/lean/exec/`) | **Repeated** (both decode `Csyntax` s-expressions into Lean) |
| **Lean Kernel Replay (`leanchecker` wrapper)** | ❌ | ✅ (`tools/replay.sh`) | ✅ (`tools/replay-kernel.sh`) | **Similar utility** (re-verifies compiled `.olean` declarations) |
| **C Weakest-Precondition Calculus & `LibcSpec` (`CsemDirect/WP/`)** | ❌ | ✅ (`verifier/`) | ❌ | Unique to `proofcert` |
| **CompCert Backend Passes, `Cexec` Interpreter & x86-64 Compiler (`x86c`)** | ❌ | ❌ | ✅ (`CompCert/{backend,x86,x86_64,driver}/`) | Unique to `lean-compcert` (not in `proofcert` due to scope and INRIA Non-Commercial license) |

### Key Takeaway
* **`leanified-hoare-logic`** is completely separate code-wise.
* **`proofcert`** and **`lean-compcert`** repeat the **CompCert 3.17 C frontend & memory model port** (and AST s-expression export/loading)—primarily because `proofcert` needed a dependency-free, **LGPL-2.1+ / Apache-2.0** subset without pulling in `lean-compcert`'s **INRIA Non-Commercial** compiler backend.
