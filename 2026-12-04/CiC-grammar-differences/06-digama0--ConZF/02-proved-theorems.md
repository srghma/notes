# Proved theorems and verification status — ConZF (digama0)

**Repository:** `/home/srghma/projects/ConZF`
**Inspected HEAD:** `4221547` ("wip: port to Rocq"; previous commit `ac9f593` cites the `arxiv-v1` tag)
**Analysis date:** 2026-12-27
**Ports covered:** Lean 4 (`ConZF/`, toolchain `leanprover/lean4:v4.34.0-rc2`, no dependencies, no Mathlib) and Rocq (`Rocq-ConZF/`, work in progress).

## Scope and method

- Inspected the current clone at HEAD `4221547` using `git ls-files`; the repo contains no `.git` content in the analysis set, no build artifacts (`.lake` absent), and no dependency checkouts (`lake-manifest.json` has no dependencies). The Lean development is 18 files (~2,333 lines); the Rocq port is 16 `.v` files (~2,991 lines).
- **Builds were NOT run.** `lake build` was not executed (the Lean toolchain download timed out in this environment) and no `rocq`/`coqc` binary is installed. All statuses below come from source inspection only. The Lean "no axioms" claim is additionally enforced at build time by `#guard_msgs in #print axioms ...` and CI (`.github/workflows/ci.yml`, `lean-action`), but I did not observe a build myself.
- Status vocabulary: **PROVED** = declaration with an actual proof and no `sorry`/`admit` in that declaration; **ASSUMED** = `sorry`, axiom, `Parameter`, `Conjecture`, `Hypothesis`, or an explicit unverified assumption (including Rocq `Admitted.`); **INTENDED** = mentioned only as a goal/comment/README claim; **ABSENT** = no relevant declaration found.
- The theorem lists below are headline results, **non-exhaustive** (representative counts by file are given for the Rocq port).

---

## 1. Lean port — `ConZF/` (complete; no `sorry`/`admit`/axiom anywhere)

Grep of all 18 Lean files: **zero** occurrences of `sorry`, `admit`, `axiom`, `constant`, `parameter`, `conjecture`, `hypothesis` as declarations. Excluded middle appears only as an explicit theorem parameter `(em : ∀ p : Prop, p ∨ ¬p)`.

### Status table (headline declarations)

| Declaration | Status | Location |
| :--- | :--- | :--- |
| `PSet.con_ZF (em : ∀ p, p ∨ ¬p) : Con ZF` | **PROVED** (from the explicit EM parameter) | `ConZF/FirstOrder.lean:257` |
| `PSet.con_ZF' : Con ZF` (single model `HG`, no case split) | **PROVED** | `ConZF/Uniform.lean:126` |
| `PSet.con_ZF_of_not_not_em (h : ¬¬∀ p, p ∨ ¬p) : Con ZF` | **PROVED** | `ConZF/Stable.lean:13` |
| `PSet.con_ZF_of_dns (dns : DNS.{1}) : Con ZF` | **PROVED** | `ConZF/Stable.lean:26` |
| `PSet.soundness` (Hilbert calculus sound for class models) | **PROVED** | `ConZF/Proof.lean:44` |
| `PSet.Con.of_model` (nonempty class model ⇒ consistency) | **PROVED** | `ConZF/Proof.lean:67` |
| `PSet.Con` / `PSet.Prf` (consistency = non-derivability of `⊥`) | PROVED (definitions) | `ConZF/Proof.lean:33`, `:18` |
| `PSet.ZFModel.valid` (every ZF axiom valid in a `ZFModel`) | **PROVED** | `ConZF/ZF.lean:109` |
| `PSet.ZFModel.con : Con ZF` | **PROVED** | `ConZF/ZF.lean:170` |
| `PSet.exists_minimal` (∈-minimal element; foundation) | **PROVED** | `ConZF/ZF.lean:96` |
| `PSet.dichotomy` (Replacement for all relations, or a non-reachable ordinal ρ) | **PROVED** | `ConZF/Worldly.lean:262` |
| `PSet.Vl_model` / `PSet.V_model` (the two horns) | **PROVED** | `ConZF/FirstOrder.lean:150`, `:242` |
| `PSet.hg_model : ZFModel HG` | **PROVED** | `ConZF/Uniform.lean:49` |
| `PSet.materialize`, `PSet.replacement`, `PSet.worldly_rule` | **PROVED** | `ConZF/Mat.lean:132`, `ConZF/Repl.lean:103`, `ConZF/Rule.lean:89`, `ConZF/Worldly.lean:248` |
| `PSet.mem_induction`, `PSet.ext` (∈-induction, extensionality of bisimulation) | **PROVED** | `ConZF/PSet.lean:62`, `:56` |
| Excluded middle (`em`) | **ASSUMED** — explicit parameter of each theorem, never derived | e.g. `FirstOrder.lean:257` |
| `Classical.choice`, `propext`, `Quot.sound` | **ABSENT** — enforced by `#guard_msgs in #print axioms` at `FirstOrder.lean:263`, `Uniform.lean:131`, `Stable.lean:56` | — |
| Hilbert-system **completeness** | **ABSENT** (not needed: only soundness is used) | — |
| `sorry`/`admit` gaps | **ABSENT** (none found) | — |

