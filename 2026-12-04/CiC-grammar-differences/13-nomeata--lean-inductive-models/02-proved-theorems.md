# Proved Theorems and Verification Status: lean-inductive-models

## Scope and Method

- **Repository:** `/home/srghma/projects/lean-inductive-models`
- **Commit:** `86caadd` ("Run the W core at the tree-arm owner's own sort")
- **Analysis date:** 2026-12-27
- **Method:** Source inspection via `git ls-files`, `grep`, and reading key modules. Builds were **not run**.
- **File count:** 775 tracked files; ~704 `def` declarations vs only **5** `theorem`/`lemma` declarations in `src/`.

## Executive Summary

`lean-inductive-models` is a **translation validation tool**, not a proof development. It generates Lean code (models of inductive types) and relies on two external oracles to validate correctness:

1. **A structural checker** (`src/InductiveModels/Check/`) — a pure syntactic comparison of generated declarations against expected interface reconstructed from export records.
2. **Lean's kernel** (`src/InductiveModels/KernelCheck.lean`) — type-checks that generated definitions and theorem proofs are well-typed.

**There are no proved theorems about the generator itself.** The repository contains:
- **Generated model theorems** (the output contract): iota rules, projection rules, eta, unitlike — these are theorems *about the generated model*, emitted as ordinary Lean declarations.
- **Zero translation-correctness/refinement theorems** — no declaration states "the generator produces a correct translation" or "the model refines the source."
- **Zero `sorry`** in `src/` (only in unrelated test fixtures for `con-leche`).
- **Standard axioms used in generated output:** `Classical.choice`, `propext`, `Quot.sound` (for deriving `funext`).

## Status Table

| Category | Status | Evidence |
|----------|--------|----------|
| Generated model theorems (iota, proj, eta, unitlike) | **GENERATED / NOT INDEPENDENTLY BUILT** | Emitted as `theorem` declarations; `--type-check-generated` is the tool's default kernel-checking mechanism, but no generated island was built in this audit |
| Structural checker correctness | **ASSUMED** | Checker is ordinary unverified Lean code; no proof of its correctness |
| Generator correctness (translation validity) | **ASSUMED** | No theorem states generator correctness; relies on checker + kernel |
| Translation-correctness/refinement theorems | **ABSENT** | No such declarations found in `src/` |
| `sorry` in source | **ABSENT** | `grep -rn "sorry" src/` returns nothing |
| Axioms in generated output | **ASSUMED** | `Classical.choice`, `propext`, `Quot.sound` — standard Lean axioms, explicitly spliced |
| Checker independence from generator | **SCRIPT PRESENT / NOT RUN** | `test/scripts/check-checker-imports.sh` is intended to enforce import-graph separation; it was not executed in this audit |
| No known gaps (`.incomplete` declines) | **SCRIPT PRESENT / NOT RUN** | `test/scripts/check-no-known-gap.sh` is intended to scan decline sites; it was not executed in this audit |

## Headline Findings

### 1. Generated Model Theorems (the output contract)

The tool emits theorems of these forms for each modeled inductive `T`:

| Slot | Statement |
|------|-----------|
| `R._model.iota_j` | Recursor reduction rule `j` holds as a propositional equality |
| `T._model.proj_j` | Projection definition (safe definition, not theorem) |
| `T._model.proj_j.iota` | Projection reduction: `proj_j (C x⃗) = x_j` |
| `T._model.unitlike` | `∀ x y, x = y` (for unit-like types) |
| `T._model.eta` | Structure eta: `x = C (proj_0 x) … (proj_n x)` |
| `R._model.ruleK` | K-reduction rule (when `k = true`) |

These are **generated** as ordinary Lean `theorem` declarations. The Lean kernel checks that their proofs are well-typed (default: `--type-check-generated` is on). They are **not** proved about the generator — they are proved about the *generated model*.

**Status: GENERATED / NOT INDEPENDENTLY BUILT.** The tool emits these as ordinary Lean `theorem` declarations and normally kernel-checks each generated island, but this audit did not generate or compile an island.

