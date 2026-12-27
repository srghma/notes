Based on the analysis of https://github.com/barras/cic-model, this is a **classical Coq development** (not Lean) that builds set-theoretic models of type theories to prove consistency and strong normalization. It is one of the most extensive formalizations of its kind, featuring a full development of ZF set theory *inside* Coq.

---

## cic-model Analysis

### What It Is

From the README:
> "Set-theoretical models of various type theories (up to an extensional version of the Calculus of Inductive Constructions), aiming at proving logical consistency and strong normalization"

This is a **metatheory project** in the tradition of Werner's and Lee-Werner's work on set-theoretic models of the Calculus of Constructions (CC) and its extensions.

---

## The Three Term Grammars

The repository defines **three progressively richer term languages**, each in its own file:

### 1. Pure Lambda Calculus (`Lambda.v`)
The simplest syntax, for untyped λ-calculus with de Bruijn indices:

```coq
Inductive term : Set :=
  | Ref (_:nat)          (* Variable *)
  | Abs (body:term)      (* λ-abstraction *)
  | App (f arg:term).    (* Application *)
```

**Operations:**
- `lift_rec n t k`: Weakening (shift free variables ≥ k by n)
- `subst N M`: Capture-avoiding substitution
- `red1`, `red`, `conv`: β-reduction (one-step, multi-step, conversion)
- `par_red1`: Parallel reduction (for Church-Rosser)
- `sn`: Strong normalization (via accessibility)

---

### 2. Calculus of Constructions (`constructions/Term.v`)
The core CC syntax with sorts, products, and de Bruijn indices:

```coq
Inductive sort : Set :=
  | kind : sort    (* Type (or Prop) *)
  | prop : sort.   (* Prop (or Type) *)

Inductive term : Set :=
  | Srt : sort -> term              (* Sort (Prop, Type) *)
  | Ref : nat -> term               (* Variable *)
  | Abs : term -> term -> term      (* λ (x : A). B *)
  | App : term -> term -> term      (* Application *)
  | Prod : term -> term -> term.    (* Π (x : A). B *)
```

**Key features:**
- Two sorts: `kind` and `prop` (a simplified universe structure)
- Full β-reduction, parallel reduction, Church-Rosser theorem
- Strong normalization (`sn`)

---

### 3. Extended Calculus of Constructions (`constructions/TermECC.v`)
ECC with **universe levels** (a hierarchy of `Type_i`):

```coq
Inductive sort : Set :=
  | kind : nat -> sort    (* Type_i (indexed by level) *)
  | prop : sort.          (* Prop *)

Inductive term : Set :=
  | Srt : sort -> term
  | Ref : nat -> term
  | Abs : term -> term -> term
  | App : term -> term -> term
  | Prod : term -> term -> term.
```

**Key difference:** The `kind` sort is now indexed by a `nat` (the universe level), allowing a cumulative hierarchy `Type_0 : Type_1 : Type_2 : ...`

---

## The Typing Judgments

The repository defines typing relations for each calculus:

- `constructions/Type.v` / `Types.v`: Typing for CC
- `constructions/TypeECC.v`: Typing for ECC
- `constructions/TypeJudge.v` / `TypeJudgeECC.v`: Algorithmic typing judgments (for decidability)

These are standard inductive relations like:
```coq
Inductive typing : env -> term -> term -> Prop :=
  | typ_var : ...
  | typ_abs : ...
  | typ_app : ...
  | typ_prod : ...
  | typ_srt : ...
```

---

## The Set-Theoretic Foundation: ZF Inside Coq

The most remarkable feature of this project is the **massive development of ZF set theory inside Coq**, spread across dozens of files:

```
ZF.v, ZFcoll.v, ZFcont.v, ZFcow.v, ZFdef.v, ZFfix.v, ZFfixrec.v,
ZFgrothendieck.v, ZFind.v, ZFind_nat.v, ZFind_prop.v, ZFind_w.v,
ZFiso.v, ZFlimit.v, ZFnats.v, ZFnest.v, ZFord.v, ZFord_plump.v,
ZFplump.v, ZFrank.v, ZFrecbot.v, ZFrepl.v, ZFskol.v, ZFspos.v,
ZFstrictpos.v, ZFuniv.v, ZFw.v, ZFwf.v, ZFwdom.v, ...
```

**Key set-theoretic constructions:**
- `Ens.v`, `EnsEm.v`, `EnsEmUniv.v`, `EnsUniv.v`, `EnsZ.v`, `GEns.v`, `hEns.v`: "Ensembles" (Sets) — the core set-theoretic universe
- `Z.v`, `Zw.v`, `Zwdom.v`: The cumulative hierarchy `V_α`
- `ZFord.v`, `ZFord_plump.v`: Ordinals and orderings
- `Zuniv.v`, `Zuniv_real.v`: Universe constructions

This is essentially a **full formalization of ZF set theory** (with extensionality, foundation, pairing, union, power set, infinity, separation, replacement) developed *inside* Coq's type theory.

