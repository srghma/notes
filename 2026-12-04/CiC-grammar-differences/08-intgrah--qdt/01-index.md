Based on the analysis of `/home/srghma/projects/qdt`, this is a modern, highly innovative **Lean 4** project. It is not a metatheory proof or a kernel reimplementation, but rather a **Query-based Dependent Type (QDT) Elaborator**.

It implements a full dependent type theory with an **incremental computation engine** (similar to Rust's `salsa` or `rust-analyzer`), allowing it to re-elaborate only the parts of a file that have changed, making it suitable for building fast, responsive IDEs (as evidenced by the `vscode-qdt` and `zed-qdt` directories).

Here is the breakdown of the ASTs and the architecture ("flow").

---

### 1. The Term/Expr Grammars

QDT uses a layered architecture with three distinct representations of terms, moving from raw text to semantic values.

#### A. Frontend Syntax (`Qdt.Frontend.Ast` & `Cst`)
The parser produces a Concrete Syntax Tree (`Cst`) with source spans, which is then desugared into a simplified Abstract Syntax Tree (`Ast`).
```lean
inductive Ast : Type
  | node (kind : SyntaxNodeKind) (children : Array Ast)
  | ident (name : Name)
  | missing
```
*Note: It leverages Lean's native `SyntaxNodeKind` infrastructure for parsing, making it easy to integrate with Lean's tooling ecosystem.*

#### B. Core Theory Syntax (`Qdt.Theory.Syntax`)
This is the heart of the type theory: a pure, well-scoped representation using **de Bruijn indices** (`Idx n := Fin n`) for bound variables. It features universe polymorphism and metavariables (`mvar`) for elaboration.

```lean
inductive Ty : Nat → Type   -- Types
  | u {n} : Universe → Ty n
  | pi {n} : Name → BinderInfo → Ty n → Ty (n + 1) → Ty n
  | el {n} : Tm n → Ty n    -- 'el t' means the type of elements of 't'

inductive Tm : Nat → Type   -- Terms
  | u' {n} : Universe → Tm n
  | var {n} : Idx n → Tm n          -- Bound variable (de Bruijn index)
  | const {n} : Name → List Universe → Tm n
  | lam {n} : Name → BinderInfo → Ty n → Tm (n + 1) → Tm n
  | app {n} : Tm n → Tm n → Tm n
  | pi' {n} : Name → BinderInfo → Tm n → Tm (n + 1) → Tm n  -- Type-level Pi
  | proj {n} : Nat → Tm n → Tm n    -- Record projection
  | letE {n} : Name → Ty n → Tm n → Tm (n + 1) → Tm n
  | mvar {n} : MVarId → Tm n        -- Metavariable (hole to be filled)
```
**Key Innovation:** Both `Ty` and `Tm` use Lean 4's `@[computed_field]` to automatically derive a cached `hash' : UInt64`. This makes structural equality and hashing $O(1)$ after the first computation, which is **critical for incremental compilation**.

#### C. Semantic Values / NbE (`Qdt.Semantics`)
To check definitional equality and normalize terms, QDT uses **Normalization by Evaluation (NbE)**. Instead of manipulating syntax directly, it evaluates terms into a semantic domain.

```lean
inductive VTy : Nat → Type   -- Semantic Types
  | u {n} : Universe → VTy n
  | pi {n} : Name → BinderInfo → VTy n → ClosTy n → VTy n
  | el {n} : Neutral n → VTy n

inductive VTm : Nat → Type   -- Semantic Terms
  | u' {n} : Universe → VTm n
  | neutral {n} : Neutral n → VTm n       -- Stuck terms (e.g., applied variable)
  | lam {n} : Name → BinderInfo → VTy n → ClosTm n → VTm n
  | pi' {n} : Name → BinderInfo → VTm n → ClosTm n → VTm n
  | glued {n} : Neutral n → GluedKey → VTm n  -- Metavariables with constraints

inductive Neutral : Nat → Type
  | mk {n} : Head n → Spine n → Neutral n

inductive Spine : Nat → Type
  | nil {n} : Spine n
  | app {n} : Spine n → VTm n → Spine n
  | proj {n} : Spine n → Nat → Spine n
```
* **Neutral**: Represents a "stuck" computation (e.g., a variable applied to arguments: `x a b`).
* **ClosTy / ClosTm**: Closures that pair an environment (`Env`) with a syntax tree, delaying substitution until the function is actually applied.

---

### 2. The "Flow" (Architecture)

The system is designed as a pipeline of incremental queries.

```mermaid
graph TD
    A[Source Code .qdt] -->|Tree-sitter / Lean Parser| B(Cst + SourceMap)
    B -->|Desugar| C[Frontend Ast]
    C -->|Elaboration Query| D{Incremental Query Engine}

    D -->|1. infer / check| E[Bidirectional Elaboration]
    E -->|Fills mvars| F[Core Tm / Ty]

    D -->|2. WHNF / Conv| G[NbE Semantics VTy / VTm]
    G -->|Definitional Equality| H[Conversion.lean]

    D -->|Caches Results| I[(Query Cache)]
    I -.->|Invalidates on change| D

    E --> J[LSP: Hovers, Diagnostics, Completions]

    style D fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style G fill:#e8f5e9,stroke:#2e7d32
    style I fill:#f3e5f5,stroke:#6a1b9a
```

#### Step-by-Step Flow:

1. **Parsing & Desugaring**:
   The text is parsed into a `Cst` (Concrete Syntax Tree) with precise source spans. A desugaring pass converts this into the simplified `Ast`, and then into core `Tm`/`Ty` with unresolved metavariables (`mvar`).

2. **Incremental Query Engine (`Qdt.Incremental`)**:
   This is the standout feature. It implements a formalized, Salsa-like dependency graph:
   ```lean
   structure BuildConfig : Type 1 where
     I : Type          -- Inputs (e.g., file contents)
     V : I → Type      -- Input values
     Q : Type          -- Queries (e.g., `elabDecl`, `type`, `reduction`)
     R : Q → Type      -- Query results
     rel : Q → Q → Prop -- Dependency relation
     wf : WellFounded rel
   ```
   When a file changes, the engine only re-runs queries whose dependencies have actually changed, skipping the rest.

3. **Bidirectional Elaboration (`Qdt.Bidirectional`)**:
   The elaborator walks the `Ast` and the expected type (`VTy`), performing:
   - **Inference** (`infer`): Guessing the type of a term.
   - **Checking** (`check`): Verifying a term matches an expected type.
   - **Unification** (`Qdt.Unify`): Solving metavariables (`mvar`) when a function is applied to arguments.

4. **Normalization & Conversion (`Qdt.Conversion`, `Qdt.Nbe`)**:
   When the elaborator needs to know if two types are definitionally equal, it evaluates both `Tm` terms into `VTm` (semantic values) using the NbE machine. It then compares the resulting `Neutral` spines or `lam` closures structurally.

5. **LSP Integration (`Qdt.Lsp`)**:
   Because every step is a query, the LSP server can ask "What is the type of the term at this source span?" and get an instant answer from the cache, or "What are the errors in this file?" without re-elaborating the whole project.

---

### 3. Key Innovations

| Feature | Description |
| :--- | :--- |
| **Incremental Elaboration** | Unlike Lean 4's batch-oriented kernel, QDT is designed from the ground up to re-use previous work. Changing one line only re-elaborates dependent declarations. |
| **Computed Hashes** | The `@[computed_field] hash'` on `Tm` and `Ty` provides $O(1)$ hashing, which is the secret sauce that makes incremental dependency tracking fast. |
| **NbE Semantics** | Using Normalization by Evaluation (`VTm`, `Neutral`, `Spine`) is much more efficient for a typechecker than explicit syntactic substitution (`subst`). |
| **Bidirectional Typing** | The elaborator uses modern bidirectional typing (checking vs. inferring), which improves error messages and reduces the need for explicit type annotations. |
| **Universe Polymorphism** | Full support for universe levels (`zero`, `succ`, `max`, `param`, `mvar`) with a dedicated normalizer (`Universe.NF`) to solve universe constraints. |

---

### Summary Comparison

| Project | Language | Goal | AST Strategy | Key Innovation |
| :--- | :--- | :--- | :--- | :--- |
| **ConLeche** | Lean 4 | Verify Lean kernel | Custom `Conleche.Expr` | Type-safe, verification-optimized syntax |
| **lean4lean** | Lean 4 | Reimplement Lean 4 | `Lean.Expr` + `VExpr` | Faithful kernel + minimal metatheory |
| **MetaRocq** | Rocq | Certified plugins | Reified `Template.term` | Reflective programming in Rocq |
| **domain-semantics-lean**| Lean 4 | Metatheory via semantics | `Term` + syntax-labeled tokens/observations | Labels in domain for easy injectivity |
| **ConZF** | Lean 4 | Consistency of ZF | `PSet` + `Fml` + `Prf` | Sets-as-trees, no choice for Replacement |
| **cic-model** | Coq | Consistency & SN of CC/ECC | CC/ECC terms + ZF in Coq | Full ZF development inside Coq |
| **qdt** | **Lean 4** | **Incremental IDE Elaborator** | **Core `Tm`/`Ty` + NbE `VTm`** | **Salsa-like incremental query engine + computed hashes** |

**QDT** is an implementation blueprint for a highly responsive, incremental, bidirectional elaborator for a complex dependent type theory in Lean 4. Generic syntax-algebra and incremental-engine components have proofs, but the concrete query instantiation contains sorries and the hash interface includes an inconsistent axiom, so end-to-end correctness is not established.

---

### Proved theorems and verification status

Analysis of commit `3d8546a` (source inspection only; no builds run). Full details in [02-proved-theorems.md](./02-proved-theorems.md).

- **QDT does have repository-owned formal proofs** — ~185 theorems total, all sorries-free: ~142 in `Qdt/Theory/` + `Qdt/Tele.lean` (de Bruijn substitution/renaming algebra, universe NF denotation/≤/dominator lemmas, alpha-equivalence equivalence) and ~43 in `Incremental/` (generic Salsa/Shake engine specs: `fetch_spec`, `reExec_spec`, `verifyDeps_spec`, cache-miss and reverse-dependency invariants).
- **But there is no metatheory of the type theory itself**: `Qdt/Theory/Declarative.lean` *defines* the typing judgments but proves **zero theorems** about them — no subject reduction, normalization, conversion correctness, elaboration correctness, consistency, or model. The elaborator/NbE/conversion code (~1,949 lines in `Qdt/Bidirectional.lean`, `Qdt/Elab.lean`, `Qdt/Conversion.lean`, `Qdt/Nbe.lean`, `Qdt/Semantics.lean`) contains **zero theorems** — it is executable implementation only.
- **One inconsistent axiom**: `Incremental/IdealHash.lean:12` (`axiom Hashable.ideal` — injectivity of hashes into `UInt64`); the same file proves `False` from it (`Hashable.ideal_false`:18). The pure-Lean engine proofs don't mention it, but the executable runners use `Hashable.toEmbedding` which requires it.
- **The concrete QDT query engine is sorried out**: `Qdt/Incremental/Query.lean:166-167` has `rel := sorry`, `wf := sorry` — the actual dependency relation and its well-foundedness for QDT's `Key` type are assumed, not proved. The generic engine theorems are proved; the QDT instantiation is not.
- **Sorries in executable code only** (not in theorem statements): C-FFI wrappers (`Incremental/SalsaC.lean:67`, `Incremental/Shake/C.lean:38`, `Incremental/Shake/Rdeps.lean:120,122`) and ~40 `Task.fetch ... sorry` witness arguments in `Qdt/Incremental/Rules.lean`/`Qdt/Control.lean`. The `axiom`/`sorry` keywords in `Qdt/Test/*.lean` are QDT *source-language* test strings (`#pass`/`#fail` blocks), not Lean declarations.
