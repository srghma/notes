# Proved Theorems and Verification Status — barras/cic-model

## Scope & Method

- **Repository:** `/home/srghma/projects/cic-model` (Bruno Barras, set-theoretic models of type theories in Coq/Rocq)
- **Commit:** `26bc9e0` (current HEAD)
- **Method:** Source inspection only via `git ls-files` + `grep`. No build was run (no `rocq`/`coqc` available in this environment; no `.vo` artifacts present). All statuses below are from reading source, not from kernel-checked compilation.
- **File count:** 181 `.v` files tracked by git (197 total tracked files including Makefiles/templates).
- **Proof-ending counts:** 5,824 `Qed.` · 262 `Defined.` · 36 `Admitted.` · 42 top-level `Axiom` declarations.

### Status legend

| Status | Meaning |
|--------|---------|
| **PROVED** | Declaration ended with `Qed.` (or `Defined.`) and no `Admitted` in its proof |
| **ASSUMED** | `Axiom`, top-level `Parameter` (outside `Module Type`), `Conjecture`, or section `Hypothesis` that becomes a theorem parameter |
| **INTENDED** | Mentioned only in comments/READMEs/goals; no declaration found |
| **ABSENT** | No relevant declaration found in the repo |

> **Caveat on `Parameter`:** Many `Parameter` declarations appear inside `Module Type ... End` blocks (e.g. `Models.v`, `SnModels.v`, `TypModels.v`, `Sat.v`, `ZFdef.v`). These are **interface specifications** for functors — not axioms. They become assumptions only when an incomplete functor application leaves them uninstantiated. Top-level `Parameter` declarations *outside* any `Module Type` (e.g. `ZFcoll.v`, `ZFskolEm.v`, `GEns.v`, `Nest.v`, `NonUniform.v`) **are** actual assumptions.

---

## Headline Proved Results

### Calculus of Constructions (CC)

| Theorem | Location | Status | Statement |
|---------|----------|--------|-----------|
| `strong_normalization` | `SN_CC.v:612` | **PROVED** (Qed) | `forall e M M' T, Ty.eq_typ e M M' T -> Tm.sn (Ty.unmark_app M)` |
| `consistency` | `SN_CC.v:633` | **PROVED** (Qed) | `~ Ty.eq_typ nil M M' (Tm.Prod (Tm.Srt Tm.prop) (Tm.Ref 0))` |
| `strong_normalization` | `SN_CC_Real_syntax.v:261` | **PROVED** (Qed, `Theorem`) | Same statement, via the "Real" (realizability) model |
| `consistency` | `SN_CC_Real.v:461` | **PROVED** (Qed, `Theorem`) | `forall M, ~ typ List.nil M (Prod prop (Ref 0))` |
| `cc_consistency` | `ModelCC.v:41` | **PROVED** (Qed, `Theorem`) | `forall M M', ~ eq_typ nil M M' FALSE` |
| `model_strong_normalization` | `GenModelSN.v:202` | **PROVED** (Qed) | `wf e -> typ e M T -> Acc (transp _ red_term) M` |
| `model_consistency` | `GenModelSN.v:214` | **PROVED** (Qed, `Theorem`) | If a proposition's proofs are only neutral terms, no closed proof of absurdity |
| `sn_model_A_not_A_to_B` | `GenModelSN.v:257` | **PROVED** (Qed, `Theorem`) | `wf e -> ~ eq_typ e A (Prod A B)` |
| `model_strong_normalization` | `GenRealSN.v:475` | **PROVED** (Qed) | Same as above, in the realizability model |
| `model_consistency` | `GenRealSN.v:501` | **PROVED** (Qed, `Theorem`) | Same as above, in the realizability model |

The CC SN/consistency proofs follow the pattern: `interp_sound` (soundness of interpretation) → `SN.model_strong_normalization` (in the abstract SN model) → `sn_sound` (semantic SN implies syntactic SN). Both files contain `Print Assumptions strong_normalization` / `Print Assumptions consistency` commands; the source comments state the assumptions are "the axioms of ZF" (for CC) and "the axioms of ZF, and the existence of Grothendieck universes" (for ECC).

