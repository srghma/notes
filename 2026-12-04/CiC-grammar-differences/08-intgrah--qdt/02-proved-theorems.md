# Proved theorems and verification status — qdt

## Scope and method

- **Repository**: `/home/srghma/projects/qdt` (Query-based Dependent Type Elaborator, Lean 4 `v4.37.0-rc1`).
- **Commit inspected**: `3d8546a` ("deprecations"), the current HEAD of the clone.
- **Method**: Source inspection only, via `git ls-files` (251 tracked files; `.git`, build artifacts, and dependency checkouts excluded — there is no `.lake/` directory, so dependencies such as mathlib/plausible were not analyzed). **No builds or kernel checks were run.**
- **Repo-owned Lean files**: `FSWatch/`, `Incremental/`, `Qdt/` (plus `Main.lean`, `Qdt.lean`). The `examples/`, `tree-sitter-qdt/`, `vscode-qdt/`, `zed-qdt/` directories are non-Lean or example material.
- **Status vocabulary**: PROVED = declaration with an actual proof and no `sorry`/`admit` in that declaration; ASSUMED = `sorry`, `axiom`, `Parameter`, `Conjecture`, `Hypothesis`, or explicit unverified assumption; INTENDED = mentioned only as a goal/comment/README claim; ABSENT = no relevant declaration found.
- The theorem lists below are **non-exhaustive** headline examples; counts are approximate unless explicitly stated.

## Headline answer

QDT **does contain repository-owned formal proofs**, but they are of two kinds only:

1. **Purely algebraic metatheory of the core syntax** (`Qdt/Theory/`, `Qdt/Tele.lean`): ~142 theorems about de Bruijn substitution/renaming, universe normal-form denotation and ≤, and alpha-equivalence. All sorries-free.
2. **Generic correctness specifications of the incremental query engines** (`Incremental/`): ~43 theorems proving that the pure-Lean Salsa/Shake implementations satisfy their specs (`fetch_spec`, `reExec_spec`, `verifyDeps_spec`, cache-miss invariants, reverse-dependency soundness/completeness). All sorries-free in the pure-Lean files.

What is **absent** is any metatheory *of the type theory itself*: no subject reduction, no normalization, no conversion correctness, no elaboration correctness, no consistency or model construction. The elaborator, NbE machine, and conversion checker (~1,949 lines across `Qdt/Semantics.lean`, `Qdt/Conversion.lean`, `Qdt/Nbe.lean`, `Qdt/Bidirectional.lean`, `Qdt/Elab.lean`) contain **zero theorems** — they are executable implementation only.

## Status table

