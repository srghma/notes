Based on the analysis of `/home/srghma/projects/ConZF`, this repository is fundamentally different from the previous ones. It is **not** about type theory verification or kernel implementation. Instead, it is a **formal proof of the consistency of Zermelo-Fraenkel (ZF) set theory**, implemented in Lean 4 by digama0 and ported to Rocq by barras.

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

## The "Flow" (Architecture)

```mermaid
graph TD
    A[PSet.lean: Sets as Trees] --> B[Fml.lean: First-Order Formulas]
    B --> C[Proof.lean: Hilbert Proof System]
    C --> D[ZF.lean: ZF Axioms]
    D --> E[Mat.lean: Materialization]
    E --> F[Ord.lean: Ordinals]
    F --> G[VLevel.lean: Cumulative Hierarchy V_η]
    G --> H[Worldly.lean: Definability & Dichotomy]
    H --> I[Repl.lean: Replacement]
    I --> J[FirstOrder.lean: Main Consistency Proof]

    J --> K[Con ZF]

    style A fill:#e1f5fe,stroke:#01579b
    style B fill:#fff3e0,stroke:#e65100
    style C fill:#e8f5e9,stroke:#2e7d32
    style J fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px
    style K fill:#ffebee,stroke:#c62828,stroke-width:3px
```

### Step-by-Step Flow:

1. **Define the Model (`PSet`)**: Sets as well-founded trees with bisimulation equality.

2. **Define the Language (`Fml`)**: First-order formulas with de Bruijn indices, satisfaction relation `Sat`.

3. **Define the Proof System (`Prf`)**: Hilbert-style calculus with soundness theorem.

4. **Define ZF (`ZF`)**: Encode the 8 axiom schemas as formulas.

5. **Build the Cumulative Hierarchy**: Define `Vl η` (the set of all sets of rank < η), prove it satisfies closure conditions.

6. **Prove the Dichotomy**: For any formula `φ` and parameters, either `V_η ⊨ φ` or there's a larger `V_ρ` that is a model of ZF.

7. **Prove Consistency**: If ZF were inconsistent, it would prove `⊥`, which would be true in all models, but we can construct a model where `⊥` is false.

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
| **domain-semantics-lean** | Metatheory via semantics | `Term` + syntax-labeled `Shape` | Labels in domain for easy injectivity |
| **ConZF** | **Consistency of ZF** | **`PSet` + `Fml` + `Prf`** | **Sets-as-trees, no choice for Replacement** |

ConZF is unique because it is **not** about type theory at all. It is a **model-theoretic consistency proof** for set theory, using:
- A semantic domain (`PSet`) to represent sets
- A syntactic language (`Fml`) to express formulas
- A proof system (`Prf`) to derive theorems

The "flow" is: **build a model → prove it satisfies ZF → conclude consistency**.

---

## The Rocq Port

The `Rocq-ConZF/` directory contains a port of the Lean development to Rocq (Coq), with files like:
- `PSet.v`, `Fml.v`, `Proof.v`, `ZF.v`, `FirstOrder.v`, etc.

This demonstrates the portability of the approach and provides a cross-verification between Lean 4 and Rocq.
