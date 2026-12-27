Based on the analysis of `/home/srghma/projects/ConZF`, this repository is fundamentally different from the previous ones. It is **not** about type theory verification or kernel implementation. Instead, it is a **formal proof of the consistency of Zermelo-Fraenkel (ZF) set theory**, implemented in Lean 4 by digama0. The current Rocq port by barras is still work in progress and does not yet reproduce that proof.

---

## ConZF Analysis

### What It Is

ConZF proves:
```lean
theorem PSet.con_ZF (em : ∀ p : Prop, p ∨ ¬p) : Con ZF
```

**Key properties:**
- Uses **only excluded middle** as a hypothesis (no `Classical.choice`, no `propext`, no `Quot.sound`)
- Uses only `PSet.{0} : Type 1` (two predicative universes)
- Does **not** depend on Mathlib (so the axiom report is meaningful)
- Proves that ZF cannot derive falsity in a Hilbert-style proof system

---

## The Three "ASTs" / Representations

Unlike type theory projects that manipulate terms, ConZF works with three distinct representations:

### 1. **PSet** — Sets as Trees (The Semantic Domain)
**Location:** `ConZF/PSet.lean`

This is the **model of sets**, following Aczel's approach. A set is a well-founded tree where each node has an arbitrary small index type and a function assigning children.

```lean
inductive PSet : Type (u+1)
  | mk (α : Type u) (A : α → PSet) : PSet
```

**Key concepts:**
- **Bisimulation (`≈`)**: Two sets are equal if they have the same tree structure up to bisimulation
- **Membership (`∈`)**: `x ∈ y` means there exists an index `b` such that `x ≈ y.Func b`
- **Extensionality**: Proven from bisimulation
- **∈-induction**: Induction principle for predicates on sets

**Operations defined:**
- `empty`, `upair`, `sUnion`, `powerset`, `omega`
- `rank`, `Vl` (cumulative hierarchy levels)
- `pair`, `ofNat`, etc.

---

### 2. **Fml** — First-Order Formulas (The Object Language)
**Location:** `ConZF/Fml.lean`

This is the syntax of first-order logic with `∈` and `=`, using **de Bruijn indices** for variables.

```lean
inductive Fml : Type
  | mem (i j : Nat)        -- i ∈ j
  | eq (i j : Nat)         -- i = j
  | fls                    -- ⊥
  | imp (φ ψ : Fml)        -- φ → ψ
  | all (φ : Fml)          -- ∀ φ
```

**Derived connectives:**
```lean
def neg (φ : Fml) := imp φ fls
def and (φ ψ : Fml) := neg (imp φ (neg ψ))
def or (φ ψ : Fml) := imp (neg φ) ψ
def ex (φ : Fml) := neg (all (neg φ))
```

**Key operations:**
- `rename`: Apply a variable renaming
- `lift`: Weaken (shift all free variables up by 1)
- `Bound k φ`: All free variables of `φ` are below `k`
- `Sat M φ e`: Satisfaction of `φ` in class model `M` under environment `e`

---

### 3. **Prf** — Proof Trees (The Proof System)
**Location:** `ConZF/Proof.lean`

