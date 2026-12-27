Based on the analysis of the `/home/srghma/projects/domain-semantics-lean` repository, this project takes a fundamentally different approach from the others. It is not a verified kernel (`ConLeche`), a kernel reimplementation (`lean4lean`), or a plugin framework (`MetaRocq`).

Instead, it is a **pure metatheoretic formalization** of a dependently typed λ-calculus, using a novel **syntax-labeled denotational semantics** to prove deep properties (like Π-injectivity, no-confusion, and subject reduction) *without* needing a complex logical relation or an adequacy theorem.

Here is the breakdown of the AST and the workflow ("flow").

---

### 1. The Syntax AST: `Term`
**Location:** `DomainSemantics/Term.lean`

The repository defines a minimal, untyped (but annotation-carrying) syntax tree using de Bruijn indices. It models a calculus with Π, Σ, `Nat`, `Unit`, a proof-relevant identity type, a fixpoint `Y`, and `Type : Type`.

```lean
inductive Term where
  | bvar (i : Nat)
  | sort (u : Bool)          -- true = Type, false = Prop
  | unit (r : Bool)
  | star (r : Bool)
  | app (f a : Term)
  | lam (A e : Term)         -- Carries domain type 'A' as data
  | forallE (A B : Term)     -- Carries domain 'A' and codomain 'B' as data
  | sigma (A B : Term)
  | pair (A B a b : Term)
  | fst (p : Term)
  | snd (p : Term)
  | nat | zero | succ (n : Term)
  | natCase (C M a b : Term)
  | Y (A b : Term)           -- Fixpoint combinator
  | protected id (r : Bool) (A a b : Term) -- Proof-relevant identity type
  | refl (r : Bool) (a : Term)
  | tr (r : Bool) (A a b C x h : Term)     -- Transport (J)
```
*Note: Unlike kernel ASTs, this has no `mvar`, `fvar`, or `let`. It is purely the core calculus needed for the metatheoretic proofs.*

---

### 2. The Semantic Domain: `Shape` (The Core Innovation)
**Location:** `DomainSemantics/Shape.lean`

This is the most distinctive part of the repository. Instead of a standard set-theoretic model or a syntactic logical relation, it defines a **level-graded family of "shape" structures**.

Crucially, **every semantic shape carries the syntactic `Term` labels of the type or term it approximates**.

```lean
inductive ShapeS (Shape : Type) : Type where
  | bot : ShapeS Shape
  | sort (rel : Bool) : ShapeS Shape
  | unit (rel : Bool) : ShapeS Shape
  -- A Π-shape carries the syntactic labels 'A' and 'B', plus a semantic graph
  | forallE (A B : Term) : Shape → List (Entry Shape) → ShapeS Shape
  -- A λ-shape carries the syntactic domain label 'A' and a graph of probes
  | lam (A : Term) : List (Entry Shape) → ShapeS Shape
  -- A pair carries the syntactic term 'a' as a label, ensuring Σ's η holds
  | pair (A a : Term) : Shape → Shape → ShapeS Shape
  | nat | zero | succ (n : Shape)
  | protected id (rel : Bool) (A a b : Term) : ShapeS Shape
  | refl : ShapeS Shape
```

**Why carry syntactic labels in the semantics?**
As the README states: *"The labels are what glue syntax into the domain: a function shape's graph is looked up at the label of the argument, and Π-injectivity is then a projection out of a Π-shape's label."*
By embedding the syntax directly into the semantic domain, you can prove syntactic properties (like "if two Π-types are definitionally equal, their domains and codomains are equal") simply by **projecting the labels out of the semantic shape**, bypassing the need for a separate adequacy theorem.

---

### 3. The "Flow" (Architecture & Pipeline)

The project is structured as a strict, linear dependency chain. The flow moves from raw syntax to deep metatheorems via semantic soundness.

```mermaid
graph TD
    A[Term.lean: Untyped Syntax + Substitution] --> B[DefEq.lean: Syntactic Typing Judgment Γ ⊢ t ≡ t' : A]
    B --> C[Shape.lean: Syntax-Labeled Semantic Domain]
    C --> D[HasType.lean: Semantic Typing of Shapes TShape.HasType]
    D --> E[Interp.lean: Interpretation Relation Interp Γ t σ ρ v]
    E --> F[Sound.lean: Soundness Theorem IsDefEq.sound]
    F --> G[Inversion.lean / Consequences.lean]

    G --> H1[Π/Σ/Id Injectivity]
    G --> H2[15 No-Confusion Principles]
    G --> H3[Subject Reduction & Progress]
    G --> H4[Non-UIP / zero ≠ succ]

    style C fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style F fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    style G fill:#f3e5f5,stroke:#6a1b9a,stroke-width:2px
```

#### Step-by-Step Flow:
1. **Define Syntax (`Term.lean`)**: Establish the raw AST and the substitution/weakening machinery (`Lift`, `Subst`).
2. **Define Syntactic Rules (`DefEq.lean`)**: Define the standard, instrumented definitional equality and typing judgment (`IsDefEq`).
3. **Build the Labeled Domain (`Shape.lean`)**: Define the semantic domain where values are finite approximations (graphs) tagged with the `Term` AST they represent.
4. **Define Semantic Typing (`HasType.lean`)**: Define what it means for a `Shape` to be well-typed (`TShape.HasType`), including the critical `TShape.Named` condition, which ensures admissibility (each slot "names" the term it stands for, making Σ's η rule hold).
5. **Define Interpretation (`Interp.lean`)**: Define the relation `Interp Δ Γ t σ ρ v`, which links a syntactic term `t` under substitution `σ` to a semantic shape `v`.
6. **Prove Soundness (`Sound.lean`)**: The centerpiece. Prove that if `Γ ⊢ t ≡ t' : A` syntactically, then their semantic interpretations are related and well-typed.
7. **Extract Metatheorems (`Inversion.lean` / `Consequences.lean`)**: Because the semantic shapes *contain the syntax as labels*, you can now prove things like Π-injectivity simply by saying: "By soundness, the interpretations are equal. Therefore, their embedded syntactic labels `A` and `B` must be equal." No complex logical relation or adequacy proof is required.

---

### Summary Comparison of All Four Repositories

| Repository | Primary Goal | Term/Expr Strategy | Key Innovation |
| :--- | :--- | :--- | :--- |
| **`con-leche`** | Verify a custom, hardened kernel | **Custom `ConLeche.Expr`**: Type-safe `fvar`, packed hash, no elaborator artifacts. | Self-contained, verification-optimized kernel syntax. |
| **`lean4lean`** | Reimplement Lean 4 kernel + metatheory | **Dual**: Official `Lean.Expr` (kernel) + minimal `VExpr` (metatheory). | Faithful to the real kernel, but proves theorems on a stripped-down model. |
| **`metarocq`** | Certified plugin/tactic development | **Reified `Template.term` / `PCUIC.term`**: Exact mirror of Rocq's kernel AST inside Rocq. | Allows writing and proving correct AST manipulations *inside* the prover. |
| **`domain-semantics-lean`** | Prove deep metatheorems (injectivity, no-confusion) | **Minimal `Term` + Syntax-Labeled `Shape`**: Untyped AST glued to a denotational domain. | **Labels in the domain**: Syntactic consequences are read directly from semantic soundness, avoiding logical relations/adequacy. |

In short, `domain-semantics-lean` is a beautiful example of **denotational semantics used as a practical tool for syntactic metatheory**, where the semantic domain is deliberately "contaminated" with syntax to make the final proofs trivial projections.
