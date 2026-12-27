# rzk-lean-core — repository index

## Scope and revision

- Analyzed `/home/srghma/projects/rzk-lean-core` at current HEAD **`b017fae`** (full hash and audit method are in [02-proved-theorems.md](02-proved-theorems.md)).
- The inventory uses `git ls-files`: **550 tracked Lean files**. Build artifacts, `.git`, and external dependencies are excluded. The root package has no external Lake packages; `Bridge` is a separate downstream package.
- The original clone was not built or modified. Builds and checks were run in an isolated `git archive HEAD` copy.

## Purpose and architecture

`rzk-lean-core` is an independent Lean verifier for a **universe-stratified revision of Rzk**. It is not a formalization of Lean’s kernel or of a complete proof assistant. It formalizes raw syntax, an inductive judgment relation, cube/tope certificates, substitution and bounded replay, together with abstract semantics.

| Component | Role |
|---|---|
| `RzkCore/` | Mathlib-free core: syntax, cubes, topes, universe limits, bounded judgments, declaration/replay checkers, and modal/C1 extensions. |
| `Semantics/` | Split comprehension categories with shapes/restrictions, partial interpretations, value algebra/evaluation, and **conditional** soundness. `Semantics/Bisimplicial.lean` is only a raw bisimplicial-set skeleton. |
| `RzkSource/` and `CheckMain.lean` | Standalone frontend/parser and `rzk-check` CLI for provisional J0.1/G0.x/C1v1 syntax. `lakefile.toml` explicitly says that the kernel does not import this frontend. |
| `Bridge/` | Downstream Reedy/model/transport developments in a separate package, using external `lean-formalizations` and Mathlib pins. It is not part of the root default build. |
| `tests/`, `tools/` | Fixtures, intentional negative tests, and executable audit drivers; not every file is a library theorem development. |

The three-layer context discipline is `Ξ | Φ | Γ` (`RzkCore/Syntax.lean:56-61`), reflecting `Type/Term --π₁--> Tope --π₀--> Cube` (`RzkCore/Cube.lean:4-6`). `RzkCore/Syntax.lean:20-51` defines raw `Expr` syntax including universes, unit/bottom, Π/Σ, identity/path elimination, guarded shapes, restrictions, coercions, and modal wrappers. Object-level universe levels `zero`, `succ`, `max`, and `var` (`RzkCore/Universe.lean:11-17`) are separate from Lean’s meta-universe parameters and the meta-theoretic parameter layer (`RzkCore/Universe.lean:4-6`). Finite `UniverseLimits` and the inductive `Derivable` relation appear at `RzkCore/Judgment.lean:30-38` and `:127`.

### Relationship to Haskell `rzk`

The test documentation and manifests reference Haskell Rzk pins `fbd8b2676c1aeabdad4ec3fc4df8b0948218584a` and `575d5954fec92e539f05511b2c7c1c9c3bc1ddf1`. It reuses selected syntax and rules, but does **not** prove full equivalence with, or complete replay of, the Haskell implementation. General elaboration and concrete model interpretation remain separate obligations (`README.md:1567-1571`). The sibling Haskell checkout is not part of this Lean package.

## Cubical foundation: cartesian or de Morgan?

**Conclusion: not de Morgan CTT, and not a pure standard cartesian CTT either.** The best description is **directed Riehl–Shulman shapes/topes with cartesian product/diagonal structure and bounded-distributive-lattice intervals in the shape/lattice layers**, plus a separate modal `op` flip/duality. In particular, `Semantics/CCTT.lean` uses “CCTT” for *comprehension-category semantics*, not for Cartesian Cubical Type Theory.

Evidence from the actual sources:

