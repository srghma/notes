# Proved theorems and verification status — Lean0 (gleachkr/Lean0)

## Scope and method

- Repository cloned at `/home/srghma/projects/Lean0`, HEAD **c56eaa8** (`c56eaa80b4b77707a42cb25dc51860a227cbe14f`, 2026-12-04).
- Analysis by source inspection (`git ls-files`, excluding `.git`, `build/`, and the external `nanoda_lib` checkout) **plus actual verification runs**: `abc` (Aufbau proof compiler), `mm0-zig` 0.0.19, and `mm0-c` were built from the repo's own flake inputs via `nix build .#mm0-c .#mm0-zig`, then the MM0 developments were checked with both verifiers (details in *Verification runs performed* below).
- The **Rust/nanoda implementation was not built or run**; it is unverified executable code (see below). No correctness of the Rust pipeline is attributed to the MM0 development.
- Status vocabulary: **PROVED** = declaration with an actual proof, no `sorry!`/axiom in that declaration (confirmed by a verifier run where applicable); **ASSUMED** = `axiom` (or explicit unverified assumption); **INTENDED** = mentioned only as a goal/comment/README claim; **ABSENT** = no relevant declaration found.
- Verifier-reported theorem totals can include imported/library declarations and are not directly comparable to lexical counts of `theorem` lines in individual files.

## Repository layout (two distinct parts)

