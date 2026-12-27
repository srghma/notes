Based on the analysis of `/home/srghma/projects/anders`, this repository is fundamentally different from the previous ones. It is **not** a formalization *inside* a proof assistant, but rather a **standalone, independent proof assistant** written in **OCaml**.

Anders is a derivative of `cubicaltt` (the original Cubical Agda/Type Theory prototype), extended with features from `cohesivett` and `simplicialtt`. It implements a **Modal Homotopy Type System** with a focus on Cubical Type Theory (CCHM), Higher Inductive Types (HITs), and cohesive modalities.

Here is the breakdown of its Term/Expr grammars and architectural flow.

---

### 1. The Term/Expr Grammars

Anders uses a classic two-level architecture common in standalone type checkers: a **syntactic representation** (`exp`) for the source code, and a **semantic representation** (`value`) for evaluation and normalization.

#### A. Syntactic Expressions (`exp`)
**Location:** `src/ocaml/serialization/spec.ml`

This is the massive Abstract Syntax Tree that directly mirrors the syntax of the Modal Homotopy Type System. It uses named binders (`ident`) rather than de Bruijn indices at this stage.

```ocaml
type exp =
  (* Cosmos / Universes *)
  | EPre of Z.t | EKan of Z.t
  (* Variables *)
  | EVar of ident | EHole
  (* MLTT Primitives *)
  | EPi of exp * (ident * exp) | ELam of exp * (ident * exp) | EApp of exp * exp
  | ESig of exp * (ident * exp) | EPair of tag * exp * exp | EFst of exp | ESnd of exp
  | ENat | EZero | ESucc of exp | EIndNat of exp * exp * exp
  | EW of exp * (ident * exp) | ESup of exp * exp | EIndW of exp * exp * exp
  (* Strict Equality (HTS) *)
  | EId of exp | ERef of exp | EJ of exp | EField of exp * string
  (* Cubical Primitives (CCHM) *)
  | EPathP of exp | EPLam of exp | EAppFormula of exp * exp
  | EI | EDir of dir | EAnd of exp * exp | EOr of exp * exp | ENeg of exp
  | ETransp of exp * exp | EHComp of exp * exp * exp * exp
  | EPartial of exp | EPartialP of exp * exp | ESystem of exp System.t
  | ESub of exp * exp * exp | EInc of exp * exp | EOuc of exp
  | EGlue of exp | EGlueElem of exp * exp * exp | EUnglue of exp * exp * exp
  (* Higher Inductive Types via Primitives *)
  | EEmpty | EUnit | EBool
  | ECoeq of exp * exp * exp * exp | EIota of exp | EResp of exp | EIndCoeq of ...
  | EDisc of exp | EBase of exp | EHub of exp | ESpoke of exp | EIndDisc of ...
  (* Cohesive Modalities *)
  | EIm of exp | EInf of exp | EIndIm of exp * exp | EJoin of exp       (* Infinitesimal / de Rham *)
  | EFla of exp | EFlaUnit of exp | EFlaCounit of exp | EIndFla of ... (* Flat modality *)
```

#### B. Semantic Values (`value`)
**Location:** `src/ocaml/kernel/term.ml`

When the kernel evaluates or normalizes an `exp`, it produces a `value`. This representation uses **closures** (`clos`) to handle binders efficiently without explicit substitution, and **lazy evaluation** (`Lazy.t`) to defer expensive computations (like Kan composition or Sigma projections).

```ocaml
type value =
  | VKan of Z.t | VPre of Z.t
  | Var of ident * value | VHole
  | VPi of value * clos | VLam of value * clos | VApp of value * value
  | VSig of value * clos | VPair of tag * value * value
  | VLazySnd of int * tag * value * value Lazy.t * IdentSet.t Lazy.t  (* Lazy Sigma projection *)
  | VFst of value | VSnd of value
  | VPathP of value | VPLam of value | VAppFormula of value * value
  | VI | VDir of dir | VAnd of value * value | VOr of value * value | VNeg of value
  | VTransp of value * value | VHComp of value * value * value * value (* Kan operations *)
  | VGlue of value | VGlueElem of value * value * value | VUnglue of value * value * value
  | VDisc of value * value | VBase of value * value * value | VHub of value * value * value | VSpoke of ...
  | VIm of value | VInf of value | VJoin of value
  | VFla of value | VFlaUnit of value | VFlaCounit of value
and clos = ident * (value -> value)  (* Closure: binder name + evaluation function *)
```

