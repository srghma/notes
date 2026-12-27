# Proved Theorems and Verification Status — Anders

## Scope & Method

- **Repository:** `/home/srghma/projects/anders`
- **Commit:** `e13757829` ("pi calculus")
- **Type:** Standalone OCaml proof assistant (derivative of `cubicaltt` with `cohesivett` and `simplicialtt` features)
- **Method:** Source inspection of the OCaml kernel (`src/ocaml/`) and tracked `.anders` files (`library/` and `experiments/`). No builds were run.
- **Key distinction:** The OCaml kernel is an **implementation**, not a formal proof. The `.anders` files are repository-owned formal developments written *in* the Anders language itself.

## Repository Structure

```
anders/
├── src/ocaml/          # OCaml implementation (kernel, parser, REPL)
│   ├── kernel/         # Type checker, evaluator, Kan operations
│   ├── language/       # Parser, lexer, module system
│   └── serialization/  # AST definitions (exp, value types)
├── library/            # 546 .anders formal-development files
│   ├── foundations/    # MLTT, univalent, modal, logic
│   ├── mathematics/    # Algebra, analysis, homotopy, topoi
│   ├── stacks/         # Schemes, varieties, cohomology
│   └── spheres/        # Chromatic homotopy, K-theory, motivic
├── foundations/        # Root-level documentation/site tree (HTML/Pug, not additional .anders proofs)
├── mathematics/        # Root-level documentation/site tree
├── stacks/             # Root-level documentation/site tree
├── spheres/            # Root-level documentation/site tree
└── experiments/        # 16 experimental .anders files
```

## Interval/Face Structure

Anders implements **two distinct interval types**:

### 1. CCHM Interval `I` — de Morgan algebra

**Location:** `src/ocaml/serialization/spec.ml:55`

```ocaml
| EI | EDir of dir | EAnd of exp * exp | EOr of exp * exp | ENeg of exp  (* CCHM interval *)
```

- **Has negation:** `ENeg` / `-i`
- **Has conjunction:** `EAnd` / `∧`
- **Has disjunction:** `EOr` / `∨`
- **Structure:** De Morgan algebra (distributive lattice with involutive negation)
- **Used for:** `PathP`, `transp`, `hcomp`, `Glue`, partial elements
- **Kernel implementation:** `src/ocaml/kernel/formula.ml` — DNF solver with `VNeg`, `VAnd`, `VOr` constructors and full de Morgan normalization
- **Library proofs:** `library/foundations/univalent/path.anders` proves de Morgan laws:
  - `¬-of-∧ : Id I -(i ∧ j) (-i ∨ -j)`
  - `¬-of-∨ : Id I -(i ∨ j) (-i ∧ -j)`
  - `∧-distrib-∨`, `∨-distrib-∧`, `∧-assoc`, `∧-comm`, `∨-comm`

### 2. Directed Interval `Δ¹` — monotone distributive lattice (no negation)

**Location:** `src/ocaml/serialization/spec.ml:75`

```ocaml
| ED1 | EDDir of dir | EDAnd of exp * exp | EDOr of exp * exp  (* Directed Interval Δ¹ *)
```

- **No negation:** No `EDNeg` constructor
- **Has conjunction:** `EDAnd` / `∧d`
- **Has disjunction:** `EDOr` / `∨d`
- **Structure:** Monotone distributive lattice (cartesian-like, **not** de Morgan)
- **Used for:** `HomP` (extension types), simplicial type theory, synthetic (∞,1)-categories
- **Kernel implementation:** `src/ocaml/kernel/formula.ml:179` — separate section "Monotone distributive lattice for the directed interval Δ¹ (no negation!)" with `VDAnd`, `VDOr`, `VDDir` constructors. The `revDFormula` function only swaps 0↔1 (order reversal), not general negation.
- **Library proofs:** `library/foundations/modal/directed.anders` proves lattice laws via **strict equality** `Id` (definitional, using `ref`):
  - `∧d-comm`, `∨d-comm`, `∧d-assoc`, `∨d-assoc`
  - `∧d-distrib-∨d`, `∨d-distrib-∧d`
  - `∧d-idem`, `∨d-idem`, `∧d-absorb`

## Formal Development Statistics

| Metric | Count |
|--------|-------|
| `.anders` files (total) | 562 |
| `.anders` files (library/) | 546 |
| `def` declarations (total) | 16,143 (15,915 in `library/`) |
| `postulate`/`axiom` declarations | 27 (all in `mahlo.anders`) |
| `sorry`/`admit`/`EHole` in library | 0 |

## Status Classification

### PROVED / CHECKED — Repository-owned formal declarations