### Extended Calculus of Constructions (ECC, with universe hierarchy)

| Theorem | Location | Status | Statement |
|---------|----------|--------|-----------|
| `strong_normalization` | `SN_ECC.v:666` | **PROVED** (Qed) | `forall e M M' T, Ty.eq_typ e M M' T -> Tm.sn M` |
| `strong_normalization` | `SN_ECC_Real_syntax.v` (~L289) | **PROVED** (Qed) | Same statement, via the "Real" model |
| `cumul_Type` | `ModelECC.v:51,106` | **PROVED** (Qed) | `forall e n, sub_typ e (type n) (type (S n))` |
| `cumul_Prop` | `ModelECC.v:57,112` | **PROVED** (Qed) | `forall e, sub_typ e prop (type 0)` |
| `typ_Prop` | `ModelECC.v:41,96` | **PROVED** (Qed) | `forall e, typ e prop (type 0)` |
| `typ_Type` | `ModelECC.v:46,101` | **PROVED** (Qed) | `forall e n, typ e (type n) (type (S n))` |
| `typ_prod2` | `ModelECC.v:63,119` | **PROVED** (Qed) | Product typing with universe levels |
| `typ_predicative_prod` | `SN_ECC.v:352` | **PROVED** (Qed) | Predicative product typing |

### Natural Numbers

| Theorem | Location | Status | Statement |
|---------|----------|--------|-----------|
| `typ_Nrect` | `SN_nat.v` (~L280) | **PROVED** (Qed, with `Print Assumptions typ_Nrect`) | Typing rule for natural-number recursor |
| `typ_Nrect` | `SN_NAT.v:167` | **PROVED** (Qed, with `Print Assumptions typ_Nrect`) | Same, in the `SN_NAT` development |
| `typ_N` | `SN_NAT.v:85` | **PROVED** (Qed) | `typ e Nat kind` |
| `typ_0` | `SN_NAT.v:93` | **PROVED** (Qed) | `forall e, typ e Zero Nat` |
| `typ_S` | `SN_NAT.v:105` | **PROVED** (Qed) | `typ e Succ (Prod Nat (lift 1 Nat))` |
| `typ_nat_fix` | `ModelNat_sized.v:618` | **PROVED** (Qed, with `Print Assumptions typ_nat_fix`) | Typing of sized natural-number fixpoint |
| `red_iota_simulated_0/S` | `SN_NAT.v:278,284` | **PROVED** (Qed) | Iota-reduction simulation lemmas |

### W-types / Ordinals / Inductive Families

| Theorem | Location | Status | Statement |
|---------|----------|--------|-----------|
| `typ_wfix` | `ModelECCW_sized.v:600` | **PROVED** (Qed, with `Print Assumptions typ_wfix`) | Typing of W-type fixpoint (sized ECC) |
| `typ_wfix'` | `ModelECCW_sized.v:728` | **PROVED** (Qed) | Extended W-fix typing |
| `typ_WI` | `ModelZ_CIC0.v:29`, `SN_W.v:259` | **PROVED** (Qed) | Typing of W-type introduction |
| `typ_Wc` | `ModelZ_CIC0.v:41`, `SN_W.v:309` | **PROVED** (Qed) | Typing of W-type constructor |
| `W_rect_typ` | `ModelZ_CIC0.v:106` | **PROVED** (Qed) | Typing of W-recursor |
| `W_rect_iota` | `ModelZ_CIC0.v:151` | **PROVED** (Qed) | Iota-reduction for W-recursor |
| `Wcase_iota` | `SN_W.v:432` | **PROVED** (Qed) | Iota-reduction for W-case |
| `typ_Wcase` | `SN_W.v:442` | **PROVED** (Qed) | Typing of W-case |
| `wfix_eq` | `SN_W.v:1242` | **PROVED** (Qed) | Equation for W-fix |
| `typ_ord_weaker` | `SN_W.v:1515` | **PROVED** (Qed) | Ordinal typing weakened |
| `typ_ord_kind` | `SN_ord.v` (~L20) | **PROVED** (Qed) | `forall e o, typ e (Ordt o) kind` |

