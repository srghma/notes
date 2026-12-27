Based on my analysis of the `Lean0` repository, here is the comprehensive breakdown:

---

# Lean0: Expression Representation Analysis

## Overview

`Lean0` occupies a unique and highly rigorous niche: it is an **experimental tool for verifying Lean 4 proofs against an explicit axiomatic presentation of Lean's type theory**, using **Metamath Zero (MM0)** as the minimal, trusted logical framework.

Instead of building a verified kernel in Lean (like `con-leche`) or proving metatheorems about a model (like `metalean`), `Lean0` acts as a **proof certificate generator**. It intercepts the steps taken by a modified `nanoda` kernel during type checking and definitional equality, and translates them into a massive, step-by-step MM0 proof. A tiny, human-inspectable MM0 verifier (like `mm0-c`) then checks this derivation against a fixed set of axioms.

**Key insight**: `Lean0` does not define its own `Expr` datatype in Lean. Instead, it defines the **syntax and typing rules of Lean's type theory directly in Metamath Zero** (`spec/lean.mm0`), and uses Rust to translate `nanoda`'s internal AST into MM0 proof steps.

---

## 1. The Core Syntax: Axiomatized in Metamath Zero (MM0)

**Location:** `spec/lean-core.mm0`, `spec/lean-ind.mm0`, `spec/lean-lit.mm0`

The "AST" of Lean0 is not a Lean inductive type, but a **first-order logical specification in MM0**. It defines the syntax, typing judgment (`⊢`), and definitional equality (`≈`) as relations over closed first-order terms.

```mm0
-- PART I: SYNTAX (Unary naturals for de Bruijn indices)
strict free sort nat;
term nz: nat;          -- 0
term s: nat > nat;     -- successor

-- Expressions (simplified view)
strict free sort expr;
term bvar: nat > expr;
term sort: level > expr;
term app: expr > expr > expr;
term lam: expr > expr > expr;
-- ... (constants, inductives, quotients, etc.)

-- PART III: THE RULES (Typing and Definitional Equality)
-- Example: Beta reduction
axiom beta (G: ctx) (A B: expr) (v: expr):
  <: G |- (\ A, B) v == B [v / #0] :>
```

### Key Design Choices in the MM0 Spec:
1. **No Environment Term**: Unlike `metalean` or `con-leche`, there is no `Environment` object. A Lean definition is an MM0 `def` returning `expr`, whose arguments are its universe parameters. Delta reduction is just MM0 unfolding.
2. **Unary Naturals for Indices**: De Bruijn indices, context lengths, and list positions are represented as unary naturals (`nz`, `s`), which simplifies the logical rules for substitution and lifting.
3. **Horn Clauses**: Every axiom is a Horn clause over closed first-order terms. There is no negation, and no sort admits bound variables. This ensures that an MM0 derivation is a finite tree of schematic axiom instances, making the system trivially sound for its standard model.
4. **Accelerated Literals**: Includes a dedicated schema (`lean-lit.mm0`) for `Nat` arithmetic (e.g., `⟪ a + b = c ⟫`). These are rules over provable characterizations, making them slightly stronger than Lean's native definitional equality and allowing efficient verification of large numeral computations without step-by-step unary reduction.

---

## 2. The Pipeline: Nanoda Tracing to MM0 Proof

**Location:** `lean0/src/`, `lean0-check/src/`

The system bridges the gap between a high-performance, unverified kernel (`nanoda`) and a minimal, verified logic (MM0).