| Part | Contents | LoC / size | Verification standing |
|---|---|---|---|
| **Rust/nanoda implementation** | `lean0/` (certificate generator), `lean0-check/` (statement checker + embedded TG library text), `mm0kit/` (MM0 term/proof library), `patches/nanoda_lib.patch` (tracing hooks, ~255 added lines) | ~14,400 LoC Rust | **Unverified executable.** README: *"the rust code for generating the certificate is not verified in any meaningful sense."* Not built or run in this analysis. |
| **MM0 formal development** | `spec/lean*.mm0` (the Lean0 axiomatization of Lean's type theory), `spec/tg/` (Tarski–Grothendieck set-theoretic model), `spec/examples/` (hand-written certificates) | 367 spec axioms; 5,598 verifier-reported TG-library theorems | **Verified** by `mm0-zig` and `mm0-c` (runs below). |

## Status table

| Component | Status | Notes |
|---|---|---|
| `spec/tg/tg.mm0` — Tarski–Grothendieck set theory with a choice operator, as natural deduction | **ASSUMED** (77 axioms) | ZFC set axioms (empty, pair, union, power, replacement, infinity, foundation-as-induction) + Tarski's axiom in Grothendieck's form (`ax_universe`) + choice operator (`ax_choice`, `ch`). Trusted base of the whole development. |
| `spec/tg/encoding/lean-tg.mm0` — the 53 `enc_*` axioms | **ASSUMED** (53 axioms) | Say the spec's syntax sorts encode as free sets of trees (`enc_*_sorted`, constructor equations). Conservativity over the library is *argued* (audit §11: interpret each sort as its tree set), not mechanically proved. No injectivity/disjointness axioms — deliberately absent. |
| `spec/tg/set/` (ordinals, universes, Hartogs, LFP, arithmetic, trees, Horn least models, …) | **PROVED** (1,287 theorem declaration lines by lexical scan, 0 axioms; verifier totals may differ) | Verified by both verifiers. |
| `spec/tg/encoding/lean-tg{,2,3}.mm0` — spec syntax + Part I/II relations as least fixed points of Horn programs | **PROVED** (~2,400 theorems; only the 53 axioms above) | Each of the spec's Part I clause axioms is restated as a same-named theorem; inversion and determinacy lemmas proved. |
| `spec/tg/model/` — the model of the spec | **PROVED** (~1,700 theorems, 0 axioms) | Denotation `dt` in admissible Grothendieck universes; judgments `mdeq`/`minh` as definitions; **every rule of the spec is a theorem** about them (e.g. `beta`, `ind_iota_eq`, `propext_inh`, `quot_sound_inh`, `choice_mem`). |
| `spec/tg/readback/` — pre-sets = sets of the first universe; readback of set-theory sentences | **PROVED** (148 theorems) | `pset_truth`, `pset_readback`, `ch_sat`, `ch_readback`, `nch_readback`. |
| `spec/tg/results.mm0` — headline theorems restated | **PROVED** (6 theorems) | Each proved in one line from the named theorem (proofs in `results.auf`). |
| `spec/lean-core.mm0`, `lean-ind.mm0`, `lean-quot.mm0`, `lean-lit.mm0` — the Lean0 specification | **ASSUMED** as axioms for certificate checking (367 axioms, 0 theorems); **PROVED** to hold in the TG model (each axiom restated as a same-named theorem in `spec/tg/model/`, e.g. spec `beta` @ `lean-core.mm0:537` → model `beta` @ `model/model-top.mm0:343`) | The spec's axioms are the certificate-checking basis in "spec mode"; in "TG mode" certificates are checked against the model instead, where these are theorems. |
| Correspondence of the spec to Lean's kernel (that the axioms say what nanoda/Lean compute) | **INTENDED / argued, not proved** | `notes/audit-lean-mm0.md` §2–§10 per-axiom tables; the model does not prove this. |
| Rust generator, statement checker (`lean0-check/src/statements.rs`), nanoda tracing | **ABSENT** from formal verification | Unverified Rust; README and audit §8 say so explicitly. |
| Multi-part certificate composition (`lean0 joined` rewrites) | **INTENDED / argued** ("to be re-audited", audit §7) | ~20 lines of trusted textual rewrites in Rust; known gap: parts generated `--statements-only` become unproved axioms for later parts (audit §7 names one in Std: `goCache_Inv_of_Inv._mutual`). |
| Subject reduction / normalization of the spec's judgment | **ABSENT** as standalone metatheorems | The model gives semantic soundness of each rule (β, ι, … hold in the model), which yields subject reduction *for the modelled judgment*; no syntactic normalization proof exists in the repo. |
| Completeness of the spec w.r.t. Lean's kernel | **ABSENT** | Not claimed. Audit lists known departures: substitution/weakening as rules, literal operations "slightly stronger than Lean's definitional equality in principle", level rules complete where the kernel's procedure is not. |

## Headline proved results (fully qualified names, file:line)

All in `spec/tg/`, verified by both `mm0-zig` and `mm0-c`:

1. **Consistency of the Lean0 specification, relative to TG set theory** — `lean_consistent`, `spec/tg/model/model-ci.mm0:638`: no term has type `Π (p : Prop). p` in the empty context. Restated as `consistency`, `spec/tg/results.mm0:40`.
2. **Every spec rule holds in the model** — e.g. `beta`, `spec/tg/model/model-top.mm0:343`; `ind_iota_eq`, `spec/tg/model/model-ci.mm0:492`; the three standard axioms: `propext_inh` (`model/model-quot.mm0:423`), `quot_sound_inh` (`model/model-quot.mm0:417`), `choice_mem` (`model/model-quot.mm0:446`). Admissible universes exist: `uadm_exists`, `spec/tg/model/model-den.mm0:54`.
3. **Standardness / readback** — `pset_truth`, `spec/tg/readback/model-fo.mm0:285` (a Lean sentence about the model's pre-sets is inhabited iff true in `(U₁, ∈)`); `pset_readback`, `spec/tg/readback/model-fo.mm0:290`. Restated as `standardness`/`readback`, `spec/tg/results.mm0:55,61`.
4. **CH independence reflects** — `ch_readback` / `nch_readback`, `spec/tg/readback/model-fo.mm0:704,709`; `ch_sat`, `:701`. Restated as `ch_proved`/`ch_refuted`, `spec/tg/results.mm0:77,82`: if Lean proves (refutes) CH of its pre-sets, it holds (fails) in the first universe `U₁` of the ambient set theory.

## Assumptions and gaps (trusted base)

1. **77 axioms of `tg.mm0`** — TG set theory (ZFC + Grothendieck universe axiom) with a choice operator, as MM0 natural deduction. This is the ambient theory relative to which consistency is proved.
2. **53 `enc_*` axioms** of `encoding/lean-tg.mm0` — freeness of the syntax encoding; conservativity argued in audit §11, not machine-checked.
3. **Spec-to-Lean correspondence** — argued in `notes/audit-lean-mm0.md` tables; not proved by the model.
4. **Rust pipeline** (generator, statement checker, `joined` rewrites, nanoda patch) — unverified; a wrong certificate fails verification, but a wrong *statement* could only be caught by the unverified Rust statement checker.
5. **Known admitted gap** (audit §7): multi-part certificates with `--statements-only` parts restate unproved statements as axioms for later parts (one such part in Std's certificate).
6. No `sorry!` admissions anywhere in `spec/tg/` (grep-confirmed; verifier runs report "0 admitted with sorry!").

## Model / soundness / completeness assessment

- **Semantic model: EXISTS and is verified.** The model interprets each spec sort as a set of finite trees, levels as functions `ω → ω`, terms by structural recursion in an admissible Grothendieck universe, inductives as least fixed points of monotone operators, quotients as equivalence classes, and Lean's three standard axioms via the TG choice operator and truth-value collapse (`two`).
- **Soundness: PROVED by interpretation.** Each spec rule is a theorem of TG set theory about the model; two independent MM0 verifiers (`mm0-zig`, `mm0-c`) checked all 5,598 theorems with 0 admissions and 0 warnings.
- **Consistency: PROVED relative to TG + choice + the 53 encoding axioms** (`lean_consistent`). It does not depend on any reading of the model beyond the definitions.
- **Completeness / subject reduction / normalization:** no syntactic completeness or normalization proof; only semantic soundness of the rules in the model.

## Verification runs performed (this analysis)

Tools built from the repo's flake via nix: `abc`, `mm0-zig` 0.0.19, `mm0-c`.

| Command | Result |
|---|---|
| `scripts/tg-check.sh spec/tg/lean-tg-rest.mm0` | **verified** — 5,444 theorems, 130 axioms; 0 admitted with sorry!; 0 warnings (both verifiers) |
| `scripts/tg-check.sh spec/tg/results.mm0` | **verified** — 5,598 theorems, 130 axioms; 0 admitted with sorry!; 0 warnings (both verifiers) |
| `scripts/check.sh spec/examples/{core,church,consts}.mm0 …` | ok with both `mm0-zig` and `mm0-c` |
| `scripts/tg-lean.py --check` | generated encoding files in sync with the spec (exit 0) |
| `scripts/tg-lean.py --parse-check` + `abc compile` + `mm0-c` | 734 spec-axiom restatements verified |
| Rust build, nanoda tracing, lean4export pipeline, `tests/lean` certification, `lean0 modes` | **not run** |
