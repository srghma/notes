Based on the analysis of `/home/srghma/projects/CubicalDk`, this repository represents a fundamentally different paradigm from the previous ones. It is **not** a standalone proof assistant, nor is it a metatheory proof *about* a type theory.

Instead, it is a **formal verification of a logical framework encoding**. Specifically, it formalizes a **translation (embedding) of Cubical Type Theory (CTT) into Lambdapi/Dedukti** (the $\lambda\Pi$-calculus modulo rewriting), using a Two-Level Type Theory (2LTT) approach to maintain decidability.

Here is the breakdown of its architecture and term representations.

---

### 1. The Two-Layer Architecture (Source vs. Target)

`CubicalDk` deals with two distinct representations: the **Source Theory** (formalized in Rocq/Coq to state metatheorems) and the **Target Theory** (formalized in Lambdapi/Dedukti as the actual executable encoding).

#### A. Source Syntax & Judgments (`mltt-rocq/syntax.v`)
**Location:** `mltt-rocq/syntax.v` (Rocq/Coq)

This file defines the abstract syntax and typing judgments of the source Cubical Type Theory. It is purely syntactic, used to state what it means for a term to be well-typed *before* translation.

```coq
(** Syntactic classes *)
Parameter Sort : Type.
Parameter Context : Type.
Parameter Typ : Type.
Parameter Term : Type.

(** Judgments *)
Parameter der_context : Context -> Type.
Parameter der_type : Context -> Typ -> Sort -> Type.
Parameter der_eqT : Context -> Typ -> Typ -> Sort -> Type.   (* Type equality *)
Parameter der : Context -> Term -> Typ -> Sort -> Type.      (* Term typing *)
Parameter der_eq : Context -> Term -> Term -> Typ -> Sort -> Type. (* Term equality *)
```
*Note: This is a shallow embedding. The actual constructors for `Term` (like `app`, `lam`, `hcomp`) are defined in companion files (e.g., `ctt.v`), but the judgments (`der`, `der_eq`) are the critical part being translated.*

#### B. Target Syntax (Lambdapi/Dedukti 2LTT)
**Location:** `Translation.lp`, `Univ/Syntax.lp`, `CTT/HEq.lp` (Lambdapi)

The target is a **Two-Level Type Theory (2LTT)** encoded in Dedukti.
- **Internal Layer:** Standard Martin-Löf Type Theory (MLTT), encoded using Dedukti's native higher-order rewrite rules (`↪`).
- **External Layer:** The cubical extensions (Interval `tI`, Face lattice `tF`, and heterogeneous cubical equality `tHconv`), which are too complex/expressive to be safely encoded purely as rewrite rules without risking non-termination.

```lambdapi
// Target types and terms (simplified from .lp files)
symbol T : tLev → TYPE;          // Types at a given universe level
symbol eps : T l → TYPE;         // Terms (elements) of a type

// Cubical extensions (External Layer)
symbol tI : TYPE;                // The interval type
symbol tF : TYPE;                // The face lattice (propositions about intervals)
symbol tisOne : tF → TYPE;       // Proof that a face is the top element (1)

// Heterogeneous equality (for cubical conversion)
symbol tHconv : (l : tLev) → T l → T l → eps l → eps l → TYPE;
```

---

### 2. The Core Innovation: Derivation-as-Term Translation

The heart of `CubicalDk` is the translation function `τ` (tau), defined in `Translation.lp`.

Crucially, **it does not just translate syntax to syntax**. It translates **typing derivations** in the source theory into **terms** in the target Dedukti theory. This is a standard technique in logical frameworks (like Twelf or Dedukti) to prove *type preservation* (soundness of the encoding) by construction.

```lambdapi
// Translation of a typing derivation:
// If 'd' is a proof that 't' has type 'T' at level 'l' in context 'Γ',
// then 'τ Γ l t T d' is a target term of type 'eps (τ_T Γ ...)'
symbol τ (Γ : TContext) [l : tLev] [t T : Term] (d : der (τ_Γ Γ) t T l) :
  eps (τ_T Γ (inv_type (τ_dΓ Γ) d));

// Translation of type equality derivation
symbol τ_eqT (Γ : TContext) [l : tLev] [T1 T2 : Term]
             (d : der_eq (τ_Γ Γ) T1 T2 (tuniv l) (tlsuc l)) :
  let d1 ≔ inv_eq_t1 (τ_dΓ Γ) d in
  let d2 ≔ inv_eq_t2 (τ_dΓ Γ) d in
  tconvtype (τ_T Γ d1) (τ_T Γ d2);
```

**How it works:**
1. The function takes a source derivation `d` (e.g., `der Γ t T l`).
2. It recursively translates the sub-derivations.
3. It constructs a target term (e.g., using `tHconv` for equality, or `eps` for application) that is *guaranteed* to be well-typed in Lambdapi *if* the source derivation was valid.
4. Lambdapi's rewrite engine (`↪`) computes the translation and checks that the resulting target term typechecks.

---

### 3. The "Flow" (Architecture)

The project follows a rigorous "define, translate, verify" pipeline.

