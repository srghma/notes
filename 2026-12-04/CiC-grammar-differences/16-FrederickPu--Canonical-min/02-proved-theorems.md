# Canonical-min: Proved Theorems and Verification Status

## Scope and method

Analysis of the clone at `/home/srghma/projects/Canonical-min`, inspected at its current HEAD.

- **Commit:** `f893c75` ("comments"; short hash of `git rev-parse --short HEAD`)
- **Method:** source inspection only, via `git ls-files` (excludes `.git`; no build artifacts or fetched dependencies are present — `.lake/` does not exist, so the `Canonical` dependency (github.com/chasenorman/CanonicalLean @ `20b3bca`) is not checked out). **No build or kernel check was run**; nothing below is claimed as compiler-verified.
- **Repo-owned code analyzed (all git-tracked `.lean` files):**
  - `CanonicalMin/Data.lean` (177 lines) — `MVar`, `TypeMVar`, `Assignment`, `Block`, `Term`, `Terms`, `Typ`, `Types`, `WHNF` representations
  - `CanonicalMin/Monad.lean` (136 lines) — `ConstraintM`, `Constraint`, `JudgmentM`, custom `ContT`, `SearchM`, `MVar.assignment`
  - `CanonicalMin/Checker.lean` (130 lines) — `Term.apply`, `Term.eq`, `WHNF.eq`, `check`
  - `CanonicalMin/Search.lean` (176 lines) — `CanonicalState`, `MVar.domain`, `next`, `dfs`, `iddfs`
  - `CanonicalMin.lean` (140 lines) — tactic `canonical_min` (`unsafe` elab, line 119), `inhabit`, syntax conversions
  - `Test.lean` (3 lines) — one tactic example
  - `DTTBench-lean/*.lean` (383 lines, 31 `def`s) — benchmark propositions discharged by `by canonical_min`; **not declared as a lake library** in `lakefile.toml` (only `CanonicalMin` lib + `Test` test driver), so outside the default `lake build`

## Headline finding

**The repository contains no formal correctness proofs of the solver.** There are **zero `theorem`/`lemma` declarations** in the entire repository and no declaration-level `sorry`/`axiom`/`admit`. However, the tactic's debug branch explicitly calls `Elab.admitGoal goal` (`CanonicalMin.lean:132`), so a debug invocation can admit the goal; this is an additional reason not to treat tactic-run benchmarks as verified solver outputs. The README's claim of a "sound and complete solver for type inhabitation and unification" (README.md:3) is an **unsupported INTENDED claim**: no soundness or completeness statement is formalized anywhere, and 13 solver definitions are explicitly `partial def` (for which Lean provides no termination proof and the kernel treats the definition as opaque). `iddfs` is a plain `def` at `CanonicalMin/Search.lean:162`, not one of those 13 `partial def`s. The only proof-shaped objects are tactic-run examples (`Test.lean:3`) and 31 benchmark `def`s in `DTTBench-lean/` whose bodies are `by canonical_min` — i.e., solver *outputs*, not theorems *about* the solver.

## Status table

| Item | Status | Location |
| :--- | :--- | :--- |
| Formal correctness proofs of the solver (soundness, completeness, termination, subject reduction, normalization) | **ABSENT** — no such declarations exist | — |
| `theorem`/`lemma` declarations in repo | **ABSENT** (0 found) | — |
| `sorry`/`axiom`/`Parameter` declarations | None present (no proofs at all) | — |
| README claim: "sound and complete solver … written in 185 lines of Lean" | **INTENDED** (README claim, no supporting formalization; actual size at HEAD is 759 lines in `CanonicalMin/` + `CanonicalMin.lean`, not 185) | README.md:3 |
| Informal completeness condition on the `next` heuristic | **INTENDED** (comment only, not formalized) | `CanonicalMin/Search.lean:92-94` |
| Explicit unverified assumptions: equal arity of compared terms/types; array-index bounds safety (`!`) | **ASSUMED** (explicit unverified assumptions, documented only in comments) | `CanonicalMin/Checker.lean:65-66`, `:85`, `:121` |
| No termination proof for recursion (`partial def`) | **ASSUMED** (explicitly acknowledged in comments) | `CanonicalMin/Checker.lean:65`; 13 `partial def`s repo-wide |
| No structural telescoping enforcement for type inputs | **ASSUMED** (documented in comments) | `CanonicalMin/Data.lean:172-174` |
| `example : A → A := by canonical_min` | **INTENDED** — tactic-run example (test driver); not verified (build not run) | `Test.lean:3` |
| `DTTBench-lean/` 31 benchmark `def`s (e.g. `Eq_symm`, `peirce`, `Cantor`, `Nat_le_trans`, `Relation_TransGen_trans`) with `by canonical_min` bodies | **INTENDED** — solver outputs/examples. Not part of the lake build; not verified. *Nuance:* with debug mode disabled and a well-typed term produced, compiling such a file would kernel-check each `def`'s stated proposition; that is a kernel check on the final term, not a formalized correctness proof of the solver algorithm. The debug branch instead calls `Elab.admitGoal` | `DTTBench-lean/Eq.lean:3-55`, `Logic.lean:3-49`, `Set.lean:3-22`, `Relation.lean:3-198`, `Leq.lean:3-59` |
| Solver implementation itself (`Term.apply`, `Term.eq`, `WHNF.eq`, `check`, `MVar.domain`, `next`, `dfs`, `iddfs`, `inhabit`, tactic `canonical_min`) | Implementation only — 13 explicitly `partial def`s plus an `unsafe` tactic; `iddfs` is a plain `def` | `CanonicalMin/*.lean`, `CanonicalMin.lean` |