---

## The Models: Bridging Type Theory and Set Theory

The core achievement is building **set-theoretic models** of the type theories:

- `GenModel.v`, `GenModelNat.v`, `GenModelSN.v`, `GenModelSyntax.v`: Generic model constructions
- `GenRealSN.v`: Realizability model for strong normalization
- `ModelCC.v`, `ModelCC_em.v`: Models of CC
- `ModelECC.v`, `ModelECC_oldstyle.v`, `ModelECCW_sized.v`: Models of ECC
- `ModelNat.v`, `ModelNat_sized.v`, `ModelNat_ZFind.v`: Models with natural numbers
- `ModelZ.v`, `ModelZ_CIC0.v`: Models of CIC (Calculus of Inductive Constructions)

**The flow:**
1. Define the syntax (CC/ECC)
2. Define the typing judgment
3. Build a set-theoretic interpretation (using the ZF developed inside Coq)
4. Prove **soundness**: if `Γ ⊢ t : A`, then the interpretation is well-defined
5. Conclude **consistency** and **strong normalization**

---

## Strong Normalization Proofs

The repository contains extensive proofs of strong normalization:

- `SN_CC.v`, `SN_CC_Real.v`, `SN_CC_Real_syntax.v`: SN for CC
- `SN_ECC_Real.v`, `SN_ECC_Real_syntax.v`: SN for ECC
- `SN_NAT.v`, `SN_NAT_sized.v`, `SN_nat.v`: SN with natural numbers
- `SN_ord.v`, `SN_W.v`: SN with ordinals and W-types
- `SN_variance.v`: Variance lemmas for SN
- `ObjectSN.v`: Object-level SN

**Technique:** Uses **reducibility candidates** (Tait-style logical relations) interpreted in the set-theoretic model.

---

## The "Flow" (Architecture)

```mermaid
graph TD
    A[Lambda.v: Pure λ-calculus] --> B[constructions/Term.v: CC Syntax]
    B --> C[constructions/TermECC.v: ECC with Universes]

    C --> D[constructions/Type.v: CC Typing]
    C --> E[constructions/TypeECC.v: ECC Typing]

    F[Ens.v / hEns.v: Set-Theoretic Universe] --> G[ZF*.v: ZF Set Theory in Coq]
    G --> H[Z.v / Zw.v: Cumulative Hierarchy V_α]

    H --> I[GenModel.v: Generic Model Construction]
    I --> J[ModelCC.v / ModelECC.v: Set-Theoretic Models]

    D --> J
    E --> J

    J --> K[SN_CC.v / SN_ECC.v: Strong Normalization]
    K --> L[Consistency & Normalization Results]

    style A fill:#e1f5fe,stroke:#01579b
    style C fill:#fff3e0,stroke:#e65100
    style G fill:#e8f5e9,stroke:#2e7d32
    style J fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px
    style L fill:#ffebee,stroke:#c62828,stroke-width:3px
```

### Step-by-Step Flow:

1. **Define Syntax**: Build the term languages (λ-calculus → CC → ECC)
2. **Define Reduction**: β-reduction, parallel reduction, Church-Rosser
3. **Define Typing**: Inductive typing judgments for each calculus
4. **Build ZF**: Develop ZF set theory inside Coq (ordinals, cumulative hierarchy, etc.)
5. **Build Models**: Interpret types as sets, terms as elements, using the ZF foundation
6. **Prove Soundness**: Show the interpretation respects typing
7. **Prove SN**: Use reducibility candidates to prove strong normalization
8. **Conclude Consistency**: If the system could prove `False`, the model would be empty, contradiction

---

## Comparison with Previous Projects

| Project | Language | Goal | AST Strategy | Key Innovation |
| :--- | :--- | :--- | :--- | :--- |
| **ConLeche** | Lean 4 | Verify Lean kernel | Custom `ConLeche.Expr` | Type-safe, verification-optimized syntax |
| **lean4lean** | Lean 4 | Reimplement Lean 4 | `Lean.Expr` + `VExpr` | Faithful kernel + minimal metatheory |
| **MetaRocq** | Rocq | Certified plugins | Reified `Template.term` | Reflective programming in Rocq |
| **domain-semantics-lean** | Lean 4 | Metatheory via semantics | `Term` + syntax-labeled tokens/observations | Labels in domain for easy injectivity |
| **ConZF** | Lean 4 | Consistency of ZF | `PSet` + `Fml` + `Prf` | Sets-as-trees, no choice for Replacement |
| **cic-model** | **Coq** | **Consistency & SN of CC/ECC** | **CC/ECC terms + ZF in Coq** | **Full ZF development inside Coq, set-theoretic models** |

---

## Key Innovations

### 1. **ZF Inside Coq**
The most distinctive feature is the development of a full ZF set theory *inside* Coq's type theory, then using that to build models of type theories. This is a "bootstrap" approach: Coq's consistency is assumed, and from it, we derive the consistency of CC/ECC.

