# Analysis of `/home/srghma/projects/narya`

## Overview

**Narya** is a standalone proof assistant written in **OCaml**, implementing an extraordinarily ambitious type theory: **Multi-Modal, Multi-Directional, Higher/Parametric/Displayed Observational Type Theory**. It is a derivative of `cubicaltt` (like Anders), but with a much broader scope, integrating modal type theory, cubical type theory, and observational type theory into a single unified system.

---

## The Three-Layer AST Architecture

Narya uses a sophisticated three-layer representation, each with distinct purposes and binding strategies:

### 1. Raw Terms (`lib/core/raw.ml`) — User-Facing Syntax
The parser produces **raw terms** with named binders, separated into **synthesizing** (`synth`) and **checking** (`check`) terms following bidirectional typing discipline.

```ocaml
type _ synth =
  | Var : 'a index -> 'a synth
  | Const : Constant.t -> 'a synth
  | Field : 'a synth located * [ `Name of string * int list | `Int of int ] * ... -> 'a synth
  | Pi : ('a, 'b Fwn.suc, 'ab) Namevec.t * ... * 'a check located * 'ab check located -> 'a synth
  | App : 'a check located * 'a check option located * [ `Implicit | `Explicit ] located -> 'a synth
  | UU : 'mode Mode.t -> 'a synth
  | Let : I.name * ... * 'a synth located * 'a I.suc check located -> 'a synth
  | Match : { tm : 'a synth located; branches : (Constr.t, 'a branch) Abwd.t; ... } -> 'a synth
  | Act : string located * ('m, 'n) deg * 'a check located option -> 'a synth
  ...

and _ check =
  | Synth : 'a synth -> 'a check
  | Lam : { name : I.name located; body : 'a I.suc check located; ... } -> 'a check
  | Struct : ('s, 'et) eta * ... -> 'a check
  | Constr : Constr.t located * ('a check located * [ `Implicit | `Explicit ] located) list -> 'a check
  | Data : (Constr.t, 'a dataconstr located) Abwd.t * Variables.hints -> 'a check
  | Codata : (Field.wrapped, 'a codatafield) Abwd.t * Variables.hints -> 'a check
  | Record : ... -> 'a check
  | Hole : { scope : 'a I.scope; ... } -> 'a check
  ...
```

**Key features:**
- Named binders (`I.name`) for user readability
- Bidirectional separation (`synth` vs `check`)
- Support for holes (`Hole`) with scope information
- User-definable mixfix notations
- Implicit/explicit argument markers

---

### 2. Typechecked Terms (`lib/core/term.ml`) — Internal Syntax
After elaboration and typechecking, terms are represented with **De Bruijn indices** and are **intrinsically well-scoped** by `Tctx` (typed contexts). This layer incorporates information inferred during typechecking.

```ocaml
type (_, _, _) term =
  | Var : ('mode, 'a) index -> ('mode, 'a, kinetic) term
  | Const : Constant.t -> ('mode, 'a, kinetic) term
  | Meta : ('mode, 'x, 'b, 'l) Meta.t * 's energy -> ('mode, 'b, 's) term
  | UU : 'mode Mode.t * 'n D.t -> ('mode, 'a, kinetic) term
  | Pi : ('k, 'n, 'dom, 'modality, 'mode, 'a) pi_args -> ('mode, 'a, kinetic) term
  | App : 's energy * ('mode, 'a, 's) term * 'm D.t * ... * ('n, 'dom, 'modality, 'mode, 'a, kinetic) modal_term_cube -> ('mode, 'a, 's) term
  | Lam : 'k variables * 'n D.t * ('dom, 'modality, 'mode, 'k, 'n) Modality.filter_dim * ('mode, ('a, ('modality, 'k) dim_entry) snoc, 's) Term.term -> ('mode, 'a, 's) term
  | Constr : Constr.t * 'n D.t * ('n, 'mode, 'a, kinetic) any_modal_term_cube list -> ('mode, 'a, kinetic) term
  | Struct : ('mode, 'n, 'a, 's, 'et) struct_args -> ('mode, 'a, 's) term
  | Match : { window : ('dom, 'window, 'mode) Modality.t; tm : ('dom, 'aw, kinetic) term; motive : ('mode, 'a) match_motive; branches : ('mode, 'a, 'n) branch Constr.Map.t; ... } -> ('mode, 'a, potential) term
  | Act : 's energy * ('mode, 'a, 's) term * ('m, 'n) deg * ... -> ('mode, 'a, 's) term
  | Key : { tm : ('mode, 'am, 's) term; cell : ('mode, 'mu, 'nu, 'cod) Modalcell.t; ... } -> ('mode, 'ac, 's) term
  | Let : string option * ('mode, 'modality, 'a, kinetic) modal_term * ('mode, ('a, ('modality, D.zero) dim_entry) snoc, 's) term -> ('mode, 'a, 's) term
  | Realize : ('mode, 'a, kinetic) term -> ('mode, 'a, potential) term
  | Canonical : ('mode, 'a) canonical -> ('mode, 'a, potential) term
  ...
```

