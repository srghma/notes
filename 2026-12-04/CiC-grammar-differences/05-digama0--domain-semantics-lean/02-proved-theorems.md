# Proved theorems and verification status — `domain-semantics-lean`

## Scope and method

- **Repository:** `/home/srghma/projects/domain-semantics-lean`
- **HEAD:** `eb0da65` — "Observation model: tokens, ideals and inversion by probes (#3)" (inspected 2026-12-27)
- **Method:** inventory via `git ls-files` (26 tracked files; ≈5.7k lines of Lean in 20 library modules; `.git`, build artifacts and dependency checkouts excluded). All modules read. Source scan for `sorry` / `axiom` / `parameter` / `conjecture` / `hypothesis` commands: none found. Then **actual verification on a clean copy** (the original clone was not modified): pinned toolchain `leanprover/lean4:v4.29.0` installed via elan, `lake build` succeeded (50/50 jobs). The build executes the eleven `#guard_msgs` axiom pins in `DomainSemantics.lean`; additionally `#print axioms` was run on 20 further declarations.
- **Statuses:** PROVED = declaration with an actual proof and no `sorry`/admit (confirmed by build + axiom check); ASSUMED = `sorry`/axiom/`Parameter`/`Conjecture`/`Hypothesis`; INTENDED = mentioned only as a goal/comment/README claim; ABSENT = no relevant declaration at HEAD.

## Headline finding: the syntax-labeled `Shape` model is NOT at HEAD

The `Shape` model described in `01-index.md` §2 (level-graded `ShapeS`, function graphs as `List (Entry Shape)`, `TShape.HasType`, `TShape.Named`) was **replaced at `eb0da65`**. At HEAD there is no `Shape.lean`, `HasType.lean`, `Label.lean` or `Directed.lean` (those exist at the parent `6bc75c0`). The semantic domain is now the **observation model**: `Token` (`DomainSemantics/Token.lean:114`) with syntax-carrying `Label`s (e.g. `Label.forallE (A B : Term)`), acceptance keys compared by `Same` (definitional equality), the observation relation `Interp` (`DomainSemantics/Interp.lean:72`), and the semantic judgements `SoundEq` / `SoundTy` / `Sound` (`DomainSemantics/Judgement.lean:55, 60, 84`). The appendix of `design.md` maps the old shape model item-by-item to its replacement. The `Term` AST (`DomainSemantics/Term.lean:35`) is unchanged and still matches §1 of `01-index.md`.

## Status table

