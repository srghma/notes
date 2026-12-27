# `domain-semantics-lean`: syntax and verification analysis

Analyzed at current HEAD `eb0da65` (“Observation model: tokens, ideals and inversion by probes (#3)”). The repository is a pure metatheoretic formalization of a dependently typed λ-calculus, not a verified kernel or a kernel reimplementation. It uses a **syntax-labeled observation model** to prove injectivity, no-confusion, soundness, and operational metatheorems without a logical relation or an adequacy theorem.

## 1. The syntax AST: `Term`

**Location:** `DomainSemantics/Term.lean`

The repository defines a minimal, untyped (but annotation-carrying) syntax tree using de Bruijn indices. It models Π, Σ, `Nat`, `Unit`, a proof-relevant identity type, a fixpoint `Y`, and `Type : Type`:

```lean
inductive Term where
  | bvar (i : Nat)
  | sort (u : Bool)          -- true = Type, false = Prop
  | unit (r : Bool)
  | star (r : Bool)
  | app (f a : Term)
  | lam (A e : Term)         -- carries the domain type
  | forallE (A B : Term)
  | sigma (A B : Term)
  | pair (A B a b : Term)
  | fst (p : Term)
  | snd (p : Term)
  | nat | zero | succ (n : Term)
  | natCase (C M a b : Term)
  | Y (A b : Term)
  | protected id (r : Bool) (A a b : Term)
  | refl (r : Bool) (a : Term)
  | tr (r : Bool) (A a b C x h : Term)
```

There are no `mvar`, `fvar`, or `let` constructors. This is a metatheoretic calculus, not the full Lean kernel grammar.

## 2. The current semantic domain: tokens and observations

**Locations:** `DomainSemantics/Token.lean`, `Interp.lean`, and `Judgement.lean`.

The earlier `ShapeS`/`TShape` development described in older notes was replaced at `eb0da65`; there is no current `Shape.lean`. The current domain consists of finite **tokens** carrying syntactic labels:

```lean
inductive Token where
  | head (l : Label)
  | accept (A t : Term) (x : Token)
  | left (x : Token)
  | right (x : Token)
  | row (A t : Term) (x y : Token)
  | bot
  | join (x y : Token)
```

A `head` observes a type or numeral head; `accept` records that a type accepts a realizer; `left`/`right` observe pair components; and `row` observes a function row. Labels such as `Label.forallE (A B : Term)` retain the syntax needed for inversion results. Tokens are ordered by an observation order `Token.LE`, with equivalence and well-formedness conditions.

`Interp Δ σ ρ e x` says that token `x` is an observation of term `e` at stage `Δ`, under substitution `σ` and token valuation `ρ`. The semantic judgments are:

```lean
def SoundEq (Γ : List Term) (t t' : Term) : Prop :=
  ∀ {{Δ σ σ' ρ}}, Adm Δ Γ σ σ' ρ → ∀ {x},
    Interp Δ σ ρ t x ↔ Interp Δ σ' ρ t' x

def SoundTy (Γ : List Term) (t A : Term) : Prop :=
  ∀ {{Δ σ ρ}}, Adm Δ Γ σ σ ρ → ∀ {x},
    Interp Δ σ ρ t x →
      ∃ y T, Interp Δ σ ρ t y ∧ x.LE Δ y ∧
        Interp Δ σ ρ A T ∧ HasType Δ (t.subst σ) (A.subst σ) y T
```

A `Sound` judgment combines agreement (`SoundEq`) and semantic typing (`SoundTy`). This is a Kripke-style observation model, not a set-theoretic model.

## 3. Architecture and flow

```mermaid
graph TD
    A[Term.lean: syntax and substitution] --> B[DefEq.lean: instrumented definitional equality]
    B --> C[Token.lean: labeled observations and order]
    C --> D[Interp.lean: term observations]
    D --> E[Judgement.lean: SoundEq / SoundTy / Sound]
    E --> F[Sound.lean: semantic soundness]
    F --> G[Inversion.lean / Consequences.lean]
    G --> H1[Π/Σ/Id/sort injectivity]
    G --> H2[15 no-confusion principles]
    G --> H3[subject reduction and progress]
    G --> H4[non-UIP / zero ≠ succ]
```

1. Establish the raw `Term` AST and substitution/weakening machinery.
2. Define the instrumented syntactic judgment `IsDefEq` and the standard judgment `IsDefEq₀`.
3. Build labeled tokens and their observation order.
4. Define `Interp`, semantic agreement, and semantic typing.
5. Prove `IsDefEq.sound`: every derivable syntactic equality is semantically valid.
6. Use soundness and probes to read off injectivity/no-confusion results, then prove weak-head subject reduction and progress.

## Summary comparison

| Repository | Primary goal | Term/Expr strategy | Key innovation |
| :--- | :--- | :--- | :--- |
| **`con-leche`** | Verify a custom, hardened kernel | Custom `ConLeche.Expr` with typed `fvar` and packed data | Verification-oriented kernel syntax |
| **`lean4lean`** | Reimplement Lean 4 kernel and metatheory | Official `Lean.Expr` for the kernel plus minimal `VExpr` for proofs | Faithful kernel syntax with a simplified proof language |
| **`metarocq`** | Certified plugin/tactic development | Reified `Template.term` / `PCUIC.term` | Kernel AST manipulated and certified inside Rocq |
| **`domain-semantics-lean`** | Prove metatheorems about a small calculus | Minimal `Term` plus syntax-labeled tokens/observations | Observations carry syntax, allowing inversion by probes without an adequacy theorem |

## 4. Proved theorems and verification status

At HEAD `eb0da65`, a clean-copy build with the pinned `leanprover/lean4:v4.29.0` toolchain succeeded (`lake build`, 50 jobs), including 11 `#guard_msgs` axiom pins; additional `#print axioms` checks were run on 20 declarations.

- **Semantic soundness is proved:** `IsDefEq.sound` (`Sound.lean:16`).
- **Injectivity and no-confusion are proved:** Π, Σ, Id, and sort injectivity, plus all 15 no-confusion principles (`Inversion.lean:99–158`).
- **Subject reduction and progress are proved** for one-step weak-head reduction: `WHRed.subject_red'` and `progress'` (`Consequences.lean:692, 968`), with canonical forms.
- **Type uniqueness and judgment equivalence are proved:** `IsDefEq.uniq'`, `IsDefEq.uniq_sort`, and `IsDefEq.iff`.
- **No consistency theorem is claimed:** the calculus deliberately includes `Y` and `Type : Type`. Non-triviality of the equational theory is instead witnessed by `zero_ne_succ_zero` and `not_UIP`.
- **No normalization or completeness/adequacy theorem is claimed.** The build-time guards and additional prints reported only `[propext, Quot.sound]` for the checked declarations; purely syntactic regularity lemmas such as `IsDefEq.succ_inj` are axiom-free.

See [02-proved-theorems.md](02-proved-theorems.md) for the full status table, theorem names, source references, and model/soundness/completeness assessment.
