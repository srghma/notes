# Proved Theorems and Verification Status — CubicalDk

## Scope & Method

- **Repository:** `/home/srghma/projects/CubicalDk`
- **Commit:** `407a55a` ("added type uniqeness lemma; done arrow and application", Bruno Barras, 2025-12-10)
- **Method:** Source inspection only. No builds were run (no `.vo` or `.lpo` artifacts present). Statuses assigned by reading declarations directly.
- **Status definitions:**
  - **PROVED** = declaration with an actual proof body (`Defined`/`Qed`) and no `Admitted`/`sorry` in that declaration
  - **ASSUMED** = `Parameter`, `Admitted`, `Axiom`, or explicit unverified assumption
  - **INTENDED** = mentioned only as a goal/comment/README claim
  - **ABSENT** = no relevant declaration found

---

## 1. Rocq/Coq Source Judgments (`mltt-rocq/syntax.v`)

**All declarations are ASSUMED (Parameter). No proofs exist in this file.**

This file is a purely axiomatic specification of the source Cubical Type Theory. It defines:

| Declaration | Kind | Status |
|:---|:---|:---|
| `Sort`, `Context`, `Typ`, `Term` | syntactic classes | ASSUMED (Parameter) |
| `der_context`, `der_type`, `der_eqT`, `der`, `der_eq` | the five typing/equality judgments | ASSUMED (Parameter) |
| `der_eqT_refl`, `der_eqT_sym`, `der_eqT_trans` | type-equality structural rules | ASSUMED (Parameter) |
| `der_eq_refl`, `der_eq_sym`, `der_eq_trans` | term-equality structural rules | ASSUMED (Parameter) |
| `der_conv`, `der_eq_conv` | conversion rules | ASSUMED (Parameter) |
| `der_eqT_left`, `der_eqT_right`, `der_eq_left`, `der_eq_right`, `der_sort` | inversion lemmas | ASSUMED (Parameter) |
| `der_eqT_left_refl`, `der_eqT_right_refl`, `der_eqT_left_sym`, … (15 coherence equations) | coherence between inversion and structural rules | ASSUMED (Parameter) |

**There are zero proved theorems in `syntax.v`.** The entire source theory is an axiomatized interface — the judgments are Parameters, not inductively defined with constructors.

---

## 2. Rocq/Coq Target Model Interface (`mltt-rocq/ctt.v`)

Mix of ASSUMED and PROVED declarations.

### ASSUMED (Parameters) — the target model axioms

| Declaration | Role |
|:---|:---|
| `Lev`, `lsuc` | universe levels |
| `T : Lev → Type`, `eps` | types and terms at each level |
| `t`, `cd`, `dc`, `cdc`, `cdc_exp`, `cdc_exp_cdc` | universe lifting / code-decode isomorphism |
| `lUp`, `lUp_eps` | level lifting |
| `Nat`, `zero`, `S` | natural numbers |
| `Pi`, `app` | dependent function type and application |
| `xT`, `xeps`, `xEq`, `xrefl`, `xJ`, `xJ_def` | external equality type with J eliminator |
| `UIP` | uniqueness of identity proofs (axiom) |
| `c`, `isoUp`, `isoDown`, `isoUpDown`, `isoDownUp`, `iso_wequiv` | isomorphism between `eps A` and `tc A` |

### PROVED lemmas

| Lemma | File:line | Status |
|:---|:---|:---|
| `xsym` | `ctt.v` | PROVED (`Defined`) — symmetry of `xEq` via `xJ` |
| `xtrans` | `ctt.v` | PROVED (`Defined`) — transitivity of `xEq` via `xJ` |
| `eq_xEq` | `ctt.v` | PROVED (`Defined`) — Leibniz equality implies `xEq` |
| `convrefl` | `ctt.v` | PROVED (`Defined`) — reflexivity of conversion |
| `convsym` | `ctt.v` | PROVED (`Defined`) — symmetry of conversion |
| `convtrans` | `ctt.v` | PROVED (`Defined`) — transitivity of conversion |
| `tconv_eq1` | `ctt.v` | PROVED (`Defined`) — Leibniz equality lifts to conversion |
| `convxelim` | `ctt.v` | PROVED (`Defined`) — elimination principle for conversion |
| `convxelim_refl` | `ctt.v` | PROVED (`Qed`) — computation rule for `convxelim` |
| `convelim` | `ctt.v` | PROVED (`Defined`) — elimination into `T j` |
| `convelim_refl` | `ctt.v` | PROVED (`Qed`) — computation rule for `convelim` |

**Note:** `ctt.v` assumes `UIP` as a Parameter (axiom). This is a significant gap — proof-irrelevance for the external equality type is assumed, not proved.

---

## 3. Rocq/Coq Translation (`mltt-rocq/trad.v`)

### ASSUMED (Parameters) — the translation functions themselves