| Area | Status | Evidence |
| :--- | :--- | :--- |
| De Bruijn substitution/renaming algebra (`Qdt/Theory/Substitution/`, `Qdt/Tele.lean`) | **PROVED** (81 theorems, 0 sorries) | e.g. `Tm.subst_id` `Qdt/Theory/Substitution/Basic.lean:97` |
| Universe NF denotation / ≤ / dominator lemmas (`Qdt/Theory/Universe*`) | **PROVED** (45 theorems, 0 sorries) | e.g. `Universe.le_trans'` `Qdt/Theory/Universe/LE.lean:222` |
| Alpha-equivalence is an equivalence (`Qdt/Theory/AlphaEq.lean`) | **PROVED** (2 theorems) | `Tm.AlphaEq.eqv`:66, `Ty.AlphaEq.eqv`:61 |
| Context weaken/subst lookup lemmas (`Qdt/Theory/Context.lean`) | **PROVED** (5 theorems) | `get_snoc_zero`:44 |
| Global environment lookup / axiom-freeness (`Qdt/Theory/Global.lean`) | **PROVED** (2 theorems) | `AxiomFree.findTy_safe`:170 |
| Generic incremental engine specs, pure Lean (`Incremental/Basic`, `FreeMonad`, `Salsa`, `Shake/Basic`, `Shake/StandardRdeps`) | **PROVED** (43 theorems, 0 sorries in these files) | `fetch_spec` `Incremental/Salsa.lean:619` |
| Hash injectivity assumption (`Incremental/IdealHash.lean:12`) | **ASSUMED — and inconsistent** | `axiom Hashable.ideal`; same file proves `False` from it (`Hashable.ideal_false`:18) |
| Concrete QDT query-engine dependency relation (`Qdt/Incremental/Query.lean:166-167`) | **ASSUMED** | `rel := sorry`, `wf := sorry` in the actual `BuildConfig` |
| C-FFI executable wrappers (`Incremental/SalsaC.lean:67`, `Incremental/Shake/C.lean:38`, `Incremental/Shake/Rdeps.lean:120,122`) | **ASSUMED** (sorries in executable code, not in theorem statements) | `set_option warn.sorry false` |
| Elaboration / conversion / NbE correctness | **ABSENT** | 0 theorems in `Qdt/Bidirectional.lean`, `Qdt/Elab.lean`, `Qdt/Conversion.lean`, `Qdt/Nbe.lean`, `Qdt/Semantics.lean` |
| Subject reduction / normalization / progress / canonicity / consistency of the QDT type theory | **ABSENT** | `Qdt/Theory/Declarative.lean` defines the judgments (6 inductive/def blocks) but contains 0 theorems |
| Semantic/set-theoretic model of the type theory | **ABSENT** | no model construction found |
| `sorry`/`axiom` keywords inside `Qdt/Test/*.lean` `#pass`/`#fail` blocks | INTENDED (test inputs) | these are QDT *source-language* strings fed to the elaborator via `#eval! Qdt.Test.check`, not Lean declarations |
| Many `sorry` occurrences in `Qdt/Incremental/Rules.lean`, `Qdt/Control.lean` | ASSUMED (executable code) | `sorry` passed as trace/witness arguments to `Task.fetch`; also QDT source-level `sorry` handling in `Qdt/Bidirectional.lean`/`Qdt/Elab.lean` (the elaborator's own hole construct) |

## Headline proved results (non-exhaustive)

### A. Core type-theory algebra (`Qdt/Theory/`, `Qdt/Tele.lean` — 142 theorems, 0 sorries)

- `Qdt.Tm.subst_id` / `Qdt.Ty.subst_id` — substitution by the identity substitution is the identity (`Qdt/Theory/Substitution/Basic.lean:97`, `:91`).
- `Qdt.Tm.ren_eq_subst_var` / `Qdt.Ty.ren_eq_subst_var` — renaming coincides with substitution by the corresponding variable substitution (`Qdt/Theory/Substitution/Basic.lean:62`, `:69`).
- `Qdt.Subst.comp_id`, `Qdt.Subst.id_comp`, `Qdt.Subst.up_id`, `Qdt.Subst.ext` — substitution algebra laws (`Qdt/Theory/Substitution/Basic.lean:113`, `:25`, `:19`).
- `Qdt.Ren.comp_assoc`, `Qdt.Ren.id_comp`, `Qdt.Tm.ren_id`, `Qdt.Ty.comp_ren` — renaming algebra (`Qdt/Theory/Substitution/Ren.lean:50`, `:44`, `:71`, `:90`).
- `Qdt.Universe.le_refl'`, `Qdt.Universe.le_trans'`, `Qdt.Universe.le_def` — the universe ≤ relation (defined semantically via denotations) is reflexive and transitive (`Qdt/Theory/Universe/LE.lean:220`, `:222`, `:214`).
- `Qdt.Universe.dominates_sound`, `Qdt.Universe.dominates_complete`, `Qdt.Universe.dominates_iff` — correctness of the dominator heuristic used in universe constraint solving (`Qdt/Theory/Universe/LE.lean:32`, `:47`, `:71`).
- `Qdt.Universe.NF.denote_addOffset`, `denoteList_bound`, `denoteMVars_bound`, `maxOffset_le_denoteList` — semantic denotation lemmas for universe normal forms (`Qdt/Theory/Universe/Denotation.lean:23` and following).
- `Qdt.Tm.AlphaEq.eqv`, `Qdt.Ty.AlphaEq.eqv` — alpha-equivalence on `Tm`/`Ty` is an equivalence relation (`Qdt/Theory/AlphaEq.lean:66`, `:61`).
- `Qdt.AxiomFree.findTy_safe` — in an axiom-free global environment, looking up a type yields a non-axiom entry (`Qdt/Theory/Global.lean:170`).

### B. Incremental query engine correctness (pure Lean — 43 theorems, 0 sorries in these files)

- `Incremental.fetch_spec` — the main spec: `fetch` preserves the invariant, extends the memo store, returns exactly `compute tasks hist q₀`, and leaves unrelated memos untouched (`Incremental/Salsa.lean:619`).
- `Incremental.reExec_spec`, `Incremental.verifyDeps_spec`, `Incremental.verifyDeps_footprint` — re-execution and dependency-verification specs (`Incremental/Salsa.lean:365`, `:422`, `:393`).
- `Incremental.transGen_irrefl`, `Incremental.rel_irrefl` — the dependency relation is irreflexive; its transitive closure is irreflexive (`Incremental/Salsa.lean:142`, `:125`).
- `Incremental.Shake.cacheMiss_invariant`, `cacheMiss_verify_ins`, `cacheMiss_verify_deps` — cache-miss verification invariants for the Shake engine (`Incremental/Shake/Basic.lean:274`, `:318`, `:382`).
- `Incremental.Shake.pushAll_complete`, `pushAll_append` — worklist completeness (`Incremental/Shake/Basic.lean:128`, `:122`).
- `Incremental.Shake.recordRdeps_preserves_sound`, `recordRdeps_preserves_complete`, `invalidate_preserves_sound`, `invalidate_preserves_downClosed`, `wellFormed_invalidate` — reverse-dependency tracking preserves soundness/completeness under invalidation (`Incremental/Shake/StandardRdeps.lean:597`, `:691`, `:730`, `:645`, `:775`).
- `Incremental.FM.evalTrace_inputs_bind`, `evalTrace_deps_bind`, `compute_cross`, `evalTree_cross` — freemonad trace/evaluation algebra (`Incremental/FreeMonad.lean:53`, `:102`, `:163`, `:121`).

## Assumptions and gaps

1. **Inconsistent axiom** `Incremental/IdealHash.lean:12`: `axiom Hashable.ideal {α : Type} [Hashable α] : IdealHashable α` claims every hashable type has an *injective* hash into `UInt64`. The same file derives `False` from it (`theorem Hashable.ideal_false : False`, line 18 — "famously, 0 is not 2^64"). This is a deliberately self-refuting axiom; any environment importing `Incremental.IdealHash` is logically inconsistent. The pure-Lean proofs in `Incremental/Salsa.lean` and `Incremental/Shake/Basic.lean` import this file, but source inspection found no reference to `IdealHashable` in their theorem statements or proofs. No `#print axioms` verification was run, so the claim that they do not logically depend on the axiom is not independently confirmed. However, the **executable** code paths use `Hashable.toEmbedding` (which requires the axiom's instance) in `Qdt/Cli/Runner.lean:24-32`, `Qdt/Cli/Runner/Trace.lean:44-45`, `Qdt/Test.lean:19`, and `Incremental/Test/*`.
2. **Concrete QDT query engine is sorried out**: `Qdt/Incremental/Query.lean:166-167` defines the real `BuildConfig` with `rel := sorry` and `wf := sorry` — the dependency relation on QDT's `Key` type and its well-foundedness proof are **not provided**. The generic engine theorems are proved for any `BuildConfig` satisfying `rel`/`wf`; the actual QDT instantiation assumes them.
3. **Sorries in executable C-FFI code** (not in theorem statements): `Incremental/SalsaC.lean:67`, `Incremental/Shake/C.lean:38`, `Incremental/Shake/Rdeps.lean:120,122` (all under `set_option warn.sorry false`). These are in the C-backed runtime wrappers, not in the pure-Lean proofs.
4. **~40 `sorry` witness arguments** in `Qdt/Incremental/Rules.lean` and `Qdt/Control.lean`: `Task.fetch ... sorry` passes a placeholder trace/dependency argument in the executable elaborator. Additionally, `Qdt/Bidirectional.lean`/`Qdt/Elab.lean`/`Qdt/Frontend/*` mention `sorry` only as the QDT *source-language* hole construct (parsed, elaborated to a fresh axiom at `Qdt/Bidirectional.lean:134-145`) — not Lean sorries.
5. **One `sorry` in a test**: `Qdt/Lsp/Test/Binders.lean:40`.

## Model / soundness / completeness assessment

- **Consistency of the repo's Lean environment**: compromised by the inconsistent axiom `Hashable.ideal` (proves `False` in `Incremental/IdealHash.lean`). The purely algebraic proofs in `Qdt/Theory/` do not import `IdealHash` and are unaffected; the incremental-engine proofs import it but do not mention the axiom in their statements or proof terms.
- **Soundness of the QDT type theory**: **not established**. There is no subject reduction, no type safety, no consistency proof. The declarative typing judgments are *defined* (`Qdt/Theory/Declarative.lean`: `Global.WF`, `Ctx.WF`, `Ty.WF`, `Tm.HasType`, `Tm.Eq`, `Ty.Eq`) but no metatheorem is proved about them.
- **Normalization**: **not proved**. NbE is implemented (`Qdt/Nbe.lean`, `Qdt/Semantics.lean`) but no normalization or strong-normalization theorem exists, and no correctness theorem links NbE evaluation to definitional equality on syntax.
- **Conversion checking**: **not proved correct**. `Qdt/Conversion.lean` (429 lines) has zero theorems; no soundness/completeness result for definitional-equality checking.
- **Elaboration**: **not proved correct**. `Qdt/Bidirectional.lean` (876 lines) and `Qdt/Elab.lean` (260 lines) have zero theorems; no theorem states that elaborated terms type-check in the declarative semantics.
- **Incremental query engine**: the *generic* engine (Salsa/Shake, pure Lean) has proved specifications (`fetch_spec` etc.), but the *concrete* QDT instantiation assumes its dependency relation and well-foundedness (`rel := sorry`, `wf := sorry`), and the C-backed runtimes contain sorries. So end-to-end "incremental queries return correct results" is **intended but not fully proved** for QDT itself.
- **Semantic/set-theoretic model**: **absent**. No model of the type theory is constructed; the only semantics is the NbE semantic domain, which is executable code without proved adequacy.