**Key features:**
- **De Bruijn indices** for efficient substitution
- **Intrinsic well-scoping** via `Tctx` (typed contexts)
- **Energy tracking** (`'s energy`) for lazy evaluation and performance
- **Modal terms** with modality information (`'modality`)
- **Higher-dimensional applications** grouped by dimension
- **Kinetic vs. potential** distinction for observational type theory
- **Modal cells** (`Modalcell.t`) for tracking modal adjunctions

---

### 3. Semantic Values (`lib/core/value.ml`) — Evaluation Results
The result of **Normalization by Evaluation (NBE)**. Values use **De Bruijn levels** (not indices) so that weakening is implicit, and **closures** for efficient abstraction handling.

```ocaml
type (_, _) value =
  | Neu : {
      head : ('hmode, 'fail) neu_head;
      args : ('hmode, 'mode, 'any, 'fail, kinetic) apps;
      value : ('mode, potential) lazy_eval;
      ty : ('mode, kinetic) value Lazy.t;
    } -> ('mode, kinetic) value
  | Constr : Constr.t * 'n D.t * ('n, 'mode, kinetic) modal_value_cube list -> ('mode, kinetic) value
  | Lam : 'k variables * ('dom, 'modality, 'mode, 'k, 'n) Modality.filter_dim * ('mode, 'modality, 'dom, 'n, 's) binder -> ('mode, 's) value
  | Struct : ('mode, 'p, 'k, 'pk, 's, 'et) struct_args -> ('mode, 's) value
  | Canonical : ('mode, 'm, 'k, 'mk, 'e, 'n) inst_canonical -> ('mode, potential) value

and (_, _) head =
  | Var : { level : level; deg : ('m, 'n) deg; key : ('mode, 'modality, 'lock, 'cod) Modalcell.t; } -> ('mode, kinetic) head
  | Const : { name : Constant.t; ins : ('a, 'b, 'c) insertion } -> ('mode, kinetic) head
  | Meta : { meta : ('mode, 'a, 'b, 's) Meta.t; env : ('mode, 'm, 'b) env; ins : ('mn, 'm, 'n) insertion; } -> ('mode, kinetic) head
  | UU : 'mode Mode.t * 'n D.t -> ('mode, kinetic) head
  | Pi : ('dom, 'modality, 'mode, 'n, 'm) pi_args -> ('mode, kinetic) head
  | Stuck : { env : ('mode, 'n, 'a) env; tm : ('mode, 'a, potential) Term.term; display : ('mode, 'c, 'a) termctx * ('mode, 'a, kinetic) term; } -> ('mode, potential) head

and (_, _, _, _, _) binder =
  | Bind : {
      env : ('mode, 'm, 'a) env;
      modality : ('dom, 'modality, 'mode) Modality.t;
      filter : ('dom, 'modality, 'mode, 'l, 'n) Modality.filter_dim;
      body : ('mode, ('a, ('modality, 'l) dim_entry) snoc, 's) term;
      ins : ('mn, 'm, 'n) insertion;
    } -> ('mode, 'modality, 'dom, 'mn, 's) binder
```

**Key features:**
- **De Bruijn levels** for implicit weakening
- **Closures** (`binder`) for efficient lambda handling
- **Lazy evaluation** (`Lazy.t`) for performance
- **Neutral values** (`Neu`) for stuck computations (variables, constants, metas)
- **Application spines** (`apps`) for efficient function application
- **Separation into neutrals and normals** (no beta-redexes)

---

## The "Flow" (Architecture)

```mermaid
graph TD
    A[Source .ny File] -->|Parser lib/parser| B[Raw Terms synth/check]
    B -->|Elaboration lib/core/check.ml| C[Typechecked Terms Term.term]
    C -->|Evaluation NBE lib/core/norm.ml| D[Semantic Values Value.value]
    D -->|Readback lib/core/readback.ml| E[Normalized Terms Term.term]
    E -->|Comparison lib/core/equal.ml| F[Definitional Equality]

    G[REPL lib/top/top.ml] <-->|Commands| H[Execution lib/top/execute.ml]
    H <--> C

    I[ProofGeneral / VS Code] <-->|Interactive| G

    style B fill:#fff3e0,stroke:#e65100
    style C fill:#e1f5fe,stroke:#01579b
    style D fill:#e8f5e9,stroke:#2e7d32
    style F fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px
```