```mermaid
graph TD
    A[Source CTT Syntax & Judgments] -->|Formalized in| B(Rocq/Coq: mltt-rocq/)
    B -->|Defines the domain of| C[Translation Function τ]

    D[Target 2LTT Framework] -->|Formalized in| E(Lambdapi/Dedukti: .lp files)
    E -->|Provides the codomain of| C

    C -->|Maps derivations to| F[Target Terms eps / tHconv]
    F -->|Checked by| G{Lambdapi Typechecker & Rewriter}

    G -->|Success implies| H[Soundness of Encoding: Source well-typed ⇒ Target well-typed]

    style B fill:#e1f5fe,stroke:#01579b
    style E fill:#fff3e0,stroke:#e65100
    style C fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px
    style H fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

#### Step-by-Step Flow:
1. **Define Source Theory:** The syntax and inference rules of CTT are defined in Rocq (`mltt-rocq/`). This provides a rigorous mathematical specification of what is being encoded.
2. **Define Target Framework:** The 2LTT framework (universes, interval, faces, heterogeneous equality) is defined in Lambdapi (`Univ/`, `CTT/`, `Var/`).
3. **Define Context Translation:** Source contexts (which may contain interval variables or face assumptions) are translated into target contexts (`τ_Γ`).
4. **Define Derivation Translation:** The `τ` functions are defined recursively over the source typing rules. For example, the translation of an application derivation applies the translated function to the translated argument.
5. **Verification:** Lambdapi processes the `.lp` files. Its higher-order rewriting engine reduces the translation definitions. If Lambdapi accepts the file without type errors, it constitutes a machine-checked proof that the encoding is sound.

---

### 4. Key Innovations & Design Choices

| Feature | Description |
| :--- | :--- |
| **Two-Level Type Theory (2LTT) Split** | The README explicitly states that encoding full CTT directly with Dedukti rewrite rules is "too expressive" (likely leading to non-termination). The solution is to keep the computational MLTT core as native rewrites, while elevating the cubical specifics (interval, faces, Kan composition equality) to an external layer handled via explicit heterogeneous equality (`tHconv`). |
| **Derivation-as-Term Encoding** | Instead of writing a separate typechecker in Dedukti, the project encodes the *typing rules themselves* as functions that produce well-typed target terms. This is the gold standard for verifying logical framework encodings (à la Twelf). |
| **Lambdapi/Dedukti Backend** | Uses Dedukti ($\lambda\Pi$-calculus modulo rewriting), a highly expressive logical framework designed specifically for interoperability and encoding complex type theories via higher-order rewrite rules. |
| **Cross-Toolchain Metatheory** | Unusually, it uses **Rocq (Coq)** to define the *source* theory's syntax and judgments, while using **Lambdapi** to define the *target* theory and the translation. This leverages Rocq's strong support for defining inductive syntax and Lambdapi's strength in rewriting-based encodings. |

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
| **anders** | OCaml | Standalone Cubical/MoTT PA | Syntax `exp` + Semantic `value` | Native CCHM, cohesive modalities, HIT primitives |
| **narya** | OCaml | Multi-Modal, Observational TT | Raw → Term (De Bruijn) → Value | Unified modal + cubical + observational TT |
| **rzk** | Haskell | Synthetic ∞-Categories (Shapes) | BNFC Surface → `free-foil` HOAS → Glued NbE | Second-order abstract syntax, native cubes/topes |
| **CubicalDk** | **Rocq + Lambdapi** | **Verify CTT Encoding in Dedukti** | **Source Derivations → Target 2LTT Terms** | **Two-Level Type Theory split, derivation-as-term translation via higher-order rewriting** |

**`CubicalDk`** is a highly specialized, partially axiomatic encoding project. It defines a derivation-as-term translation into Dedukti, but the source judgments and key uniqueness principles are `Parameter`s and two conversion lemmas are `Admitted`. Lambdapi checking can establish target-side well-typedness, not the claimed end-to-end soundness or completeness of the CTT encoding.

---

## Proved theorems and verification status

*Analyzed at commit `407a55a` ("added type uniqeness lemma; done arrow and application"). Source inspection only — no builds were run (no `.vo`/`.lpo` artifacts present). Full details in [02-proved-theorems.md](02-proved-theorems.md).*

### Key findings

1. **The source judgments are entirely axiomatic.** `mltt-rocq/syntax.v` declares all five judgments (`der_context`, `der_type`, `der_eqT`, `der`, `der_eq`) as `Parameter` — there is no inductive definition with constructors and **zero proved theorems** in the source specification. All structural rules and inversion lemmas are also Parameters (37 Parameters in `syntax.v`).

2. **The recent type-uniqueness lemma `τ_unique_type` is a Parameter, not proved.** Added in HEAD commit `407a55a`, this lemma states that if a term has two types `T` and `T'`, their translations are convertible. It is the **cornerstone of the translation's correctness** but is assumed as an axiom. Downstream "proved" lemmas (`τ_unique_conv_left_def`, `τ_unique_conv_right_def`, `τ_irrel_App_def`) depend on it and inherit this assumption.

3. **Two lemmas are Admitted:** `convTxelim` and `convTxelim_refl` in `conv.v` — the elimination principles for type conversion. Several "proved" lemmas (`f_convT`, `f_convT2`, `transport_trans`, `hconv_app`, etc.) depend on these Admitted lemmas.

4. **UIP is assumed** as a Parameter in `ctt.v` — proof-irrelevance for the external equality type is an axiom, not a theorem.

5. **The Lambdapi target has no `admit`/`sorry`** in non-`Old/` files. If `lambdapi check` succeeds, it proves only that the **rewrite rules are well-typed** (internal consistency of the target encoding). It does **not** prove soundness of the source theory, completeness of the encoding, or consistency of the source Parameters.

6. **No builds were run.** Neither the Rocq side (no `.vo` files) nor the Lambdapi side (no `.lpo` files) has been verified to compile at this commit.