### 2. **Cumulative Universe Hierarchy**
The ECC syntax includes a cumulative hierarchy of universes `Type_0 : Type_1 : Type_2 : ...`, modeled set-theoretically using inaccessible cardinals or similar large cardinal assumptions.

### 3. **Strong Normalization via Reducibility**
Uses Tait-style logical relations (reducibility candidates) interpreted in the set-theoretic model to prove that all well-typed terms are strongly normalizing.

### 4. **Classical Coq Style**
Unlike modern Lean developments (which favor computational content and minimal axioms), this is a classical Coq development using `Prop`, `axiom`, and classical logic extensively. It's a "mathematical" formalization rather than a "computational" one.

---

## Summary

`cic-model` is a **monumental classical Coq development** that:
- Defines the syntax of CC and ECC (with universe levels)
- Develops a full ZF set theory inside Coq
- Builds set-theoretic models of the type theories
- Proves strong normalization and consistency for CC/ECC relative to its ZF, classical, and (for ECC) large-cardinal assumptions; the CIC development remains WIP

It represents the "old school" approach to metatheory: heavy use of set theory, classical logic, and large cardinal assumptions, all formalized in a proof assistant. It's the Coq equivalent of what `domain-semantics-lean` does for Lean, but on a much larger scale — it's essentially a full formalization of the metatheory of the Calculus of Constructions, from syntax to semantics to normalization.

---

## Proved Theorems and Verification Status

*Analyzed at commit `26bc9e0` via source inspection (no build run — no Rocq/Coq compiler available). Full details in [02-proved-theorems.md](02-proved-theorems.md).*

### Headline findings

1. **CC strong normalization — PROVED.** `SN_CC.v:612` (`strong_normalization`) and `SN_CC_Real_syntax.v:261` prove `Ty.eq_typ e M M' T -> Tm.sn (Ty.unmark_app M)` via set-theoretic realizability. Source comments state assumptions = "the axioms of ZF."

2. **CC consistency — PROVED (three routes).** `SN_CC.v:633` (`consistency`), `SN_CC_Real.v:461` (`consistency`), and `ModelCC.v:41` (`cc_consistency`) all prove no closed proof of `False` (`Prod prop (Ref 0)`), reducing to the generic `model_consistency` (`GenModelSN.v:214`).

3. **ECC strong normalization — PROVED.** `SN_ECC.v:666` and `SN_ECC_Real_syntax.v` prove SN for the Extended CC with universe hierarchy. Source comments state assumptions = "the axioms of ZF, and the existence of Grothendieck universes" (`ZFecc.v:83` `Axiom infinite_seq_of_grot_univ`, `Zecc.v:16` `Axiom infinite_seq_of_Zuniv`).

4. **CIC — INCOMPLETE.** The CIC model files (`broken/ModelCIC.v`, `broken/ModelCIC2.v`) are work-in-progress with `Admitted` proofs. `ModelZ_CIC0.v` has proved W-type typing lemmas (`typ_WI`, `typ_Wc`, `W_rect_typ`, `W_rect_iota`) but no full CIC SN theorem.

5. **36 `Admitted` proofs** exist but none affect the headline CC/ECC SN/consistency theorems. They are in peripheral code: `NonUniform.v` (7), `tests/ZFcard.v` (7), `broken/` (12), `GEns.v` (2), `sketches/` (3), `fotheory/` (1), `tests/test.v` (3), `sketches/ModelCC_choice.v` (1).

6. **42 top-level `Axiom` declarations**, including: axiom of choice (`Ens.v:21`), excluded middle (`ZFordcl.v:154`), replacement/collection (`EnsEm.v:1527,1546`), Grothendieck universes (`ZFecc.v:83`, `Zecc.v:16`), functional extensionality (`NonUniform.v:29`, `hEns.v:11`), and prop-truncation elimination (`hott.v:478`).

### Variant status summary

| Variant | SN | Consistency | Key gap |
|---------|-----|-------------|---------|
| **CC** | ✅ Proved | ✅ Proved | ZF axioms + choice |
| **ECC** | ✅ Proved | ✅ (via SN) | ZF + Grothendieck universes |
| **CIC** | ⚠️ WIP (`broken/`) | ❌ Absent | Admitted proofs in `broken/ModelCIC*.v` |
| **Nat** | ✅ Typing rules proved | — | Sized/partial nat parameters |
| **W-types** | ✅ Typing rules proved | — | ZF + Grothendieck + W-params |

**Model/soundness/completeness:** Soundness proved via `int_sound`/`interp_sound`. Consistency and SN proved for CC/ECC relative to Coq's consistency + formalized ZF + classical axioms + (for ECC) large cardinals. No completeness proof found. Subject reduction not stated as a standalone theorem.

→ See [02-proved-theorems.md](02-proved-theorems.md) for the full status table, all theorem names with file:line references, and the complete assumptions inventory.