#### C. The Hybrid `term` Wrapper
**Location:** `src/ocaml/kernel/term.ml`

During type checking and elaboration, the system uses a `term` type that can hold either an unelaborated syntax tree, a fully evaluated value, or a lazy computation tied to an environment.

```ocaml
type term =
  | Exp of exp
  | Value of value
  | Lazy of record Env.t * exp * value option ref

and record = scope * term * term * term  (* scope, type, value, lazy cache *)
and ctx = { globals : record Env.t; locals : record Env.t }
```

---

### 2. The "Flow" (Architecture)

Anders is designed as a client-server or REPL-style proof assistant. The flow of data through the system is highly structured:

```mermaid
graph LR
    A[.anders Source File] -->|Lexer/Parser| B(exp: Syntax Tree)
    B -->|Elaboration| C{Kernel: check.ml / elab.ml}
    C -->|Type Inference / Checking| D(term: Hybrid Representation)
    D -->|Normalization| E(value: Semantic Closures)
    E -->|hcomp / transp / beta| F(Normalized value)
    F -->|Printer| G[Human Readable Output]

    H[REPL / LSP Client] <-->|JSON-RPC / Protocol| I(protocol.ml: req / resp)
    I <--> C

    style B fill:#fff3e0,stroke:#e65100
    style E fill:#e8f5e9,stroke:#2e7d32
    style I fill:#f3e5f5,stroke:#6a1b9a
```

#### Step-by-Step Flow:
1. **Parsing**: The `reader.ml` and `token.ml` modules parse the UTF-8 source code into the `exp` AST.
2. **Elaboration & Checking**: The `elab.ml` and `check.ml` modules (the heart of the kernel, ~94K lines combined) process the `exp`. They resolve implicit arguments, fill `EHole`s, and verify that terms inhabit their expected types. This produces a `term`.
3. **Normalization**: When definitional equality must be checked (e.g., during `Conv`), the kernel evaluates `term`s into `value`s. This is where the heavy lifting happens:
   - **Beta reduction** is handled by applying `VLam` closures to arguments.
   - **Kan Operations** (`VTransp`, `VHComp`) are computed using the CCHM algorithmic rules defined in the kernel.
   - **Lazy Evaluation**: Projections from `VPair` or modal constructors are deferred via `VLazySnd` until their components are actually needed, improving performance.
4. **Protocol / REPL**: The `protocol.ml` module defines a request/response system (`req` / `resp`). Commands like `Check`, `Infer`, `Eval`, or `Conv` are sent to the kernel, which returns `Term`, `Hole` (for interactive hole filling), or `Error`.

---

### 3. Key Innovations & Design Choices

| Feature | Description |
| :--- | :--- |
| **CCHM Cubical Core** | Implements the Cubical Computational Homotopy Model (CCHM) natively, including the interval `I`, face formulas (`EAnd`, `EOr`, `ENeg`), `transp`, and `hcomp`. |
| **Modal Type Theory** | Uniquely integrates cohesive modalities: the **Infinitesimal shape modality** (`EIm`, de Rham stack) and the **Flat modality** (`EFla`, sharp is derived), allowing synthetic differential geometry and discrete/cohesive reasoning. |
| **HITs via Primitives** | Instead of a general, complex Higher Inductive Type scheme, Anders expresses HITs using a small set of powerful primitives: **Coequalizer** (`ECoeq`) and the **Hub-Spoke-Disc** pattern (`EDisc`, `EHub`, `ESpoke`), following the "Three-HIT theorem" approach. |
| **Strict Equality (HTS)** | Includes Homotopy Type System (HTS) features, providing a strict, non-cubical equality (`EId`, `ERef`, `EJ`) alongside the cubical `PathP`, allowing for precise control over when strict vs. path equality is used. |
| **Lazy Semantic Evaluation** | The `value` type uses OCaml's native `Lazy.t` and closures (`clos`) to ensure that operations like `hcomp` on large structures or projections from Sigma types are only computed when strictly necessary. |
| **Tiny Kernel Footprint** | Despite its immense expressive power, the core kernel logic is remarkably concise (~2000 LOC for the core evaluation rules, as claimed in the README), making it highly suitable for academic verification and extension. |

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
| **qdt** | Lean 4 | Incremental IDE Elaborator | Core `Tm`/`Ty` + NbE `VTm` | Salsa-like incremental query engine |
| **anders** | **OCaml** | **Standalone Cubical/MoTT Proof Assistant** | **Syntax `exp` + Semantic `value` + Closures** | **Native CCHM Kan operations, cohesive modalities, HIT primitives** |