### ZF Set Theory Inside Coq

The repo contains a substantial development of ZF set theory (~60 `ZF*.v` files plus `Ens*.v`, `Z*.v`). This includes:
- Extensionality, foundation (well-foundedness), pairing, union, power set, infinity, separation, replacement/collection
- Cumulative hierarchy `V_α` (`Zw.v`, `Zuniv.v`), ordinals (`ZFord.v`, `ZFord_plump.v`), Grothendieck universes (`ZFgrothendieck.v`), inaccessible cardinals (`ZFinaccessible.v`)
- Inductive families / W-types in set theory (`ZFind.v`, `ZFind_w.v`, `ZFspos.v`, etc.)
- Equivalence between Skolemized and existential presentations of replacement/collection (`ZFskolEm.v`)

Individual ZF axioms are largely proved from more primitive assumptions (e.g. replacement from `ttrepl`/`ttcoll`), but the primitive assumptions themselves are **ASSUMED** (see below).

---

## Assumptions / Gaps

### Top-level `Axiom` declarations (42 total)

**Classical logic:**
- `Ens.v:21` — `choice_axiom : forall A B, choice A B` (axiom of choice)
- `EnsLogic.v:457` — `choice_axiom : forall A B, choice A B`
- `ZFordcl.v:154` — `EM : forall A, A \/ ~A` (excluded middle, in module `ClassicOrdinal`)
- `Ens.v:254` — `Hypothesis EM : forall A:Prop, A \/ ~A` (section hypothesis → theorem parameter)
- `Ens.v:358` — `Hypothesis C : forall X:Type, X + (X->False)` (decidability of any type)

**Replacement / Collection (ZF axioms, assumed as primitives):**
- `EnsEm.v:1527` — `Axiom ttrepl_axiom : ttrepl eq_set`
- `EnsEm.v:1546` — `Axiom ttcoll_axiom : ttcoll eq_set`
- `EnsEmUniv.v:299` — `Axiom ttrepl_ax : S.ttrepl S.eq_set`
- `EnsEmUniv.v:358` — `Axiom ttcoll_ax : S.ttcoll S.eq_set`
- `EnsUniv.v:19` — `Axiom ttrepl_axiom : S.ttrepl S.eq_set`
- `EnsUniv.v:22` — `Axiom ttcoll_axiom : S.ttcoll S.eq_set`
- `EnsEm.v:874` — `Hypothesis ttrepl_axiom : ttrepl eq_set`
- `EnsEm.v:946` — `Hypothesis ttcoll_axiom : ttcoll eq_set`

**Large cardinals / universe hierarchy (for ECC):**
- `ZFecc.v:83` — `Axiom infinite_seq_of_grot_univ : infinitely_many_universes` (an infinite sequence of Grothendieck universes)
- `Zecc.v:16` — `Axiom infinite_seq_of_Zuniv : infinitely_many_universes`
- `ZFecc.v:80` — `Axiom gr : grothendieck` (commented out; replaced by the above)

**Function extensionality / proof irrelevance / univalence-like:**
- `NonUniform.v:29,431` — `Axiom fext : forall (A:Type)(B:A->Type)(f g:forall x:A, B x), ...` (functional extensionality)
- `hEns.v:11` — `Axiom fun_ext : type_fun_ext`
- `hEns.v:12-13` — `Axiom univ : set_univ`, `Axiom univ_comp : set_univ_comp univ` (a universe)
- `hEns.v:15` — `Axiom pred_ext : type_predicate_ext` (predicate extensionality)
- `hott.v:146` — `Axiom prop_fun_ext` (propositional functional extensionality)
- `hott.v:478` — `Axiom tr_elim : forall {P:Type}, isProp P -> tr P -> P` (prop-truncation elimination)
- `broken/Parametricity.v:53-54` — `Axiom ext`, `Axiom prop_ext`