| Claim / focus area | Status at `eb0da65` | Location |
|---|---|---|
| Syntax-labeled `Shape` model (level-graded shapes, graphs, `TShape.Named`) | **ABSENT** — replaced by the Token/observation model in `eb0da65` | old `Shape.lean` @ `6bc75c0` |
| Syntax-labeled semantic domain (tokens with syntactic `Label`s; order `Token.LE` with refl/trans) | **PROVED** (definitions + order laws) | `Token.lean:114` |
| Semantic soundness of every defeq rule (β/η, ι, Y-unfold, transport, proof irrelevance) | **PROVED** | `DomainSemantics.IsDefEq.sound`, `Sound.lean:16` |
| Π-injectivity | **PROVED** | `forallE_inv'` `Consequences.lean:505`; `forallE_inv` `Inversion.lean:56` |
| Σ-injectivity | **PROVED** | `sigma_inv`, `Inversion.lean:64` |
| Id-injectivity + proof-relevant index equality | **PROVED** | `id_inv` `Inversion.lean:72`; `id_rel_inv` `Inversion.lean:80` |
| Sort injectivity | **PROVED** | `sort_inv'` `Consequences.lean:520`; `sort_inv` `Inversion.lean:86` |
| Fifteen no-confusion principles | **PROVED** | `Inversion.lean:99–158` |
| Successor injectivity (syntactic) | **PROVED** (axiom-free) | `IsDefEq.succ_inj`, `Regular.lean:105` |
| Type uniqueness | **PROVED** | `IsDefEq.uniq'` `Consequences.lean:972`; `HasType.uniq` `Consequences.lean:158` |
| Sort uniqueness | **PROVED** | `IsDefEq.uniq_sort`, `Consequences.lean:363` |
| Equivalence of instrumented `IsDefEq` and standard `IsDefEq₀` | **PROVED** | `IsDefEq.iff` `Consequences.lean:500` |
| Subject reduction (weak-head; as subject conversion + preservation) | **PROVED** | `WHRed.subject_red'` `Consequences.lean:692`; `subject_conv'` `:688` |
| Progress (closed well-typed ⇒ value or weak-head step) | **PROVED** | `progress'` `Consequences.lean:968` |
| Canonical forms | **PROVED** | `Value.forallE_r` `:725`, `sigma_r` `:776`, `nat_r` `:825`, `id_r` `:875` |
| Non-triviality of the equational theory | **PROVED** | `zero_ne_succ_zero` `Inversion.lean:169`; `not_UIP` `Consequences.lean:980` |
| Consistency of the type theory | **ABSENT** — explicitly disclaimed (`Y` inhabits every type; `Type : Type`) | README; `DomainSemantics.lean`; `design.md` |
| Normalization, completeness / adequacy | **ABSENT** — explicitly disclaimed (no logical relation, no adequacy theorem) | README; `design.md` |
| `sorry` / project-axiom gaps | **None found** | source scan + build-time guards |

## Headline proved results (fully qualified names, file:line, axioms)

All declarations below were verified by `#print axioms` to depend on exactly `[propext, Quot.sound]` — the development is choice-free — except the syntactic regularity lemmas marked "no axioms". The primed (`'`) theorems are stated for the standard judgment `IsDefEq₀` (`⊢₀`); the unprimed ones for the instrumented `IsDefEq` (`⊢`) that the proofs run on.

**Soundness and judgement equivalence**
- `DomainSemantics.IsDefEq.sound` — `Sound.lean:16` — every derivable `Γ ⊢ e ≡ e' : A` is semantically valid (`Sound`: agreement `SoundEq` + semantic typing `SoundTy`). Guarded in `DomainSemantics.lean`.
- `DomainSemantics.IsDefEq.iff` — `Consequences.lean:500` — the instrumented `IsDefEq` and the standard `IsDefEq₀` derive the same equalities on well-formed contexts (via `IsDefEq₀.iff'`, `Consequences.lean:379`, and `Ctx.WF.iff`, `:488`). Guarded.

**Injectivity and no confusion** (probe method: `Adm.bot`, `Inversion.lean:17`, and `IsDefEq.probe`, `:21`; soundness moves a head observation across the equation, read back via `Label.Equiv`)
- `DomainSemantics.forallE_inv'` — `Consequences.lean:505` (Π-injectivity, `IsDefEq₀` form). Guarded. Unprimed `DomainSemantics.forallE_inv` — `Inversion.lean:56`.
- `DomainSemantics.sort_inv'` — `Consequences.lean:520`. Guarded. Unprimed `DomainSemantics.sort_inv` — `Inversion.lean:86` (probes `Type` with a code accepting an acceptance, which `Prop` rejects; the universes have no head token).
- `DomainSemantics.sort_forallE_inv'` — `Consequences.lean:516`. Guarded; one of the fifteen no-confusion principles.
- `DomainSemantics.sigma_inv` — `Inversion.lean:64`; `DomainSemantics.id_inv` — `:72`; `DomainSemantics.id_rel_inv` — `:80`.
- The fifteen no-confusion principles — `Inversion.lean:99–158`: `sort_forallE_inv`, `sort_sigma_inv`, `sort_nat_inv`, `sort_unit_inv`, `sort_id_inv`, `forallE_nat_inv`, `forallE_unit_inv`, `sigma_nat_inv`, `sigma_unit_inv`, `nat_unit_inv`, `nat_id_inv`, `unit_id_inv`, `forallE_sigma_inv`, `forallE_id_inv`, `sigma_id_inv`.