**Anders** is a powerhouse of advanced type theory research. It is not a formalization *of* a theory, but an **implementation of** a highly cutting-edge theory (Cubical + Cohesive + HTS) designed to be small, efficient, and directly executable, serving as both a practical proof assistant and a reference implementation for researchers in Homotopy Type Theory.

---

## Proved theorems and verification status

**Commit:** `e13757829` ("pi calculus")

Anders is a standalone OCaml proof assistant — **not** a formalization inside another proof assistant. The OCaml kernel itself is **not formally verified** within the repository; it is an executable implementation. However, the `.anders` files contain extensive repository-owned formal developments (16,143 `def` declarations across 562 tracked files: 15,915 in `library/` and the remainder in `experiments/`) with actual proof terms. These are lexical declaration counts, not a claim that every `def` is a theorem statement.

### Interval/Face Structure

Anders has **two distinct interval types**:

| Interval | Structure | Negation | Used for |
|----------|-----------|----------|----------|
| `I` (CCHM) | **de Morgan algebra** | Yes (`ENeg`, `-i`) | `PathP`, `transp`, `hcomp`, `Glue` |
| `Δ¹` (directed) | **Monotone distributive lattice** (cartesian-like, no de Morgan) | No | `HomP` (extension types), simplicial type theory |

The CCHM interval `I` supports full de Morgan laws (`¬-of-∧`, `¬-of-∨`, distributivity), proved in `library/foundations/univalent/path.anders`. The directed interval `Δ¹` has only `∧d`/`∨d` with lattice laws proved via strict equality `Id` (definitional) in `library/foundations/modal/directed.anders`.

### Formal Proof Status

| Status | Count | Notes |
|--------|-------|-------|
| **CHECKED** (complete bodies via `def`) | 16,143 total (15,915 in `library/`) | Lexical `def` count across foundations, mathematics, stacks, spheres, and experiments; only propositional declarations are theorems |
| **ASSUMED** (`postulate`/`axiom`) | 27 | All in `library/foundations/logic/mahlo.anders` (Aczel–Setzer Mahlo universe) |
| **INTENDED** (README claims, interfaces) | Several | e.g., Blakers-Massey, Freudenthal stated as interfaces |
| **ABSENT** | — | No `sorry`/`admit`/`EHole` found in library files |

### Headline Proved Results (non-exhaustive)

- **Univalence**: `univ-intro`, `univ-elim`, `univ-computation` (`library/foundations/univalent/equiv.anders`)
- **Dependent Yoneda Lemma** (unconditional, 0 axioms): `depYonedaEquiv` (`library/mathematics/topoi/yoneda.anders`)
- **Yoneda Embedding full faithfulness**: `repYonedaEquiv` (`library/mathematics/topoi/yoneda.anders`)
- **Formal exponential series**: `fpsExp-zero`, `fpsExp-diff`, `fpsExp-unique` (`library/mathematics/analysis/cexp.anders`)
- **H-space sphere classification** (S⁰, S¹, S³, S⁷, Adams-Atiyah): `library/mathematics/homotopy/hspace.anders`
- **Natural numbers** with full induction, β/η rules: `library/foundations/mltt/nat.anders`

### Assumptions/Gaps

- **`mahlo.anders`**: 27 `postulate` declarations axiomatize the Aczel–Setzer Mahlo universe (induction-recursion). These become opaque `Var` constants in the kernel via `Assume`.
- The OCaml kernel is **not** formally verified — it is an implementation, not a proof.
- Several major theorems (Blakers-Massey, Freudenthal) are stated as **interfaces** (types of the form `A → B → C`) rather than fully proved terms.

See [02-proved-theorems.md](02-proved-theorems.md) for details.