**ECC typing rule consistency:**
- `constructions/TypeECC.v:15` — `Axiom ecc_prod_fun` (injectivity of the `ecc_prod` boolean)

**fotheory (first-order theory encoding) — many axioms:**
- `fotheory/AbsTheoryIntp.v:25,28,31,36,39,216` — 6 axioms about interpretation
- `fotheory/AbsTheorySem.v:18,19,20,27` — 4 axioms about semantics
- `fotheory/AbsTheorySyn.v:24,25,39,43,47,51,264` — 7 axioms about syntax

### Top-level `Parameter` declarations (outside `Module Type`) — actual assumptions

- `ZFcoll.v:4-17` — `repl1`, `repl1_ax`, `repl1_morph` (replacement as a parameter), `uch`, `uch_ext` (unique choice), `rk`, `rk_morph`, `rk_def` (rank function)
- `ZFskolEm.v:26-57` — `set`, `eq_set`, `in_set`, `eq_setoid`, `in_morph`, `Z2set`, `eq_equiv`, `in_equiv`, `Z2set_surj`, `set_intro` (abstract set structure for Skolemization equivalence)
- `GEns.v:1227,1259-1261,1695,1697-1699,1709-1711,1715-1719,1727-1730,1743-1744,1757,1823` — a universe structure (`El`, `prI`, `prE`, `pr_ok`, `None`/`Some`, `inl`/`inr`, `pair`, `lam`, `app`, `infI`/`infE`, `sim_ext`)
- `Nest.v:7-9,56` — `A`, `B`, `C`, `X` (type parameters for nest constructions)
- `NonUniform.v:17-22,417-424` — `P`, `B`, `f`, `A` (W-type/non-uniform parameters)
- `ZFnest.v:433-463` — `B'case` and related case-operator parameters
- `SN_NAT_sized.v:2411-2412` — `N_Nbot`, `Ndec` (in a commented-out block)
- `ZFind.v:12` — inductive-family parameters (in a commented-out block)

### `Admitted` proofs (36 total)

| File | Count | Notes |
|------|-------|-------|
| `NonUniform.v` | 7 | Equality extensionality lemmas for W-types (`eq_ext`, `tr_comp`, etc.) |
| `tests/ZFcard.v` | 7 | Cardinal arithmetic (`isWo_morph`, `order_type_assign_ext`, etc.) |
| `broken/SN_NATi.v` | 5 | SN with natural numbers (work in progress) |
| `broken/ZFind_ord.v` | 5 | Ordinal inductive families (work in progress) |
| `tests/test.v` | 3 | Test file |
| `GEns.v` | 2 | `insP_ok` and another lemma in the universe structure |
| `sketches/ZFind_nat_example.v` | 2 | Example file |
| `broken/ModelCIC.v` | 2 | CIC model (work in progress) |
| `ZFrank.v:448` | 1 | Inside a comment block (not active) |
| `sketches/ModelCC_choice.v:85` | 1 | `typ_choice` hidden |
| `fotheory/TheoryInTerm.v:430` | 1 | `Impl_lift` lemma |

**Important:** None of the headline SN/consistency theorems for CC or ECC depend on `Admitted` proofs. The `Admitted` occurrences are in peripheral/experimental code (`NonUniform.v`, `tests/`, `broken/`, `sketches/`, `GEns.v`, `fotheory/`).

---

## Variant Comparison: CC vs ECC vs CIC vs Nat vs W