These are `def` declarations with complete bodies — no `sorry`, `admit`, or `postulate` in their bodies. The lexical count includes computational definitions as well as propositional theorems; only declarations whose type is a proposition should be read as theorems.

#### Foundations (MLTT)

| Theorem | File | Description |
|---------|------|-------------|
| `ℕ-βz`, `ℕ-βs` | `library/foundations/mltt/nat.anders` | Natural number induction computation rules (judgmental) |
| `ℕ-η` | `library/foundations/mltt/nat.anders` | Natural number eta rule (propositional) |
| `plus-zero-r`, `plus-succ-r` | `library/foundations/mltt/nat.anders` | Arithmetic properties of addition |
| `univ-intro`, `univ-elim`, `univ-computation` | `library/foundations/univalent/equiv.anders` | Univalence axiom as a theorem (Glue-based) |
| `idIsEquiv`, `idEquiv` | `library/foundations/univalent/equiv.anders` | Identity equivalence |
| `depYonedaEquiv` | `library/mathematics/topoi/yoneda.anders` | Dependent Yoneda lemma (unconditional, 0 axioms) |
| `repYonedaEquiv` | `library/mathematics/topoi/yoneda.anders` | Representable Yoneda lemma & full faithfulness |

#### Homotopy Theory

| Theorem | File | Description |
|---------|------|-------------|
| H-space sphere classification | `library/mathematics/homotopy/hspace.anders` | Adams-Atiyah: H-spaces exist only on S⁰, S¹, S³, S⁷ |
| `allowedDimensionIsProp` | `library/mathematics/homotopy/hspace.anders` | Allowed dimensions form a proposition |
| Blakers-Massey (interface) | `library/mathematics/homotopy/connectivity.anders` | Connectivity theorem (stated as type, see INTENDED) |
| Freudenthal (interface) | `library/mathematics/homotopy/connectivity.anders` | Suspension theorem (stated as type, see INTENDED) |

#### Analysis

| Theorem | File | Description |
|---------|------|-------------|
| `fpsExp-zero` | `library/mathematics/analysis/cexp.anders` | Formal exponential: exp(0) = 1 |
| `fpsExp-diff` | `library/mathematics/analysis/cexp.anders` | Formal exponential: (exp)' = exp |
| `fpsExp-unique` | `library/mathematics/analysis/cexp.anders` | Uniqueness of formal exponential series |
| `factF-nz` | `library/mathematics/analysis/cexp.anders` | Factorial non-vanishing in char-0 fields |
| `cexp-i-nz`, `cexp-ipi-nz` | `library/mathematics/analysis/cexp.anders` | Complex exponential: i ≠ 0, i·π ≠ 0 |
| `cexp-period-1` | `library/mathematics/analysis/cexp.anders` | Euler's identity: exp(2πi) = 1 |
| `pow2`, `Padic2Separated` | `library/stacks/commutative/padic.anders` | 2-adic arithmetic and separability |
| `kummer-lemma3_1-forward` | `library/stacks/commutative/padic.anders` | Kummer image algebra (schanuel.pdf Lemma 3.1) |

#### Interval Structure

| Theorem | File | Description |
|---------|------|-------------|
| `∂-eq-neg-∂` | `library/foundations/univalent/path.anders` | Boundary operator commutes with negation |
| `¬-of-∧`, `¬-of-∨` | `library/foundations/univalent/path.anders` | De Morgan laws for CCHM interval |
| `∧-distrib-∨`, `∨-distrib-∧` | `library/foundations/univalent/path.anders` | Distributivity for CCHM interval |
| `∧d-comm`, `∨d-comm` (etc.) | `library/foundations/modal/directed.anders` | Lattice laws for directed interval Δ¹ (via strict equality) |

### ASSUMED — Axioms and postulates

All 27 `postulate` declarations are in `library/foundations/logic/mahlo.anders`, axiomatizing the Aczel–Setzer Mahlo universe via induction-recursion:

| Postulate | Type | Purpose |
|-----------|------|---------|
| `Mahlo` | `U₁` | Universe of codes for Mahlo universe |
| `Elv` | `Mahlo → U₁` | Decoding family |
| `Universe` | `(F : FamOp) → (G : MahloOp F) → U₁` | Sub-universe closed under operators |
| `Elt` | `Universe F G → Mahlo` | Embedding of sub-universe codes |
| `empty_`, `unit_`, `nat_` | `Mahlo` | Basic type codes |
| `pi_`, `sigma_` | `(a : Mahlo) → (Elv a → Mahlo) → Mahlo` | Π and Σ type codes |
| `uni_` | `(F : FamOp) → (G : MahloOp F) → Mahlo` | Mahlo reflection constructor |
| `Elv_empty`, `Elv_unit`, `Elv_nat` | `PathP ...` | Decoding equations for basic codes |
| `Elv_pi`, `Elv_sigma`, `Elv_uni` | `PathP ...` | Decoding equations for composite codes |
| `MahloLift`, `mahloLift`, `mahloLower` | various | Universe lift from U to U₁ |
| `SubElem`, `elt` | various | Element-level wrappers |