| Declaration | Role |
|:---|:---|
| `τ_s : Sort → ctt.Lev` | sort-to-level translation |
| `TContext`, `τ_Γ`, `τ_dΓ` | target context and its derivation |
| `τ_T` | type translation |
| `τ_eqT` | type-equality translation |
| `τ` | term translation (derivation-as-term) |
| `τ_eq` | term-equality translation |
| `τ_T_irrel` | irrelevance of type translation w.r.t. derivation |
| `τ_T_irrel_refl` | reflexivity instance of `τ_T_irrel` |
| `τ_irrel` | irrelevance of term translation w.r.t. derivation |
| **`τ_unique_type`** | **type-uniqueness: two types of the same term translate to convertible types** |
| `τ_eqT_refl`, `τ_eqT_sym`, `τ_eqT_trans` | compatibility with structural rules |
| `τ_eq_refl`, `τ_eq_sym`, `τ_eq_trans` | compatibility with structural rules |
| `τ_conv_def`, `τ_eq_conv_def` | compatibility with conversion rule |
| `τ_irrel_conv_left`, `τ_irrel_conv_right` | compatibility of irrelevance with conversion |
| `τ_unique_conv_left`, `τ_unique_conv_right` | compatibility of type-uniqueness with conversion |

### PROVED lemmas

| Lemma | File:line | Status | Dependencies |
|:---|:---|:---|:---|
| `τ_irrel_refl` | `trad.v` | PROVED (`Definition`) | uses `τ_irrel` (Parameter) |
| `τ_eq_conv_rhs` | `trad.v` | PROVED (`Defined`) | uses `τ_eq` (Parameter), `τ_irrel_refl` |
| `τ_irrel_conv_left_def` | `trad.v` | PROVED (`Defined`) | uses `τ_conv_def` (Parameter), `τ_irrel` (Parameter) |
| `τ_irrel_conv_right_def` | `trad.v` | PROVED (`Defined`) | uses `τ_conv_def` (Parameter), `τ_irrel` (Parameter) |
| `τ_unique_conv_left_def` | `trad.v` | PROVED (`Qed`) | **uses `τ_unique_type` (Parameter)** |
| `τ_unique_conv_right_def` | `trad.v` | PROVED (`Qed`) | **uses `τ_unique_type` (Parameter)** |

---

## 4. The Recent Type-Uniqueness Lemma (`τ_unique_type`)

Added in HEAD commit `407a55a` ("added type uniqeness lemma").

```coq
Parameter τ_unique_type :
  forall Γ {M T T' s} (dT:der_type _ T s) (dT':der_type _ T' s),
      der (τ_Γ Γ) M T s -> der (τ_Γ Γ) M T' s ->
        convT (τ_T Γ T dT)  (τ_T Γ T' dT').
```

**Status: ASSUMED (Parameter). Not proved.**

This is the **key lemma** for the translation: if a term `M` has two different types `T` and `T'` (both well-typed), then their translations `τ_T Γ T dT` and `τ_T Γ T' dT'` are convertible (`convT`). This is needed because the translation `τ` depends on the derivation, and different derivations of the same term may go through different types.

**Downstream lemmas that depend on this Parameter:**

| Lemma | Status | Depends on `τ_unique_type`? |
|:---|:---|:---|
| `τ_unique_conv_left_def` (`trad.v`) | PROVED (`Qed`) | **YES** |
| `τ_unique_conv_right_def` (`trad.v`) | PROVED (`Qed`) | **YES** |
| `τ_irrel_App_def` (`arrow.v`) | PROVED (`Defined`) | **YES** (via `τ_unique_type` for `der_Arr`) |
| `τ_unique_Zer` (`nat.v`) | ASSUMED (Parameter) | — |

**Implication:** The type-uniqueness property — the cornerstone of the translation's correctness — is **assumed as an axiom**, not proved. The "proved" lemmas that use it inherit this assumption.

---

## 5. Rocq/Coq Arrow and Application (`mltt-rocq/arrow.v`)

Added/extended in HEAD commit `407a55a` ("done arrow and application").

### ASSUMED (Parameters)

| Declaration | Role |
|:---|:---|
| `Arr : Typ → Typ → Typ` | arrow type former |
| `der_Arr`, `der_eq_Arr` | typing rules for arrows |
| `App : Term → Term → Term` | application term former |
| `der_App`, `der_eq_App` | typing rules for application |
| `Lam`, `der_Lam` | lambda term former and typing rule |
| `der_Arr_inv_codom`, `der_Arr_inv_codom_Arr` | inversion for arrow types |
| `der_sort_App` | sort computation for application |
| `der_eqT_left_Arr`, `der_eqT_right_Arr` | coherence for arrow equality |
| `der_eq_left_App`, `der_eq_right_App` | coherence for app equality |
| `τ_Arr`, `τ_App` | translation of arrow and application |
| `τ_T_irrel_Arr`, `τ_irrel_App` | irrelevance lemmas for arrow/app |