| Variant | SN Theorem | Consistency | Key Model Files | Axioms Needed |
|---------|-----------|-------------|-----------------|---------------|
| **CC** | `SN_CC.v:612`, `SN_CC_Real_syntax.v:261` | `SN_CC.v:633`, `SN_CC_Real.v:461`, `ModelCC.v:41` | `ModelCC.v`, `ModelCC_em.v`, `GenModelSN.v`, `GenRealSN.v` | ZF axioms (replacement/collection), choice |
| **ECC** | `SN_ECC.v:666`, `SN_ECC_Real_syntax.v` | (via SN) | `ModelECC.v`, `ModelECC_oldstyle.v`, `ModelECCW_sized.v`, `ZFecc.v`, `Zecc.v` | ZF axioms + **Grothendieck universes** (`infinite_seq_of_grot_univ` / `infinite_seq_of_Zuniv`) |
| **CIC** | `broken/ModelCIC.v`, `broken/ModelCIC2.v` (WIP) | — | `broken/ModelCIC.v`, `broken/ModelCIC2.v`, `ModelZ_CIC0.v` | **INCOMPLETE** — `ModelCIC*.v` in `broken/` with `Admitted` proofs |
| **Nat** | `SN_nat.v`, `SN_NAT.v` (`typ_Nrect`), `ModelNat_sized.v` (`typ_nat_fix`) | — | `ModelNat.v`, `ModelNat_sized.v`, `ModelNat_ZFind.v`, `SN_NAT_sized.v` | ZF + sized/partial nat parameters |
| **W-types** | `SN_W.v` (`typ_wfix`, `Wcase_iota`), `ModelECCW_sized.v` (`typ_wfix`) | — | `SN_W.v`, `ModelECCW_sized.v`, `ModelZ_CIC0.v`, `ZFind*.v` | ZF + Grothendieck universes + W-type parameters |

---

## Model / Soundness / Completeness Assessment

### Consistency
- **PROVED for CC** via three independent routes: `SN_CC.v:633` (`consistency`), `SN_CC_Real.v:461` (`consistency`), `ModelCC.v:41` (`cc_consistency`). All reduce to the generic `model_consistency` theorem (`GenModelSN.v:214` / `GenRealSN.v:501`).
- **ECC consistency** follows from SN (a consistent type theory has SN; SN implies consistency). No separate consistency theorem for ECC was found.
- **CIC consistency**: **ABSENT** — the CIC model files are in `broken/` with admitted proofs.

### Soundness
- **PROVED** via `int_sound` / `interp_sound` lemmas in each SN file (e.g. `SN_CC.v:497,596`, `SN_ECC.v:538,650`). These show that the set-theoretic interpretation respects the typing judgment: if `Γ ⊢ t : A` then the interpretation is well-defined and well-typed in the model.

### Strong Normalization
- **PROVED for CC** (`SN_CC.v:612`, `SN_CC_Real_syntax.v:261`) and **ECC** (`SN_ECC.v:666`, `SN_ECC_Real_syntax.v`) via reducibility candidates (saturated sets, `Sat.v`) interpreted in the set-theoretic model.
- **Nat and W-type variants**: typing rules for recursors/fixpoints are proved (`typ_Nrect`, `typ_nat_fix`, `typ_wfix`, `W_rect_typ`), but a full SN theorem for CIC with inductive types is **not present** in the non-broken code.

### Set-Theoretic Model Existence
- The model is constructed **inside Coq's own type theory**: ZF set theory is formalized in Coq (`ZFdef.v`, `ZF.v`, `Ens*.v`, `Z*.v`), and the type theory is interpreted in that inner ZF.
- This means consistency of CC/ECC is derived **relative to**: (a) Coq's own consistency, (b) the ZF axioms as formalized (replacement/collection as `Axiom`/`Parameter`), (c) classical axioms (choice, excluded middle), and (d) for ECC, large cardinals (Grothendieck universes / infinite sequence of universes).
- The source comments explicitly acknowledge this: *"Print the assumptions made to derive strong normalization of CC: the axioms of ZF"* and *"...of ECC: the axioms of ZF, and the existence of Grothendieck universes."*

### Completeness
- **ABSENT.** No completeness proof (every set-theoretic model arises from a syntactic model, or every valid formula is provable) was found in the repository.

### Subject Reduction
- Not stated as a standalone theorem. It is implicit in the SN proof structure (the interpretation of a reduct equals the interpretation of the original term via `red1_sound`/`beta_eq`), but no explicit `subject_reduction` lemma was found.