### Step-by-Step Flow:

1. **Parsing** (`lib/parser/`): Source code is parsed into **raw terms** with named binders, user-definable mixfix notations, and bidirectional separation (`synth`/`check`).

2. **Elaboration & Typechecking** (`lib/core/check.ml`): Raw terms are elaborated into **typechecked terms** with De Bruijn indices. This phase:
   - Resolves implicit arguments
   - Fills holes with metavariables
   - Infers modalities and dimensions
   - Verifies well-scoping via `Tctx`
   - Produces intrinsically well-typed terms

3. **Evaluation (NBE)** (`lib/core/norm.ml`): Typechecked terms are evaluated into **semantic values** using Normalization by Evaluation:
   - Lambdas become closures (`Bind`)
   - Applications are computed via spine application
   - Modal operations (`Act`, `Key`) are handled via modal cells
   - Cubical operations (paths, compositions) are computed natively

4. **Readback** (`lib/core/readback.ml`): Values are converted back into terms for display, comparison, or further processing.

5. **Definitional Equality** (`lib/core/equal.ml`): Two terms are compared by evaluating both to values and comparing the values structurally.

6. **Interactive Modes**: The REPL (`lib/top/top.ml`) and editor integrations (ProofGeneral, VS Code) allow interactive development, hole filling, and incremental checking.

---

## Key Innovations & Design Choices

| Feature | Description |
| :--- | :--- |
| **Multi-Modal Type Theory** | Supports arbitrary adjunctions, monads, comonads, and modalities via `lib/modal/`. Modalities are first-class citizens with `Modalcell.t` tracking adjunctions. |
| **Multi-Directional (Cubical)** | Full cubical type theory with cubes, tubes, faces, and dimensions (`lib/dim/`). Supports `transp`, `hcomp`, and higher-dimensional paths. |
| **Observational Type Theory** | Distinguishes between **kinetic** (computational) and **potential** (observational) terms. Supports both `Id` (strict equality) and `Bridge` (path equality) types. |
| **Parametricity & Univalence** | Observational-style Id/Bridge types satisfy parametricity of variable arity and internality, or fibrancy and univalence. |
| **User-Definable Syntax** | Mixfix notations, record types, inductive datatypes, and coinductive codatatypes can be defined by the user. |
| **Case Trees** | Functions can be defined by matching and comatching using case trees, supporting both inductive and coinductive reasoning. |
| **Separate Compilation** | Supports import/export and separate compilation of modules. |
| **Sophisticated GADTs** | Uses advanced OCaml features (GADTs, phantom types, recursive modules) to encode the type theory's complex structure directly in the type system. |
| **NBE with Lazy Evaluation** | Normalization by Evaluation with lazy evaluation and energy tracking for performance. |
| **Intrinsic Well-Scoping** | Typechecked terms are intrinsically well-scoped via `Tctx`, eliminating many classes of errors. |

---

## Module Structure

```
lib/
├── core/          # Core type theory
│   ├── raw.ml         # Raw terms (user-facing)
│   ├── term.ml        # Typechecked terms (internal)
│   ├── value.ml       # Semantic values (NBE)
│   ├── check.ml       # Typechecking & elaboration
│   ├── norm.ml        # Evaluation (NBE)
│   ├── readback.ml    # Value → Term conversion
│   ├── equal.ml       # Definitional equality
│   ├── meta.ml        # Metavariables & holes
│   └── ...
├── dim/           # Dimension/cube theory
│   ├── cube.ml        # Cubes
│   ├── face.ml        # Faces
│   ├── tube.ml        # Tubes (paths)
│   ├── dim.ml         # Dimensions
│   └── ...
├── modal/         # Modal type theory
│   ├── modality.ml    # Modalities
│   ├── adjunction.ml  # Adjunctions
│   ├── monad_theory.ml # Monads
│   ├── comonad.ml     # Comonads
│   ├── modalcell.ml   # Modal cells
│   └── ...
├── hott/          # Homotopy type theory bootstrap
│   ├── hott.ml        # HoTT primitives
│   ├── fibrancy.ny    # Fibrancy conditions
│   └── ...
├── parser/        # Parser with user-definable syntax
│   ├── parse.ml       # Parsing
│   ├── notation.ml    # Mixfix notations
│   ├── lexer.ml       # Lexing
│   └── ...
├── top/           # Top-level REPL & execution
│   ├── top.ml         # REPL
│   ├── execute.ml     # Command execution
│   └── ...
└── util/          # Utilities
    ├── bwd.ml         # Backward lists
    ├── vec.ml         # Vectors
    ├── monad.ml       # Monads
    └── ...
```

