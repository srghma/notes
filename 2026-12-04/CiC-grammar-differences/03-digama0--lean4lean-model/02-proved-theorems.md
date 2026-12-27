# Proved theorems and verification status — `lean4lean-model`

## Scope and method

- Repository analyzed: `/home/srghma/projects/lean4lean-model`
- Current HEAD: `27fb3b6`
- Method: source inspection of all tracked Lean files; no build was run.
- The package manifest pins `lean4lean` at `779c51fdea49c57c60f8039703605faae126b17f`. This is distinct from the separately updated `/home/srghma/projects/lean4lean` clone, whose own results are recorded in `../02-digama0--lean4lean/02-proved-theorems.md`.

## Bottom line

**This repository currently proves no theorem.** Its only theorem declaration, `Lean4LeanModel.consistency`, ends in `sorry` (`Lean4LeanModel/Consistency.lean:47-49`). The source comment explicitly says: “Nothing here is proved yet; the model construction is what fills `sorry` in” (`:14`).

Thus the consistency theorem is the only important theorem **stated**, not the only important theorem **proved**. No model-based soundness theorem or completeness theorem is proved either, and the repository does not yet contain the semantic model needed for those results.

## Declaration status

| Declaration or result | Status | Evidence and qualification |
| --- | --- | --- |
| `Lean4LeanModel.OmegaInaccessibles` | Definition, not a proved large-cardinal result | `Consistency.lean:40-41` defines it as the existence of a strictly increasing `ℕ`-indexed sequence of inaccessible cardinals. It is supplied as a hypothesis to the target theorem. |
| `Lean4LeanModel.VExpr.false` | Definition | `Consistency.lean:29` defines the stand-in for falsity as `∀ (α : Sort 0), α`, using the imported `VExpr` syntax. |
| `Lean4LeanModel.consistency` | **ASSUMED / unfinished (`sorry`)** | `Consistency.lean:47-49`. It states that no well-formed `VEnv` with `U` universe parameters types `VExpr.false` in the empty local context, assuming `OmegaInaccessibles` and `env.WF`. |
| Semantic model construction | **ABSENT** | The README says the consistency goal is “sorried pending the model construction” (`README.md:25`). No model files or model declarations are present. |
| Model-based soundness of typing | **ABSENT as a separate proved theorem** | The file calls the target the “soundness theorem of *The Type Theory of Lean*” (`Consistency.lean:8`), but there is no typing-to-model soundness declaration or proof. The sorried consistency statement is the only target. |
| Completeness | **ABSENT** | No completeness statement for typing, conversion, or a model was found. |
| Strong normalization / subject reduction | **ABSENT in this repository** | Any such results in the separate `lean4lean` dependency must not be attributed to `lean4lean-model`. |

## Scope of the proposed consistency result

The statement concerns the type theory formalized by `Lean4Lean.Theory`: `VExpr` is its term syntax, `VEnv` its declaration environment, `env.WF` the well-formedness condition, and `env.HasType` its typing judgment. It is therefore a consistency target for **that formalized type theory**, not automatically a consistency proof for every feature of the full Lean 4 kernel or for arbitrary Lean developments.

The use of `VExpr.false := .forallE (.sort .zero) (.bvar 0)` is also deliberate: it is an environment-independent Church-style stand-in for `False`, rather than a requirement that every environment contain Lean’s inductively defined `False` constant.

## Conclusion

There is currently no proved consistency, soundness, or completeness result in `lean4lean-model` itself. The immediate missing work is the model construction and a complete proof of `consistency`; soundness and completeness would need separate statements and proofs if they are to be claimed.