## Headline proved results

**None.** There are no repository-owned formal theorem declarations with proofs. Specifically absent:

- No statement or proof of **soundness** of `check`/`Term.eq`/`WHNF.eq` with respect to any formal typing judgment.
- No statement or proof of **completeness** of `dfs`/`iddfs` inhabitation search.
- No **termination** proof for the 13 explicitly `partial def` solver definitions (`iddfs` is a separate plain `def`).
- No **normalization** result for the β-reduction performed by `Term.apply` (`CanonicalMin/Checker.lean:17`).
- No **subject reduction** development.
- No formal definition of the object-language DTT semantics (the mutable `MVar`/ES-bank representation in `Data.lean` is given no formal typing semantics), so solver correctness is not even statable within the repo.

## Assumptions and gaps (explicit, from source comments)

1. **Termination:** "The function is labeled `partial` in Lean since we do not provide proof of termination." (`CanonicalMin/Checker.lean:65-66`)
2. **Arity assumptions:** "We assume that `t1` and `t2` have the same arity" (`Checker.lean:66`); "We assume that `t` and `ty` have the same arity" (`Checker.lean:121`); similar assumption for `WHNF.eq` argument counts (`Checker.lean:83-84`).
3. **Bounds safety:** "The exclamation point (`!`) is necessary in Lean since we do not provide proof that the array index is in bounds." (`Checker.lean:85`)
4. **Completeness condition (informal):** "The only constraint to ensure completeness is that `next` only returns `none` when all metavariables are assigned." (`CanonicalMin/Search.lean:92-94`) — stated as a comment, never formalized or proved.
5. **Telescoping:** "We do not structurally enforce telescoping" for type inputs (`CanonicalMin/Data.lean:172-174`).
6. **README size claim:** "written in 185 lines of Lean" (README.md:3) does not match HEAD (759 lines across `CanonicalMin/` and `CanonicalMin.lean`).

## Model / soundness / completeness assessment

- **Consistency:** Not assessable — the repo contains no formal metatheory development (no inductive object-language syntax with typing judgments as Lean propositions). The only possible trusted component is Lean's own kernel, which would check a final proof term produced by `canonical_min` with debug mode disabled — but no build was run to confirm even that, and the debug branch explicitly admits the goal.
- **Soundness:** **ABSENT.** No proof. The tactic is declared `unsafe` (`CanonicalMin.lean:119`) and the search operates on `partial def`s; soundness of individual outputs is at best enforced externally by the kernel on the final term, never formalized.
- **Completeness:** **ABSENT.** No proof; only the informal comment condition at `Search.lean:92-94`.
- **Subject reduction / normalization:** **ABSENT.** β-reduction in `Term.apply` is an unverified `partial def`; normalization is not addressed.
- **Semantic/set-theoretic model:** **ABSENT.** No model of the solver's term representation or of the DTT fragment exists in the repo.
- **Important gap:** the claimed "sound and complete" property (README.md:3) has no formal support anywhere in the repository; the `DTTBench-lean/` benchmarks are demonstrations of the tactic on example problems, not correctness proofs of the solver.