```mermaid
graph LR
    A[Lean 4 Source] -->|lean4export| B[NDJSON Declarations]
    B -->|nanoda kernel| C[Type Checking / DefEq Steps]
    C -->|Lean0 Rust Translator| D[MM0 Proof Certificate]
    D -->|mm0-c verifier| E[Valid Derivation]
    E -->|MM0 Set Theory Model| F[Consistency Guaranteed]

    style C fill:#fff9c4,stroke:#f57f17
    style D fill:#e1f5fe,stroke:#01579b
    style E fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

### Step-by-Step:
1. **Tracing**: A modified `nanoda` kernel processes the NDJSON export. Instead of just returning `true`/`false` for definitional equality, it records the exact sequence of rules applied (e.g., beta reduction, delta unfolding, congruence).
2. **Elaboration (`elab.rs`)**: The Lean0 Rust code reads these traces. It maps `nanoda`'s internal `Expr` (from `nanoda_lib`) into MM0 terms.
3. **Inductive Schema (`induct.rs`)**: For inductive types, Lean0 does not trust the kernel's internal representation. Instead, it emits a data term `ind_mk` and proves typing lemmas (`tys_ok`, `ind_wf`) against the MM0 schema. Nested inductives are handled by translating them into auxiliary types in a larger mutual block, exactly as the kernel does, but verified against the schema.
4. **Certificate Generation (`gen.rs`)**: The system outputs a massive `.mm0` file containing the step-by-step derivation of the final typing judgment.
5. **Verification**: The tiny `mm0-c` verifier checks this file against `spec/lean.mm0`. If it passes, the proof is mathematically guaranteed to be derivable from the axioms, regardless of any bugs in `nanoda`'s caching or unification logic.

---

## 3. Metatheoretic Results: Set-Theoretic Model in MM0

**Location:** `spec/tg/` (Tarski-Grothendieck set theory models)

A critical feature of `Lean0` is that its axioms are not just assumed; they are **proven consistent relative to Tarski-Grothendieck (TG) set theory**, and this proof is *also* checked in MM0.

- **Grothendieck Universes**: The model constructs Grothendieck universes to denote `Type u`, providing the necessary closure under type formers.
- **Prop Denotation**: The `Prop` universe is denoted as `{{{}}, {}}`, containing a generic true proposition (with a canonical proof) and a generic false proposition.
- **Inductive Types**: Denoted by fixed-point constructions in the set-theoretic model.
- **Axioms Validated**: The model validates `propext`, `Quot.sound`, and `Classical.choice`.
- **Reflection Result**: The model proves that the denotation of `PSet.{0}` (the cumulative hierarchy), modulo `PSet.Equiv`, is isomorphic to the first universe of the ambient set theory. This implies that independence results (like the independence of the Continuum Hypothesis) for the ambient TG theory reflect to independence results for the Lean0 axioms.

---

## Summary Comparison: All Nine Repositories

| Repository | Primary Goal | Term/Expr Strategy | Key Innovation |
| :--- | :--- | :--- | :--- |
| **`con-leche`** | Verify a custom, hardened kernel | **Custom `ConLeche.Expr`**: Type-safe `fvar`, packed hash, no elaborator artifacts. | Self-contained, verification-optimized kernel syntax. |
| **`lean4lean`** | Reimplement Lean 4 kernel + metatheory | **Dual**: Official `Lean.Expr` (kernel) + minimal `VExpr` (metatheory). | Faithful to the real kernel, but proves theorems on a stripped-down model. |
| **`metarocq`** | Certified plugin/tactic development | **Reified `Template.term` / `PCUIC.term`**: Exact mirror of Rocq's kernel AST inside Rocq. | Allows writing and proving correct AST manipulations *inside* the prover. |
| **`domain-semantics-lean`** | Prove deep metatheorems (injectivity, no-confusion) | **Minimal `Term` + Syntax-labeled tokens/observations**: Untyped AST glued to a denotational domain. | **Labels in the domain**: Syntactic consequences are read directly from semantic soundness. |
| **`lean-inductive-models`** | Translation validation of inductives to a fixed basis | **Official `Lean.Expr` everywhere**: No custom AST, but strict DAG-safe traversal. | **DAG memoization**: Linear-time traversal of exponentially-large trees; reduction to a 4-primitive basis. |
| **`con-panqueque`** | Verified compilation of a kernel checker to low-level code | **Inherited `ConLeche.Expr` + Separation Logic `ExprAt`**: Pure syntax mapped to memory blocks. | **Verified memory layout**: Proves that low-level Pancake pointer manipulation correctly implements pure syntax. |
| **`lean-mini-kernel`** | Educational, minimal implementation of the Lean 4 kernel | **Custom, naive `Expr`**: Pure de Bruijn, no `fvar`/`mvar`, no optimizations. | Radical simplicity: strips away all performance and elaboration features to expose bare-bones CIC. |
| **`Canonical-min`** | Automated reasoning / Unification | **Mutable `MVar` + ES Blocks**: Graph-based, backtracking search. | **Continuation Monad**: Converts type checking into a non-deterministic constraint solver. |
| **`metalean`** | Deep metatheoretic verification of Lean's type theory | **Heavily Indexed `Expr (ζ, ℓ, n)`**: Environment shape and scoping baked into the type. | **Total lookups & Functoriality**: `Sigs` makes environment access total; domain theory avoids normalization. |
| **`Lean0`** | **Proof certificate generation via minimal logic** | **MM0 Axiomatization**: Syntax and rules defined in Metamath Zero; `nanoda` AST translated to MM0. | **Step-by-step verification**: Untrusted kernel traces are compiled into MM0 proofs, validated by a tiny verifier and a TG set-theoretic model. |

---

## Conclusion

`Lean0` represents the **ultimate reduction of trust** in the Lean ecosystem.

While other projects focus on verifying the kernel *within* Lean (which requires trusting Lean's own compiler and kernel to some degree), `Lean0` exports much of the certificate-verification burden to **Metamath Zero**, a logic so simple that its verifier (`mm0-c`) can be audited by a human in a few hours. The frontend and implementation trust boundaries remain explicit.

By translating `nanoda`'s execution traces into MM0 derivations, `Lean0` can make an invalid certificate fail MM0 verification. This end-to-end guarantee is conditional: the Rust/nanoda generator and statement checker are unverified, spec-to-Lean correspondence is argued rather than proved, and some `--statements-only` certificate parts introduce unproved statements as axioms. The TG model is verified relative to TG set theory, choice, and the syntax-encoding axioms.

---

## Proved theorems and verification status

Analyzed at HEAD `c56eaa8` (2026-12-04); the MM0 developments were **actually verified** in this analysis with `abc`/`mm0-zig`/`mm0-c` built from the repo's flake. Full details, status table, and file:line references: [02-proved-theorems.md](02-proved-theorems.md).

1. **The TG model development is proved and machine-checked**: `scripts/tg-check.sh spec/tg/results.mm0` verified **5,598 theorems, 130 axioms, 0 admitted with `sorry!`, 0 warnings** under both `mm0-zig` and `mm0-c`. The 130 axioms are exactly the 77 of `tg.mm0` (Tarski–Grothendieck set theory + choice operator) and the 53 `enc_*` freeness axioms of the syntax encoding.
2. **Consistency of the Lean0 spec relative to TG set theory is proved**: `lean_consistent` (`spec/tg/model/model-ci.mm0:638`) — no closed term has type `Π (p : Prop). p`. Every rule of the 367-axiom spec (`spec/lean*.mm0`) is restated as a same-named **theorem** about the model (e.g. `beta` at `model/model-top.mm0:343`), including Lean's three standard axioms (`propext_inh`, `quot_sound_inh`, `choice_mem`).
3. **Readback/reflection results are proved**: the model's pre-sets are the sets of the first universe (`pset_truth`, `pset_readback` in `spec/tg/readback/model-fo.mm0`), and CH independence for the ambient theory reflects to the Lean0 axioms (`ch_readback`/`nch_readback`).
4. **The Rust/nanoda implementation is unverified executable code** (~14,400 LoC; README: *"not verified in any meaningful sense"*). It was not built or run in this analysis; no implementation correctness is attributed to the MM0 development. The spec-to-Lean correspondence is likewise argued (audit tables), not proved.
5. **Known gaps**: no `sorry!` in `spec/tg/`, but the trusted base is TG + choice + 53 encoding axioms; multi-part certificates with `--statements-only` parts restate unproved statements as axioms (audit §7, one such part in Std); no completeness/subject-reduction/normalization metatheorems — only semantic soundness in the model.