### PROVED lemmas

| Lemma | Status | Dependencies |
|:---|:---|:---|
| `τ_T_irrel_Arr_def` | PROVED (`Defined`) | uses `τ_Arr` (Parameter), `f_convT2` (depends on Admitted) |
| `eq2` | PROVED (`Qed`) | pure equality reasoning, no dependencies |
| `eq2_ex` | PROVED (`Qed`) | pure equality reasoning, no dependencies |
| `unf_Arr_auxK` | PROVED (`Defined`) | uses `hconvK` (depends on Admitted via `UIP`) |
| `τ_irrel_App_def` | PROVED (`Defined`) | **uses `τ_unique_type` (Parameter)** |

**Note:** The `τ_irrel_App_def` proof explicitly calls `τ_unique_type` to handle the case where the function term `M` has two different arrow types `Arr T U` and `Arr T' U'`.

---

## 6. Rocq/Coq Conversion Lemmas (`mltt-rocq/conv.v`)

### Admitted (2 lemmas)

| Lemma | Status |
|:---|:---|
| `convTxelim` | **Admitted** — elimination principle for type conversion |
| `convTxelim_refl` | **Admitted** — computation rule for `convTxelim` |

### PROVED but depend on Admitted lemmas

| Lemma | Status | Depends on Admitted? |
|:---|:---|:---|
| `f_convT` | PROVED (`Defined`) | **YES** (`convTxelim`) |
| `f_convT2` | PROVED (`Defined`) | **YES** (`convTxelim`) |
| `f_convT2_refl` | PROVED (`Qed`) | **YES** (`convTxelim_refl`) |
| `transport_trans` | PROVED (`Defined`) | **YES** (`convTxelim`) |
| `hconv_transport_l` | PROVED (`Defined`) | **YES** (via `transport_trans`) |
| `hconv_transport_r` | PROVED (`Defined`) | **YES** (via `transport_trans`) |
| `hconv_app` | PROVED (`Qed`) | **YES** (via `convTxelim`) |
| `hconvK` | PROVED (`Defined`) | **YES** (via `UIP` Parameter in `ctt.v`) |

### PROVED independently (no Admitted dependencies)

| Lemma | Status |
|:---|:---|
| `xsym_refl` | PROVED (`Defined`) |
| `xtrans_refl_r` | PROVED (`Defined`) |
| `xtrans_assoc` | PROVED (`Defined`) |
| `xtrans_inv_l` | PROVED (`Defined`) |
| `f_xEq` | PROVED (`Defined`) |
| `f_conv` | PROVED (`Defined`) |
| `f_conv2` | PROVED (`Defined`) |
| `transport_refl` | PROVED (`Qed`) |
| `conv_hconv` | PROVED (`Qed`) |
| `hconv_conv` | PROVED (`Qed`) |

---

## 7. Rocq/Coq Natural Numbers (`mltt-rocq/nat.v`)

**All declarations are ASSUMED (Parameters):**

| Declaration | Role |
|:---|:---|
| `Nat : Sort → Typ` | nat type former |
| `der_Nat` | typing rule for nat |
| `Zer`, `Suc` | nat term constructors |
| `der_Zer`, `der_Suc` | typing rules for nat constructors |
| `der_sort_Nat`, `der_sort_Succ` | sort computation lemmas |
| `τ_Nat`, `τ_Zer`, `τ_Suc` | translation of nat |
| `τ_T_irrel_Nat` | irrelevance for nat types |
| `τ_unique_Zer` | type-uniqueness instance for zero |
| `τ_irrel_Suc` | irrelevance for successor |

**One PROVED definition:** `τ_irrel_Suc_def` (`Defined`) — but it depends on `τ_irrel` (Parameter).

---

## 8. Rocq/Coq Cumulativity (`mltt-rocq/cumul.v`)

**Mostly ASSUMED (Parameters):**

| Declaration | Role |
|:---|:---|
| `Ssuc : Sort → Sort` | sort lifting |
| `der_type_lift`, `der_lift` | cumulativity rules |
| `der_sort_lift` | sort computation for lift |
| `τ_s_S` | translation of sort lifting |
| `τ_T_lift` | translation of lifted types |
| `τ_lift0` | translation of lifted terms |

**PROVED lemmas:**

| Lemma | Status | Dependencies |
|:---|:---|:---|
| `τ_lift0_def` | PROVED (`Defined`) | uses `τ_T_lift` (Parameter) |
| `τ_lift_def` | PROVED (`Defined`) | uses `τ_T_irrel` (Parameter), `τ_lift0_def` |

---

## 9. Lambdapi/Dedukti Target (`.lp` files)