These `postulate` declarations are parsed as `AXIOM` tokens → `Axiom` declarations → `Assume` kernel requests. In the kernel (`protocol.ml:115`), `Assume` adds a global variable with an opaque `Var` value — it is an assumption, not a proof.

### INTENDED — Stated as goals/interfaces, not fully proved

Several major theorems are stated as **interfaces** (types of the form `A → B → C`) rather than as fully constructed proof terms:

| Theorem | File | Status |
|---------|------|--------|
| Blakers-Massey Connectivity | `library/mathematics/homotopy/connectivity.anders` | `BlakersMasseyData` type defined; interface only |
| Freudenthal Suspension | `library/mathematics/homotopy/connectivity.anders` | Interface type defined; proof not constructed |
| Directed Univalence | `library/mathematics/topoi/univalence.anders` | `DirUniverseData` type defined; interface only |
| Straightening/Unstraightening | `library/mathematics/topoi/univalence.anders` | `StraighteningData` type defined; interface only |

These are **types** (statements of what would constitute a proof) but the actual proof terms are not provided in the inspected files.

### ABSENT — No relevant declarations found

- No `sorry` equivalents found in any library file
- No `admit` equivalents found
- No `EHole` (hole) usage in library files (holes exist in the AST but are not used in the library)

## OCaml Kernel Status

**The OCaml kernel is NOT formally verified.** It is an executable implementation written in OCaml (~2000 LOC for core evaluation rules, per README). There is no formal proof of:

- Consistency of the kernel
- Soundness of the type checker
- Subject reduction
- Normalization/termination
- Canonicity

The kernel's correctness relies on the OCaml implementation being correct, which is **not** machine-checked within this repository. This is a critical distinction: the `.anders` library files contain formal proofs *within* the Anders type theory, but the Anders type checker itself (the OCaml kernel) is not formally verified.

## Soundness, Consistency, Completeness Assessment

### Consistency
- **Within Anders type theory:** The library uses only 27 postulates (all in `mahlo.anders`). The library's ~15,915 `def` declarations are checked from the kernel's primitive rules (the total including experiments is 16,143). If the kernel is consistent, the library is consistent modulo those 27 postulates.
- **Kernel consistency:** NOT formally verified. The OCaml kernel is an implementation; its consistency depends on the correctness of the OCaml code, which is not machine-checked.

### Soundness
- **Within Anders type theory:** Each `def` declaration is checked by the kernel before being added to the context. If the kernel's type checker is sound, then all proved theorems are sound.
- **Kernel soundness:** NOT formally verified.

### Completeness
- The library aims for broad coverage (algebra, analysis, homotopy, stacks, spheres) but is not complete for all of mathematics.
- Several headline theorems are stated as interfaces rather than proved (see INTENDED above).

### Subject Reduction / Normalization
- The kernel implements CCHM Kan operations (`transp`, `hcomp`) with computational rules as documented in the README's "Canonical Equations" section.
- These computational rules are **specifications** (canonical equations), not formally proven properties of the OCaml implementation.
- No formal proof of subject reduction or normalization exists in the repository.

### Semantic/Set-Theoretic Model
- **No semantic or set-theoretic model** of the Anders type theory is constructed in the repository.
- The CCHM cubical model is referenced in the README (Cavallo–Mörtberg–Swan) but not formalized here.

## Summary

| Aspect | Status |
|--------|--------|
| Repository-owned formal declarations | YES — 16,143 `def` declarations with complete bodies (lexical count; only propositional declarations are theorems) |
| Formal verification of OCaml kernel | NO — kernel is an implementation, not a proof |
| Interval structure | TWO intervals: CCHM `I` (de Morgan, with negation) and Δ¹ (monotone distributive lattice, no negation) |
| Axioms/postulates | 27, all in `mahlo.anders` (Aczel–Setzer Mahlo universe) |
| `sorry`/`admit` in library | NONE found |
| Major theorems as interfaces only | Blakers-Massey, Freudenthal, Directed Univalence, Straightening |
| Semantic model constructed | NO |
| Subject reduction / normalization proofs | NO |