This is a **Hilbert-style proof system** (based on Mendelson's system) for first-order logic with `∈` and `=`.

```lean
inductive Prf (T : Fml → Prop) : Fml → Prop
  | ax {φ} : T φ → Prf T φ                    -- Nonlogical axiom
  | k {φ ψ} : Prf T (imp φ (imp ψ φ))         -- K combinator
  | s {φ ψ χ} : Prf T (imp (imp φ (imp ψ χ)) (imp (imp φ ψ) (imp φ χ)))  -- S combinator
  | dne {φ} : Prf T (imp (neg (neg φ)) φ)     -- Double negation elimination
  | mp {φ ψ} : Prf T (imp φ ψ) → Prf T φ → Prf T ψ  -- Modus ponens
  | gen {φ} : Prf T φ → Prf T (all φ)         -- Generalization
  | inst {φ} (j : Nat) : Prf T (imp (all φ) (rename (inst j) φ))  -- Instantiation
  | dist {φ ψ} : Prf T (imp (all (imp (lift φ) ψ)) (imp φ (all ψ)))  -- Distribution
  | refl (i : Nat) : Prf T (eq i i)           -- Reflexivity of =
  | eq_mem_l (i j k : Nat) : Prf T (imp (eq i j) (imp (mem i k) (mem j k)))  -- Substitutivity
  | eq_mem_r (i j k : Nat) : Prf T (imp (eq i j) (imp (mem k i) (mem k j)))
  | eq_eq (i j k : Nat) : Prf T (imp (eq i j) (imp (eq i k) (eq j k)))
```

**Consistency:**
```lean
def Con (T : Fml → Prop) : Prop := ¬ Prf T fls
```

---

### 4. **ZF** — The Axioms of Set Theory
**Location:** `ConZF/ZF.lean`

The axioms are encoded as specific formulas:

```lean
inductive ZF : Fml → Prop
  | ext : ZF ZFAx.ext          -- Extensionality
  | found : ZF ZFAx.found      -- Foundation
  | pair : ZF ZFAx.pair        -- Pairing
  | union : ZF ZFAx.union      -- Union
  | power : ZF ZFAx.power      -- Power set
  | inf : ZF ZFAx.inf          -- Infinity
  | sep (ψ : Fml) : ZF (ZFAx.sep ψ)    -- Separation schema
  | repl (ψ : Fml) : ZF (ZFAx.repl ψ)  -- Replacement schema
```

**Example — Extensionality:**
```lean
def ext : Fml := imp (all (iff (mem 0 1) (mem 0 2))) (eq 0 1)
-- ∀z (z ∈ x ↔ z ∈ y) → x = y
```

**Example — Replacement schema:**
```lean
def repl (ψ : Fml) : Fml :=
  imp (all (imp (mem 0 1) (all (all (imp (rename r1 ψ) (imp (rename r2 ψ) (eq 1 0)))))))
    (ex (all (imp (ex (and (mem 0 3) (rename r3 ψ))) (mem 0 1))))
-- ∀x (x ∈ a → ∀y ∀y' (ψ(x,y) → ψ(x,y') → y = y')) → ∃b ∀y (∃x (x ∈ a ∧ ψ(x,y)) → y ∈ b)
```

---

## The "Flow" (conceptual architecture, not the import graph)

```mermaid
graph TD
    A[PSet.lean: sets as trees] --> B[Fml.lean: first-order formulas]
    A --> C[Proof.lean: Hilbert proof system]
    B --> C
    C --> D[ZF.lean: ZF axioms]
    D --> E[Mat/Repl/Rule: replacement and materialization]
    E --> F[Worldly/VLevel: definability and cumulative hierarchy]
    F --> G[FirstOrder.lean: model construction]
    G --> H[Con ZF]

    style A fill:#e1f5fe,stroke:#01579b
    style B fill:#fff3e0,stroke:#e65100
    style C fill:#e8f5e9,stroke:#2e7d32
    style G fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px
    style H fill:#ffebee,stroke:#c62828,stroke-width:3px
```

### Step-by-Step Flow:

1. **Define the Model (`PSet`)**: Sets as well-founded trees with bisimulation equality.

2. **Define the Language (`Fml`)**: First-order formulas with de Bruijn indices, satisfaction relation `Sat`.

3. **Define the Proof System (`Prf`)**: Hilbert-style calculus with soundness theorem.

4. **Define ZF (`ZF`)**: Encode the 8 axiom schemas as formulas.

5. **Build the Cumulative Hierarchy**: Define `Vl η` (the sets of rank below `η`) and prove the required closure properties.

6. **Prove the Dichotomy**: either Replacement holds for every functional relation on `PSet`, yielding the full sets-as-trees model, or an ordinal `ρ` with the required non-reachability properties yields a level `V_ρ` modeling ZF.

7. **Prove Consistency**: soundness of the Hilbert calculus transfers the model's non-derivability of `⊥` to `Con ZF`.

---

## Key Innovations

### 1. **No Choice Needed for Replacement**
The README states: *"Replacement in the sets-as-trees model does not need a choice or description operator: large elimination of `Acc` over a carrier as big as the type of sets is enough."*

This is significant because many consistency proofs require the axiom of choice to handle Replacement.

### 2. **Minimal Axiom Usage**
- Only excluded middle (`∀ p : Prop, p ∨ ¬p`)
- No `Classical.choice`
- No `propext` (propositional extensionality)
- No `Quot.sound` (quotient soundness)

This makes the axiom report clean and meaningful.

### 3. **Two Predicative Universes**
Uses only `PSet.{0} : Type 1`, avoiding impredicative universes or large cardinal assumptions.

---

## Comparison with Previous Projects

| Project | Goal | "AST" Strategy | Key Innovation |
| :--- | :--- | :--- | :--- |
| **ConLeche** | Verify Lean kernel | Custom `ConLeche.Expr` | Type-safe, verification-optimized syntax |
| **lean4lean** | Reimplement Lean 4 | `Lean.Expr` + `VExpr` | Faithful kernel + minimal metatheory |
| **MetaRocq** | Certified plugins | Reified `Template.term` | Reflective programming in Rocq |
| **domain-semantics-lean** | Metatheory via semantics | `Term` + syntax-labeled tokens/observations | Labels in domain for easy injectivity |
| **ConZF** | **Consistency of ZF** | **`PSet` + `Fml` + `Prf`** | **Sets-as-trees, no choice for Replacement** |

ConZF is unique because it is **not** about type theory at all. It is a **model-theoretic consistency proof** for set theory, using:
- A semantic domain (`PSet`) to represent sets
- A syntactic language (`Fml`) to express formulas
- A proof system (`Prf`) to derive theorems

The "flow" is: **build a model → prove it satisfies ZF → conclude consistency**.

---

## The Rocq Port

The `Rocq-ConZF/` directory contains a **work-in-progress** port of the Lean development to Rocq (Coq), including `PSet.v`, `Fml.v`, `ZF.v`, and `FirstOrder.v`. It does **not** currently contain `Proof.v` or a ported Hilbert proof system. At HEAD `4221547` it has 72 `Admitted` proofs and an uninterpreted `Parameter Con`, so it is not yet a verified consistency proof or a cross-verification of the Lean result. See the status section below.

---

## Proved theorems and verification status (update 2026-12-27, HEAD `4221547`)

Full details, status tables and file:line references: **[02-proved-theorems.md](02-proved-theorems.md)**. Method: source inspection of the current clone at HEAD `4221547`; **builds were not run** (Lean toolchain download timed out; no `rocq`/`coqc` installed).

Key findings:

1. **Lean port: `PSet.con_ZF` is PROVED** (`ConZF/FirstOrder.lean:257`) with **zero `sorry`/`admit`/axiom declarations** in all 18 Lean files. Excluded middle is an explicit theorem parameter, not an axiom; `Classical.choice`/`propext`/`Quot.sound` are absent, enforced at build time by `#guard_msgs in #print axioms con_ZF` (`FirstOrder.lean:263`) and CI.
2. **Hilbert soundness is PROVED** (`PSet.soundness`, `ConZF/Proof.lean:44`; `PSet.Con.of_model`, `:67`); **completeness is ABSENT** in both ports (not needed for the consistency result). Also proved: `con_ZF'` (`Uniform.lean:126`), `con_ZF_of_not_not_em` and `con_ZF_of_dns` (`Stable.lean:13,26`) — `Con ZF` from ¬¬EM / double-negation shift, still axiom-free.
3. **Semantic model exists:** `PSet` sets-as-trees in `Type 1` with bisimulation, extensionality and ∈-induction proved; the ZF model is the full universe or `V_ρ`/`HG`. Subject reduction/normalization: N/A (no reduction semantics in this development).
4. **Rocq port is WIP, not a verified result:** 72 `Admitted.` across 11 files, **`Parameter Con`** (`Rocq-ConZF/ZF.v:3`), and **no `Proof.v`/`Prf`/soundness** — the Hilbert proof system was not ported. Its `con_ZF` (`FirstOrder.v:346`) is a `Qed` proof skeleton over admitted lemmas, so it is ASSUMED in effect.
5. **Correction to the section above:** the Rocq port does **not** contain `Proof.v`; `Rocq-ConZF/` has no proof-system file, and `_CoqProject` excludes `Uniform.v`, `HoZF.v`, `FmlSet.v`. The "does not depend on any axioms" comments in the Rocq files are copied from Lean and cannot hold there.
