Based on the analysis of the **MetaRocq** repository, it uses a **layered AST architecture** written in Rocq (formerly Coq). Unlike `ConLeche` (which built a custom kernel from scratch) or `lean4lean` (which split the executable kernel and metatheory), MetaRocq **reifies the actual Rocq kernel's AST directly into Rocq's logic** so it can be manipulated and verified *within* Rocq itself.

Here is the breakdown of the Term/Expr ASTs they use and the typical workflow ("flow").

---

### 1. The Three Layers of the MetaRocq AST

MetaRocq maintains three distinct but related term representations, each serving a different purpose in the pipeline.

#### A. PCUIC AST (`theories/PCUIC/PCUICAst.v`)
**Purpose:** The foundational, mathematically clean metatheory. PCUIC (Polymorphic Cumulative Calculus of Inductive Constructions) is a simplified, formalized version of Rocq's core calculus used for proving meta-theorems. Subject reduction is proved; normalization and consistency results are conditional on additional assumptions described below.

```coq
Inductive term :=
| tRel (n : nat)                                (* De Bruijn index (bound var) *)
| tVar (i : ident)                              (* Free variable *)
| tEvar (n : nat) (l : list term)               (* Existential variable / metavariable *)
| tUniv (u : Universe.t)                        (* Universe level (Sort) *)
| tProd (na : aname) (A B : term)               (* Dependent product / forall *)
| tLambda (na : aname) (A t : term)             (* Lambda abstraction *)
| tLetIn (na : aname) (b B t : term)            (* Let binding *)
| tApp (u v : term)                             (* Binary application *)
| tConst (k : kername) (ui : Instance.t)        (* Global constant + universe instance *)
| tInd (ind : inductive) (ui : Instance.t)      (* Inductive type *)
| tConstruct (ind : inductive) (n : nat) (ui : Instance.t) (* Constructor *)
| tCase (indn : case_info) (p : predicate term) (c : term) (brs : list (branch term)) (* Pattern matching *)
| tProj (p : projection) (c : term)             (* Record projection *)
| tFix (mfix : mfixpoint term) (idx : nat)      (* Fixpoint (recursive) *)
| tCoFix (mfix : mfixpoint term) (idx : nat)    (* Co-fixpoint (corecursive) *)
| tPrim (prim : prim_val term).                 (* Primitive values (int, float, string) *)
```
*Note: Application (`tApp`) is strictly **binary** here to keep the formalization minimal.*

#### B. Template AST (`theories/Template/Ast.v`)
**Purpose:** The practical, user-facing API for quoting and manipulating terms. It closely mirrors PCUIC but adds convenience features needed for real-world plugin development.

**Key differences from PCUIC:**
- **N-ary Application**: `tApp (f : term) (args : list term)` instead of binary.
- **Explicit Casts**: `tCast (t : term) (kind : cast_kind) (v : term)` (Rocq kernels often insert explicit casts for universe polymorphism or conversion).
- **Direct Primitives**: `tInt`, `tFloat`, `tString`, `tArray` are top-level constructors for easier handling.

#### C. Erased AST (`theories/Erasure/EAst.v`)
**Purpose:** Used for extraction (compiling Rocq to OCaml, C, etc.). It strips away all typing and proof-related information, leaving only the computational content.

**Key differences:**
- **Proof Erasure**: All proof terms are collapsed into a single `tBox` constructor.
- **No Universes**: `tUniv` and universe instances (`Instance.t`) are completely removed.
- **Simplified Binders**: `tLambda` and `tLetIn` no longer carry type annotations.

---

### 2. The MetaRocq "Flow"

The typical workflow for building a certified plugin, compiler pass, or tactic in MetaRocq follows this pipeline:

```mermaid
graph LR
    A[Rocq Goal / Term] -->|1. Quote| B(Template AST)
    B -->|2. Transform| C(Template AST)
    C -->|3. Verify| D{PCUIC Metatheory}
    D -->|Preserves Typing| C
    C -->|4. Unquote| E[New Rocq Definition / Proof]
    C -->|5. Erase (Optional)| F[Erased AST -> OCaml/C]

    style B fill:#e1f5fe,stroke:#01579b
    style D fill:#fff3e0,stroke:#e65100
    style F fill:#e8f5e9,stroke:#2e7d32
```

#### Step 1: Quoting (Reification)
You start with a standard Rocq term or proof goal. Using the Template-Rocq commands (e.g., `MetaRocq Quote Definition my_term := (my_rocq_term).`), the system **reifies** the kernel's internal C/OCaml term into the `Template.Ast.term` inductive type. The syntax tree is now a first-class citizen *inside* Rocq's logic.