### Headline result

```lean
theorem PSet.con_ZF (em : ∀ p : Prop, p ∨ ¬p) : Con ZF
-- '#guard_msgs in #print axioms con_ZF' expects: does not depend on any axioms
```
`Con ZF` = `¬ Prf ZF fls`: ZF cannot derive falsity in the Mendelson-style Hilbert calculus (`Prf`, `Proof.lean:18`). The proof is model-theoretic: `dichotomy` gives either (a) Replacement holds for *every* functional relation on `PSet`, so the full sets-as-trees universe is a model (`V_model`), or (b) an ordinal `ρ` that is not `0`, not a successor, not `ω`, and not reachable by the definability rule, so `V_ρ ⊨ ZF` (`Vl_model`). Both flow into `Con.of_model` via `soundness`.

### Axioms / excluded middle

- The **only** logical ingredient beyond Lean's type theory is excluded middle, passed as an explicit hypothesis — it is not an axiom, so `#print axioms con_ZF` reports no axioms (guarded at build time).
- `Stable.lean` strengthens this: `Con ZF` follows from **¬¬EM** and from the **double-negation shift** `DNS`, still with no axioms (`con_ZF_of_dns` guarded at `Stable.lean:56`). Whether `Con ZF` is provable with *no* hypothesis at all is stated as open in `Stable.lean`/`doc/main.tex`.
- `Negative.lean` probes the Gödel–Gentzen negative translation (`NEquiv`, `NMem`, stability, `∈ⁿ`-induction for stable predicates) and records why it fails for accessibility — the obstruction to eliminating EM.

### Model / soundness / completeness assessment (Lean)

- **Semantic model:** yes — `PSet` (Aczel sets-as-trees, `PSet.lean:8`) in `Type 1` (two predicative universes) is a genuine set-theoretic model with bisimulation `≈`, membership `∈`, extensionality and ∈-induction. The ZF model is the full universe or a level `V_ρ`/`HG`.
- **Consistency:** PROVED (relative to the EM parameter).
- **Soundness of the Hilbert proof system:** PROVED for class models (`soundness`, `Proof.lean:44`).
- **Completeness:** ABSENT (not required for the consistency result; no declaration found).
- **Subject reduction / normalization:** N/A — this is not a type-theory kernel or reduction semantics; there is no reduction relation to preserve or normalize.

---

## 2. Rocq port — `Rocq-ConZF/` (work in progress; not a verified consistency proof)

HEAD commit `4221547` is literally "wip: port to Rocq". The port is **not complete**:

- **72 `Admitted.`** across 11 files (each `Admitted` makes the lemma an axiom):