**Type uniqueness**
- `DomainSemantics.IsDefEq.uniq'` — `Consequences.lean:972`. Guarded. `DomainSemantics.IsDefEq.uniq` — `:526`; scaffold `DomainSemantics.HasType.uniq` — `:158`; sort uniqueness `DomainSemantics.IsDefEq.uniq_sort` — `:363`. Guarded.

**Operational semantics** (`WHRed`, one-step weak-head reduction, `Consequences.lean:566`)
- `DomainSemantics.WHRed.subject_conv'` / `DomainSemantics.WHRed.subject_red'` — `Consequences.lean:688, 692`. Guarded. Unprimed `WHRed.subject_conv` `:584`, `WHRed.subject_red` `:684`.
- `DomainSemantics.progress'` — `Consequences.lean:968`. Guarded. Unprimed `progress` `:913`; canonical forms `Value.forallE_r` `:725`, `Value.sigma_r` `:776`, `Value.nat_r` `:825`, `Value.id_r` `:875`.

**Non-triviality witnesses**
- `DomainSemantics.zero_ne_succ_zero` — `Inversion.lean:169`. Guarded: `¬[] ⊢₀ .zero ≡ .succ .zero : .nat`.
- `DomainSemantics.not_UIP` — `Consequences.lean:980`. Guarded: definitional UIP for the proof-relevant identity type is false.

**Axiom-free (purely syntactic) regularity lemmas** — `DomainSemantics.IsDefEq.succ_inj` (`Regular.lean:105`), `IsDefEq.forallE_dom` (`:45`), `IsDefEq.sigma_dom` (`:119`): `#print axioms` reports no axioms at all.

## Assumptions and gaps

- **No `sorry`, no `admit`, no project axioms** anywhere in the tracked sources (grep scan), and the build-time `#guard_msgs` pins would fail the build if `sorryAx` or any project axiom leaked into the eleven headline dependencies. The build succeeded.
- **Consistency is not claimed** (explicit disclaimer in README, `DomainSemantics.lean`, `design.md`): `Y` inhabits every type at every sort and `Type : Type` is deliberate. The non-triviality claim concerns only the *equational* theory, witnessed by `zero_ne_succ_zero` and `not_UIP`.
- **No completeness/adequacy theorem and no normalization theorem**: the development deliberately has no logical relation and no adequacy theorem; progress is weak-head, one step.

## Model, soundness, completeness assessment

- **Model:** a Kripke-style *observation model*, not a set-theoretic model. Terms denote **ideals of tokens** (finite observations: heads, acceptances keyed by `(A, t)` up to definitional equality via `Same`, pair projections `left`/`right`, function rows) at stages `Δ`, under substitutions `σ` and token valuations `ρ` (`Interp.lean:72`). Typing is realizability: `Token.HasType` (`Token.lean`) says a token realizes `t : A` at an observation `T` of the type. There is no set-theoretic model, and consistency would fail anyway (`Type : Type` + `Y`).
- **Soundness:** proved for every rule of the instrumented judgment, including β/η (Π, Σ, Unit), ι (Nat), Y-unfold, transport computation, and proof irrelevance (`Sound.lean:16` + `Sound/*.lean`). Syntactic consequences are read off soundness directly by moving a probe observation across a definitional equality (`Inversion.lean`) — no logical relation, no adequacy theorem.
- **Subject reduction / progress:** proved for the one-step weak-head reduction `WHRed` (β, projections, `natCase`, `Y`, transport); subject reduction is proved as *subject conversion* (the step is a definitional equality at the same type) plus preservation.
- **Completeness / normalization / consistency:** not claimed (see above). The equational theory is non-trivial (`zero_ne_succ_zero`, `not_UIP`).