### 2. No Translation-Correctness/Refinement Theorems

A exhaustive search of `src/` found **no theorem or lemma** stating:
- "The generator produces a model that refines the source inductive"
- "The translation preserves the semantics of the original declaration"
- "The structural checker correctly validates the correspondence"

The source contains **704 definitions** and only **5 theorem/lemma declarations** (mostly in comments or test prototypes). The correctness argument is entirely operational, not declarative.

**Status: ABSENT.**

### 3. The Two-Oracle Validation Strategy

The README explicitly describes the validation model:

> "The generator is not accepted on its own authority: on the default run, the structural checker reconstructs each generated family's expected interface from the exact inductive export record and compares its names, universe arities and declaration types literally. Lean's kernel then checks that the generated definitions and theorem proofs inhabit those types. Thus the source/model correspondence is validated for each output, rather than merely sampled by the test corpus. **The checker and the constructions themselves are still ordinary, unverified Lean code; a future verified checker could reduce that remaining trust.**"

The two oracles:

| Oracle | What it checks | Trust level |
|--------|---------------|-------------|
| **Structural checker** (`Check/`) | Syntactic equality of generated declaration types vs. expected interface (reconstructed from export records) | Unverified Lean code, but **independent** of generator (enforced by import-graph script) |
| **Lean kernel** (`KernelCheck.lean`) | Well-typedness of generated definitions and theorem proofs | Trusted (Lean's kernel) |

**Key property:** The structural checker is a **pure function of the export text** — it never asks Lean for definitional equality, never uses proof irrelevance, never compares declaration values. It does syntactic `==` (modulo binder names) on declaration types.

**Status: ASSUMED** — the checker is trusted but not proven correct.

### 4. Checker Independence (Mechanically Enforced)

`test/scripts/check-checker-imports.sh` enforces that the structural checker (`Check/`) does **not** import any generator module (`Gen`, `Nested`, `Simple`, `Mutual`, `Driver`, `Model`). This is a **mechanical proof** of independence, not a theorem in Lean.

Similarly, `test/scripts/check-no-known-gap.sh` scans all decline sites to ensure none uses `.incomplete` (a "gap" scope), only `.outOfScope` (intentional boundary).

**Status: SCRIPT PRESENT / NOT RUN.** The shell scripts describe mechanical checks, but they were not executed in this audit and are not kernel-checked proofs.

### 5. Axioms in Generated Output

Generated models may depend on these standard Lean axioms:

| Axiom | Used by | Notes |
|-------|---------|-------|
| `Classical.choice` | Graph arm (entry 5) | For extracting values from existence proofs |
| `propext` | Various routes | Standard propositional extensionality |
| `Quot.sound` | Deriving `funext` | `funext` is derived as a theorem from `Quot.sound`, not asserted as an axiom |

These are spliced into the output under Lean's own names. The README states: "generated developments may use the standard axioms `Classical.choice` and `propext` when required."

**Status: ASSUMED** (standard Lean axioms, accepted as part of the trusted basis).

### 6. No `sorry` in Source

`grep -rn "sorry" src/` returns **zero results**. The only `sorry` occurrences in the repository are in `test/fixtures/con-leche/e2e/src/sorry_use.lean`, which is an unrelated test fixture for a different project (`con-leche`).

**Status: ABSENT** (no `sorry` in the tool's own source).

## Model/Soundness/Completeness Assessment

### Consistency
- The tool generates ordinary Lean definitions and theorems that the kernel type-checks.
- The structural checker ensures the generated interface matches the expected shape.
- **No independent consistency proof was run.** When the tool is run, its kernel gate rejects ill-typed generated output; this audit did not execute that gate.

### Soundness
- **Generated model theorems** are conditionally sound when their emitted proofs are actually kernel-checked; no generated island was built in this audit.
- **The generator itself** is not proven sound. Its correctness rests on:
  1. The structural checker (unverified but independent code)
  2. Lean's kernel (trusted)
- The README acknowledges this: "a future verified checker could reduce that remaining trust."

### Completeness
- The tool **declines** unsupported shapes (exit code 2) rather than producing incorrect models.
- `test/scripts/check-no-known-gap.sh` ensures no decline is mislabeled as "incomplete" (a gap) vs "out of scope" (intentional).
- Known limitations are documented in the README (universe level `imax` issues, projection limitations for `Prop`-valued structures, etc.).

### Subject Reduction / Normalization
- The generated models use **propositional equality** for reduction rules (`iota_j`), not definitional equality.
- The README states: "the generated model is not a drop-in source of Lean's definitional reduction."
- This is a deliberate weakening appropriate for an "extensional consumer."

### Semantic/Set-Theoretic Model
- The tool works within Lean's type theory; it does not construct a separate set-theoretic model.
- The "basis" (Eq, Nat, PUnit, PSigma', Quot) serves as the trusted primitive set.
- Church encodings and other representations are themselves Lean types, checked by the kernel.

## Does Lean Kernel Checking Substitute for a Verified Generator?

**Partially, but not fully.**

**What kernel checking provides:**
- When the tool's kernel-checking path is run, generated declarations are well-typed and generated theorem proofs are accepted. This audit did not run that path.

**What kernel checking does NOT provide:**
- A proof that the generator produces the *right* translation.
- A proof that the structural checker correctly validates the correspondence.
- A proof that the generator doesn't have bugs that produce well-typed but semantically wrong models.

The README is explicit about the remaining trust:
> "The checker and the constructions themselves are still ordinary, unverified Lean code; a future verified checker could reduce that remaining trust."

**Verdict:** When run, Lean kernel checking of generated output is a **necessary but not sufficient** substitute for a verified generator. It ensures generated code is well-typed and that emitted theorems are true, but the **correctness of the translation itself** (that the model faithfully represents the source inductive) relies on the structural checker, which is unverified Lean code.

## File References

| File | Lines | Content |
|------|-------|---------|
| `src/InductiveModels/Check.lean` | 1-92 | Facade for structural checker; describes independence property |
| `src/InductiveModels/Check/Correspondence.lean` | 1-146 | Current-group constant substitution; syntactic type comparison |
| `src/InductiveModels/Check/Rules.lean` | 1-460 | Per-slot structural checks (iota, proj, unitlike, eta) |
| `src/InductiveModels/Check/Statements.lean` | 1-73 | Generation-time statement oracle |
| `src/InductiveModels/KernelCheck.lean` | 1-314 | Kernel replay of input and generated declarations |
| `src/InductiveModels/Gen/Monad.lean` | 1-378 | Generator monad; decline vocabulary (`ShapeScope`) |
| `src/InductiveModels/Gen/WCore.lean` | 1-355 | W-core fragment splicing (~19.5 KB, 208 records) |
| `src/InductiveModels/Driver.lean` | 1-114 | Filter driver; three constructions composed |
| `test/scripts/check-checker-imports.sh` | — | Enforces checker/generator import separation |
| `test/scripts/check-no-known-gap.sh` | — | Ensures no `.incomplete` decline sites |
| `test/Test.lean` | — | Test oracle describing four validation axes |
| `README.md` | — | Output contract, checker contract, trust model |

## Conclusion

`lean-inductive-models` is an **engineering tool with operational correctness guarantees**, not a **formally verified proof development**. It:

- ⚠️ Generates model theorems that the Lean kernel is configured to verify; no generated island was built here
- ⚠️ Includes checker/generator independence and decline-site scripts; they were not executed here
- ✅ Contains no `sorry` in source (ABSENT)
- ❌ Contains no theorems about generator correctness (ABSENT)
- ❌ Contains no translation-correctness/refinement theorems (ABSENT)
- ⚠️ Relies on an unverified structural checker for correspondence validation (ASSUMED)
- ⚠️ Uses standard Lean axioms in generated output (ASSUMED)

The kernel checking of generated output ensures well-typedness and truth of emitted theorems, but **does not substitute for a verified generator** — the translation correctness rests on the structural checker, which is itself unverified.