| File | Admitted | Examples |
| :--- | :--- | :--- |
| `FirstOrder.v` | 16 | `tup_inj`, `Vl_congr`, `ISat_resp`, `Vl_trans`, `limit_succ_mem`, `omega_mem`, `exists_upper`, `rank_enc_mem`, `mem_Vl_of_bound`, `exists_bound_tup`, … |
| `VLevel.v` | 15 | `mem_powerset`, `mem_Vl`, `mem_omega`, `isOrd_omega`, `rank_pair_mem`, `mem_D`, … |
| `Ord.v` | 12 | `IsOrd_trichotomy`, `isOrd_rank`, `rank_congr`, `rank_mem`, `not_mem_self`, … |
| `Worldly.v` | 11 | `worldly_rule`, `rule_sup`, `rule_mem`, `Gν_spec`, `Cls_mem`, `succN_congr`, … |
| `Pair.v` | 6 | `mem_upair`, `pair_inj`, `pair_congr`, … |
| `Mat.v` | 3 | `mem_step_iff`, `isG_stepG`, `materialize` |
| `ZF.v` | 3 | `exists_minimal`, `valid`, `con` |
| `HoZF.v` | 2 | `exists_minimal`, `valid` |
| `NatInstance.v` | 2 | `mem_asymm`, `succ_inj` |
| `Repl.v` | 1 | instance `glue_coherent` |
| `Uniform.v` | 1 | inside the `hg_model` proof (`below` assertion) |
| `PSet.v`, `Fml.v`, `FmlSet.v`, `Rule.v` | 0 | no `Admitted` declarations found |
| `ZFRead.v` | 0 literal `Admitted.` strings | **Not a valid/verified Rocq development**: it contains Lean syntax, unresolved imports, and is excluded from `_CoqProject`; zero `Admitted` does not mean proved |

- **`Parameter Con : (Fml -> Prop) -> Prop.`** (`ZF.v:3`): the consistency predicate is an **uninterpreted constant**. There is **no `Prf` inductive, no `Proof.v`, and no soundness theorem** in the Rocq port (`(*import ConZF.Proof*)` is commented out in `HoZF.v`). The Hilbert proof system is **ABSENT** in Rocq.
- **`con_ZF`** (`FirstOrder.v:346`) and **`con_ZF'`** (`Uniform.v:177`) end in `Qed.`, but their proofs rest on the admitted lemmas above, on the admitted `ZF.v:con`, and on `Parameter Con`. They are therefore **ASSUMED in effect**, not proved. The comments `(*- info: 'PSet.con_ZF' does not depend on any axiums *)` / `Print Assumptions con_ZF` are copied from the Lean files and **cannot hold** in Rocq given `Parameter Con` + `Admitted`.
- `dichotomy` (`Worldly.v:314`) likewise ends in `Qed.` over 11 admitted lemmas — ASSUMED in effect.
- **Porting discrepancies to flag:** (a) `ZF.v:2` defines `Valid M f := forall e, Sat M f e`, quantifying over *all* environments, whereas Lean's `Valid` restricts to environments with values in `M` (the commented-out proof still refers to a missing `he`); (b) `_CoqProject` actively builds only `PSet Mat Repl Rule Pair Ord VLevel Worldly NatInstance Fml ZF FirstOrder` — `Uniform.v`, `HoZF.v`, `FmlSet.v` are excluded/commented; (c) `HoZF.v` is an alternative higher-order formulation of the ZF axioms (axioms as `Prop`s over `PSet`), also incomplete.
- Section `Variable`s in `Mat.v`/`Repl.v`/`Worldly.v` are properly scoped inside `Section … End`, so the only true global assumption is `Parameter Con`.

### Rocq assessment

- **Consistency of ZF:** NOT established — `con_ZF`/`con_ZF'` are proof skeletons over 72 admitted lemmas plus an uninterpreted `Con`.
- **Soundness of a Hilbert system:** ABSENT (no proof system ported).
- **Completeness:** ABSENT.
- **Semantic model:** the `PSet` sets-as-trees development itself is fully proved (`PSet.v`, 0 `Admitted`), so the semantic domain is in place; the model-of-ZF layer is not.

---

## 3. Bottom line

- **Lean port: PROVED.** `PSet.con_ZF` (and `con_ZF'`, `con_ZF_of_not_not_em`, `con_ZF_of_dns`) are fully proved with **no `sorry`, no axioms**; excluded middle is an explicit hypothesis, and `Classical.choice`/`propext`/`Quot.sound` are absent (build-time `#guard_msgs` + CI enforce this; I verified by source inspection, not by running a build).
- **Rocq port: ASSUMED / WIP.** 72 `Admitted`, `Parameter Con`, no proof system or soundness; its `con_ZF` is not a verified result.
- **Gaps:** Hilbert-system **completeness** is absent in both ports (not needed); eliminating EM entirely is open (see `Stable.lean`, `Negative.lean`, `doc/main.tex`).