### Normalization
- **PROVED** for CC and ECC (see SN theorems above). The normalization proof uses Tait-style reducibility candidates (`Sat.v` saturated sets) interpreted in the set-theoretic model.

---

## Key Source Comments on Assumptions

From `SN_CC.v:625-628`:
> *"Print the assumptions made to derive strong normalization of CC: the axioms of ZF. (In fact we don't need full replacement, only the functional version, so we should be able to have the SN theorem without assumption.)"*

From `SN_ECC.v:676-680` and `SN_ECC_Real_syntax.v`:
> *"Print the assumptions made to derive strong normalization of ECC: the axioms of ZF, and the existence of Grothendieck universes. In fact we don't need full replacement, only the functional version, so we have the SN theorem with only the axiom about Grothendieck universes."*

From `README.md`:
> *"Set-theoretical models of various type theories (up to an extensional version of the Calculus of Inductive Constructions), aiming at proving logical consistency and strong normalization"*

---

## Non-Exhaustive List of Proved Lemmas (by directory)

This is a **non-exhaustive** sample; the repo has 5,824 `Qed.` endings.

- **`SN_CC.v`** (~30 lemmas): `cc_impredicative_prod_non_empty`, `eqX_equiv`, `in_ext`, `Real_morph`, `istype_morph`, `istype_prod`, `prod_intro`, `prod_elim`, `lam_ext`, `app_ext`, `prod_ext`, `beta_eq`, `istype_props`, `istype_prop`, `prop_repl_morph`, `impredicative_prod`, `mkSET_kind`, `cst_typ`, `cst_typ_inv`, `cst_eq_typ`, `cst_eq_typ_inv`, `mkSET_eq_typ`, `mkSET_eq_typ_inv`, `int_lift_rec`, `int_lift`, `int_subst_rec`, `int_subst`, `int_not_kind`, `red1_sound`, `sn_sound`, `int_sound`, `interp_sound`, `strong_normalization`, `consistency`
- **`SN_ECC.v`** (~35 lemmas): similar structure plus universe/cumulativity lemmas (`typ_prop_type0`, `typ_type_type`, `typ_prop_cumul`, `typ_type_cumul`, `typ_type_cumul_le`, `typ_predicative_prod`)
- **`SN_W.v`** (~30 lemmas): `mt_not_in_W_F`, `W_stages`, `WFm`, `WF_cont`, `El_int_W`, `Real_int_W`, `typ_WI`, `typ_Wc`, `Wcase_iota`, `typ_Wcase`, `typ_Wcase'`, `typ_WI_type`, `El_int_W_lift`, `Real_int_W_lift`, `Elt_int_W_lift`, `WREC_ok`, `typ_wfix`, `wfix_eq`, `TIeq`, `WREC_weak`, `wfix_extend`, `wfix_equals`, `typ_wfix'`, `typ_ord_weaker`, `typ_wfix''`
- **`SN_NAT.v`** (~15 lemmas): `ElNat_eq`, `RealNat_eq`, `typ_N`, `typ_0`, `typ_S`, `typ_Nrect`, `red_iota_simulated_0`, `red_iota_simulated_S`, `eq_typ_NatRec`, `NatRec_eq_0`, `NatRec_eq_S`
- **`ZF*.v`** (~60 files): extensive ZF development — ordinals, cumulative hierarchy, Grothendieck universes, inaccessible cardinals, replacement/collection equivalence, inductive families, W-types in set theory, Skolemization equivalence
- **`Ens*.v` / `Z*.v`** (~20 files): "Ensembles" (set) development, cumulative hierarchy, Tarski universes
- **`fotheory/`** (~20 files): first-order theory encoding with many axioms (separate development)
- **`finite/`** (4 files): hereditarily finite sets model of CC (`ModelHF.v`)
- **`constructions/`** (11 `.v` files): CC/ECC syntax and typing judgments
- **`lib/`** (7 files): basic library (lists, maps, logics)