---

## Comparison with Previous Projects

| Project | Language | Goal | AST Strategy | Key Innovation |
| :--- | :--- | :--- | :--- | :--- |
| **ConLeche** | Lean 4 | Verify Lean kernel | Custom `Conleche.Expr` | Type-safe, verification-optimized syntax |
| **lean4lean** | Lean 4 | Reimplement Lean 4 | `Lean.Expr` + `VExpr` | Faithful kernel + minimal metatheory |
| **MetaRocq** | Rocq | Certified plugins | Reified `Template.term` | Reflective programming in Rocq |
| **domain-semantics-lean** | Lean 4 | Metatheory via semantics | `Term` + syntax-labeled tokens/observations | Labels in domain for easy injectivity |
| **ConZF** | Lean 4 | Consistency of ZF | `PSet` + `Fml` + `Prf` | Sets-as-trees, no choice for Replacement |
| **cic-model** | Coq | Consistency & SN of CC/ECC | CC/ECC terms + ZF in Coq | Full ZF development inside Coq |
| **qdt** | Lean 4 | Incremental IDE Elaborator | Core `Tm`/`Ty` + NbE `VTm` | Salsa-like incremental query engine |
| **anders** | OCaml | Standalone Cubical/MoTT Proof Assistant | Syntax `exp` + Semantic `value` + Closures | Native CCHM Kan operations, cohesive modalities, HIT primitives |
| **narya** | **OCaml** | **Multi-Modal, Multi-Directional, Observational TT** | **Raw (named) → Term (De Bruijn) → Value (levels + closures)** | **Unified modal + cubical + observational type theory, user-definable syntax, case trees** |

---

## Summary

**Narya** represents the cutting edge of proof assistant design, attempting to unify multiple strands of modern type theory:

- **Modal type theory** (for reasoning about effects, guarded recursion, spatial reasoning)
- **Cubical type theory** (for synthetic homotopy theory, univalence, higher inductive types)
- **Observational type theory** (for efficient computation with paths and parametricity)

Its architecture is remarkably sophisticated, using advanced OCaml features (GADTs, phantom types, recursive modules) to encode the complex structure of the type theory directly in the host language's type system. The three-layer AST (Raw → Term → Value) provides a clean separation between user-facing syntax, internal representation, and semantic evaluation, while supporting features like user-definable notations, case trees, and separate compilation.

Narya is very much a work in progress, but it represents an ambitious attempt to build a unified foundation for modern type theory that can handle modalities, cubical paths, and observational equality in a single coherent system.

---

## Proved theorems and verification status

**Commit analyzed**: `88b315b2`. Full details in [02-proved-theorems.md](./02-proved-theorems.md).

Key findings from source inspection (no builds run):

1. **OCaml kernel is NOT formally verified.** The typechecker, NBE, and dimension theory are all OCaml implementation relying on GADTs/phantom types for compile-time guarantees. No formal proof of soundness, consistency, subject reduction, or normalization exists.

2. **Repository-owned formal developments exist** in `lib/hott/*.ny` (3 files, 310 lines): `isFibrant` (codata), `glue` (univalence), and 17 definitions in `fibrancy.ny` including `is11_Id` ("the real work of univalence"), `fib_any`, `pre_univalence`, and `fib_glue`. All are PROVED (checked by the Narya typechecker itself, no holes/axioms).

3. **Interval/face structure is semicartesian, NOT de Morgan.** Per `lib/dim/README.md`, the category is the "n-ary semicartesian cube category" — faces are order-preserving (strict faces + permutations), with variable arity per direction (HOTT direction has arity 2). No interval reversal/negation operator exists. The "symmetry" in the code refers to permuting dimensions, not reversing the interval.

4. **Test files contain assumptions**: 160 test `.ny` files use `axiom` (e.g., `cnatfunext` for Church-nat funext), and holes (`?`) are treated as axioms until solved. These are tests, not library developments.

5. **Bootstrap trust chain**: The `.ny` developments are checked by the Narya typechecker, which is itself OCaml code compiled into `.nyb` blobs at installation time (`lib/hott/bootstrap.ml`). Correctness is relative to the unverified OCaml implementation.