#### Step 2: Manipulation / Transformation
You write a Rocq function (or a monadic program in `TemplateMonad`) that pattern-matches on and transforms the `term`. For example, a compiler pass might inline certain `tConst` applications, or a tactic might generate a new `tFix` term.

#### Step 3: Certification (The PCUIC Layer)
This is MetaRocq's core value. You don't just transform the term; you **prove** that your transformation is type-preserving.
- You map your `Template.Ast.term` to the formal `PCUIC.term`.
- You use the extensive library of PCUIC metatheory (e.g., `PCUICTyping.v`, `PCUICReduction.v`) to prove:
  *If `Γ ⊢ t : A`, then `Γ ⊢ (transform t) : A'`.*
- This guarantees that your plugin cannot generate ill-typed terms that would crash the kernel.

#### Step 4: Unquoting / Execution
Once the transformed term is certified (or if you are in an unchecked `TemplateMonad` context), you **unquote** it. The system translates the `Template.Ast.term` back into the kernel's native representation and inserts it into the global environment as a new definition, or uses it to solve the current proof goal.

#### Step 5: Erasure (Optional, for Extraction)
If the goal is to extract the Rocq code to a functional language like OCaml, the `Erasure` pass takes the certified `PCUIC` term and compiles it down to `EAst.term`, stripping out `tUniv`, `tProd`, and replacing proofs with `tBox`, yielding an efficient, executable program.

---

### Summary Comparison

| Project | AST Strategy | Philosophy |
| :--- | :--- | :--- |
| **MetaRocq** | **Reification**: `PCUIC.term` (formal) + `Template.term` (practical) | Bring the kernel's AST *into* the logic of the prover to write certified manipulations (tactics, compilers) *inside* the prover. |
| **ConLeche** | **Custom Kernel**: `ConLeche.Expr` | Build a minimal, hardened, type-safe AST from scratch to make the *kernel's own verification* tractable. |
| **lean4lean** | **Dual**: `Lean.Expr` (kernel) + `VExpr` (metatheory) | Keep the kernel faithful to the official implementation, but prove theorems about a stripped-down, closed-term model. |

MetaRocq is essentially the "MetaCoq" project reborn for Rocq: it is a framework for **reflective programming**, where the language's syntax is available as a data type for certified meta-programming.

---

## Proved theorems and verification status

Analysis of the current clone at commit `23018834` (source inspection only; no build run). Full details, status table, and file:line references in [02-proved-theorems.md](02-proved-theorems.md). Headline findings:

1. **Subject reduction is proved unconditionally** (modulo `wf Σ`): `PCUICSR.subject_reduction` (`theories/PCUIC/PCUICSR.v:3135`), plus validity, inversion/generation/principality, and confluence via parallel reduction — the core metatheory is solid.
2. **Strong normalization is assumed, never proved in the core**: `NormalizationIn` (`theories/PCUIC/PCUICSN.v:44`) has no instance in the PCUIC/SafeChecker core; the Erasure plugins register an axiomatic `fake_normalization` instance. Therefore the normalization theorems, canonicity (`pcuic_canonicity`), and even **consistency (`pcuic_consistent`)** are conditional on this unproved assumption.
3. **The SafeChecker is verified sound and complete relative to PCUIC typing** (`isconv_sound`/`isconv_complete`, `reduce_stack_sound`, `hnf_sound`/`hnf_complete`, `check_wf_env_bool_spec`, `typecheck_program`) — but every correctness proof depends on the same `NormalizationIn` hypothesis, and the eta-conversion cases rest on the `with_eta_cheat` axiom (`PCUICSafeConversion.v:5891`), which makes eta-enabled flag configurations inconsistent.
4. **Template ↔ PCUIC translation correctness is proved** (`template_to_pcuic`, `pcuic_to_template`), but fixpoint cases use axiomatized guard preservation (`fix_guard_trans`/`cofix_guard_trans`); typed erasure additionally rests on `Axiom fake_normalization` and `Axiom fake_guard_correct` (`theories/Erasure/Typed/Erasure.v:1400,1408`).
5. **Erasure correctness (`erases_correct`, `theories/Erasure/ErasureCorrectness.v:105`) is proved** — erasure preserves call-by-value evaluation.
6. **No semantic model of PCUIC exists** in the repo (`Translations/standard_model.v` is WIP with unsafe termination); the step-indexed logical relation (`Erasure/StepIndex/LogicalRelation.v`) contains many `admit`s as a WIP side development.