- **Base cubes are product-based, not de Morgan.** `RzkCore/Cube.lean:12-30` defines `Cube` with only `unit`, `interval`, and `prod`, and `CubeTerm` with `var`, `star`, `zero`, `one`, `pair`, `fst`, and `snd`. There are no base `max`/`min`, connection, negation, or reversal constructors.
- **The mixed interval is a bounded distributive lattice with a directed part.** `RzkCore/LatticeInterval.lean:16-44` has sorts `two` and `aux` and terms `var`, `bot`, `top`, `incl`, `inf`, and `sup`. Its `Model` structure (`:95-119`) is a bounded distributive lattice with a directed sublattice: distributivity is `dist` (`:113`) and directed totality is `total` (`:119`). There is no negation field.
- **Topes have order/endpoints structure.** `RzkCore/Tope.lean:31-38` defines `top`, `bot`, `eq`, `le`, `conj`, and `disj`; `:76-114` includes `leZero`, `leOne`, `leTotal`, equality/order rules, and product laws. The file explicitly cites Riehl–Shulman §3.1/Figure 2 and says the auxiliary interval, lattice, and modal context shifts are outside that base calculus (`:11-25`).
- **C1 shapes add meet/join and a diagonal, but not shared cube negation.** `RzkCore/C1/Shape.lean:24-59` defines `IntervalExpr` with `zero`, `one`, `coord`, `meet`, and `join`, evaluated using Boolean `&&`/`||`, with monotonicity proofs. `ShapeTuple.diagonal` is at `:142-149`. Most importantly, `:175-181` says the lattice constructors have no corresponding shared `CubeTerm`: `.meet` and `.join` map to `none`.
- **The semantic interval interface is directed.** `Semantics/ShapeContexts.lean:19-38` defines `DirectedInterval` with endpoints and a bounded total order, but no negation or meet/join interface. The horizontal interval is constructed using monotone maps `[p] → [1]` (`Semantics/Examples/HorizontalInterval.lean:47-66`; `threshold_total` at `:31-45`).
- **Modal reversal is separate duality, not general de Morgan negation.** `RzkCore/ModalContext.lean:788-805` gives `Point` with `zero`, `one`, and `coord i negative`, and proves `flip_flip`; `Atom.inv` swaps/flips operands and proves `inv_inv` (`:812-823`). `RzkCore/ModalElimination.lean:24-45` makes `Point.bit_flip` Boolean row negation under the `op` lock, while `Guard.inv` (`:78-117`) preserves `.both` and `.either` and proves involution/access and Boolean invariance—not De Morgan connective swapping. No general `flip` exists on `CubeTerm`, `IntervalExpr`, or `MixedInterval.Term`, and no flip/sup/inf De Morgan laws were found.
- The Haskell sibling has general `CubeFlip`/`CubeUnflip` under `op` (`rzk/src/Rzk/TypeCheck/Judgements.hs:1497-1514` in the inspected checkout) and endpoint swapping/cancellation (`rzk/src/Rzk/TypeCheck/Eval.hs:1590-1606`). That is modal duality, not evidence of de Morgan laws. At the Lean-core-referenced Haskell pins, `docs/docs/en/reference/cube-layer.rzk.md:11-28` likewise describes `2` as a directed interval and `𝕀` as a Dedekind cubical interval, both as bounded distributive lattices.

Thus `meet`/`join` and diagonals provide cartesian/distributive-lattice structure **at the lattice/shape layer**, while the directed topes and modal `op` reversal prevent calling the whole development a standard de Morgan—or even pure cartesian—interval formalization.

## Verification status

- **Passed in the isolated archive:** `lake --wfail build` (201 jobs) and `lake --wfail build rzk-check` (178 jobs).
- **Passed semantic check:** `lake env lean -DwarningAsError=true tests/soundness/initial.lean`. Its `#print axioms` output reported only standard Lean axioms (`propext`, `Classical.choice`, and `Quot.sound`) for the inspected declarations, with no custom `sorry` dependency reported.
- **Test/tool audit:** 158 tracked test/tool Lean files were checked individually with warnings as errors: 156 passed; the two failures were intentional negative fixtures, `tests/soundness/cases/RejectSelfMembership.lean` and `RejectShortStack.lean`, whose expected diagnostics are recorded in `tests/soundness/manifest.json:281-311`.
- **Lexical scan:** no literal `sorry` tokens or actual custom `axiom`/`parameter` declaration commands were found in the tracked Lean sources. The 1,074 textual `?_` occurrences are not literal `sorry`; they are ordinary tactic holes (or textual occurrences), and the successful root build shows that holes in the built root libraries were discharged.
- **Not verified here:** the separate `Bridge` package was not built or kernel-checked. Its proof scripts must not be counted as verified merely because they are present in source.

The main open metatheory items are general elaboration/full-language replay, general normalization/conversion completeness/canonicity, and a concrete Reedy/model interpretation with full soundness and proof transfer. See [02-proved-theorems.md](02-proved-theorems.md) for the non-exhaustive proved-results list, assumptions, counts, and gaps.