### Overview

The Lambdapi target contains **no `admit`/`sorry`** in non-`Old/` files. The translation is defined via **rewrite rules** (`rule ... ↪ ...`), and the 2LTT model is built from symbols and rules.

### What Lambdapi checking DOES prove

If `lambdapi check` succeeds on the `.lp` files, it proves:

1. **Internal consistency of the target encoding**: the rewrite rules are well-typed; the translation never produces ill-typed target terms.
2. **Type correctness of the translation rules**: e.g., `rule τ_T $Γ $d ↪ τ $Γ $d` is accepted because both sides have the same type.
3. **The 2LTT model is well-formed**: `CTT/2LTT.lp`, `CTT/HEq.lp`, etc. define a coherent heterogeneous equality structure.

### What Lambdapi checking does NOT prove

1. **Soundness of the source theory**: Lambdapi only checks the target side. The source judgments are Parameters in Rocq — their consistency is not established.
2. **Completeness of the encoding**: The translation functions are partial; Lambdapi doesn't verify that every source derivation can be translated.
3. **That the source Parameters are consistent**: 131 Parameters and 2 Admitted lemmas exist in the Rocq source. The type-uniqueness lemma `τ_unique_type` is a Parameter.
4. **Metatheoretic properties of the source**: No proof of subject reduction, normalization, or canonicity for the source CTT.
5. **That the encoding preserves equality**: The `convert`/`convert_T` symbols in `Translation/Conversion.lp` are declared but their defining rules are trivial wrappers; no proof that they correctly capture source-level conversion.

### Key Lambdapi symbols

| Symbol | File | Role |
|:---|:---|:---|
| `τ_T`, `τ` | `Translation.lp` | type and term translation (rewrite rules) |
| `τ_eq`, `τ_eqT` | `Translation.lp` | equality translation |
| `τ_I`, `τ_F`, `τ_isOne` | `Translation.lp` | interval, face, isOne translation |
| `convert`, `convert_T`, `convertR` | `Translation/Conversion.lp` | conversion of translations |
| `tHconv`, `tH` | `CTT/HEq.lp` | heterogeneous equality for cubical conversion |
| `heq_refl`, `heq_trans`, `heq_sym` | `CTT/HEq.lp` | heterogeneous equality lemmas |
| `convtransp`, `convtransptrans` | `CTT/2LTT.lp` | transport along conversion |
| `convelim` | `CTT/2LTT.lp` | elimination for conversion |

---

## 10. Summary Status Table

| Component | File | Parameters | Proved | Admitted |
|:---|:---|:---:|:---:|:---:|
| Source judgments | `syntax.v` | 37 | 0 | 0 |
| Target model | `ctt.v` | 25+ | 11 | 0 |
| Translation | `trad.v` | 20+ | 6 | 0 |
| Arrow/App | `arrow.v` | 15+ | 5 | 0 |
| Conversion | `conv.v` | 0 | 18 | 2 |
| Nat | `nat.v` | 12+ | 1 | 0 |
| Cumulativity | `cumul.v` | 6+ | 2 | 0 |
| Lambdapi target | `.lp` files | N/A (symbols/rules) | N/A | 0 |

**Total Rocq Parameters:** 131
**Total Rocq Admitted:** 2 (`convTxelim`, `convTxelim_refl`)
**Total Rocq Proved lemmas:** see the per-file tables above; many depend on Parameters or Admitted lemmas

---

## 11. Critical Gaps

1. **`τ_unique_type` is a Parameter** — the type-uniqueness lemma, central to the translation's correctness, is assumed, not proved.
2. **`convTxelim` and `convTxelim_refl` are Admitted** — the elimination principles for type conversion are unproved.
3. **`UIP` is a Parameter in `ctt.v`** — proof-irrelevance for the external equality type is assumed.
4. **All source judgments in `syntax.v` are Parameters** — the source theory is an axiomatic specification with no inductive definition or consistency proof.
5. **No builds were run** — neither the Rocq side (no `.vo` files) nor the Lambdapi side (no `.lpo` files) has been verified to compile.

## 12. Model / Soundness / Completeness Assessment

- **Semantic model:** The target model (`ctt.v`) provides an interface ( Parameters for `T`, `eps`, `Pi`, `Nat`, external equality `xEq`, etc.) but no actual set-theoretic or domain-theoretic model is constructed. The model is axiomatized, not built.
- **Soundness:** Not established. The source theory's consistency depends on the Parameters in `syntax.v` being consistent, which is not proved. The translation's correctness depends on `τ_unique_type` (Parameter) and `convTxelim` (Admitted).
- **Completeness:** Not addressed. The translation is partial and no proof of adequacy (every source derivation translates) exists.
- **Subject reduction / normalization:** Not stated or proved for the source theory. The Lambdapi target has rewrite rules but no normalization proof.
