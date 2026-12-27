# Proved Theorems and Verification Status — Narya

## Scope & Method

- **Repository**: `/home/srghma/projects/narya`
- **HEAD commit**: `88b315b2` (Merge pull request #274 from gwaithimirdain/too-many-commands)
- **Method**: Source inspection via `git ls-files` and direct file reading. No builds were run; no kernel check was performed. All status assignments are based on reading the source code at the commit hash above.
- **Key distinction**: Narya is an **OCaml proof assistant** (the implementation). The `.ny` files in `lib/hott/` are **formal developments written in the Narya language itself**, checked by the Narya typechecker (self-hosted). The OCaml kernel (typechecker, NBE, etc.) is **not formally verified** — it relies on OCaml's type system (GADTs, phantom types) for compile-time guarantees, but there is no formal proof of the kernel's correctness.

---

## Status Summary

| Category | Status | Count / Location |
|----------|--------|------------------|
| OCaml kernel (typechecker, NBE, readback, equality) | **ABSENT** (no formal verification) | `lib/core/`, `lib/dim/`, `lib/modal/`, `lib/parser/`, `lib/top/` — all OCaml, no .ny counterpart |
| Dimension/face category theory (semicartesian cube category) | **ABSENT** (implemented in OCaml, not formally verified) | `lib/dim/*.ml` |
| `isFibrant` codata type definition | **PROVED** (definitional, checked by Narya) | `lib/hott/isfibrant.ny:1` |
| `glue` type definition (univalence glue) | **PROVED** (definitional, checked by Narya) | `lib/hott/visible.ny:2` |
| `eq`, `eq.trr`, `eq.trr2` (Martin-Löf equality + transport) | **PROVED** | `lib/hott/fibrancy.ny:2,4,9` |
| `rtr` (retraction structure) | **PROVED** (definitional) | `lib/hott/fibrancy.ny:16` |
| `Id_eq`, `Id_rtr` (equality/retraction on Id types) | **PROVED** | `lib/hott/fibrancy.ny:21,33` |
| `fib_rtr` (fibrancy of retractions) | **PROVED** | `lib/hott/fibrancy.ny:51` |
| `Σ`, `isContr`, `is11` (contractibility, 1-1 correspondence) | **PROVED** (definitional) | `lib/hott/fibrancy.ny:67,69,73` |
| `is11_Id` (1-1 correspondence on identity types — "the real work of univalence") | **PROVED** | `lib/hott/fibrancy.ny:78` |
| `glue_is11` (1-1 correspondence from glue arguments) | **PROVED** | `lib/hott/fibrancy.ny:142` |
| `rtr_comp` (composition of retractions) | **PROVED** | `lib/hott/fibrancy.ny:160` |
| `fib_any` (every type is fibrant, intrinsically) | **PROVED** | `lib/hott/fibrancy.ny:169` |
| `pre_univalence` (pre-univalence principle) | **PROVED** | `lib/hott/fibrancy.ny:178` |
| `glue_rtr`, `fib_glue` (fibrancy of glue types) | **PROVED** | `lib/hott/fibrancy.ny:226,239` |
| Test-file axioms (e.g. `cnatfunext`) | **ASSUMED** | 160 test `.ny` files use `axiom` |
| Test-file holes (`?`) | **ASSUMED** (treated as axioms until solved) | Various test files |

---

## Repository-Owned Formal Developments (`.ny` files in `lib/hott/`)

These three files (310 lines total) are the **only repository-owned formal developments** in the Narya language. They are compiled into `.nyb` blobs embedded in the OCaml via `[%blob ...]` (see `lib/hott/hott.ml`) and loaded at type-theory installation time (see `lib/hott/bootstrap.ml`).

### `lib/hott/isfibrant.ny` (7 lines)

Defines `isFibrant : Type → Type` as a **codata** type with five fields:
- `.trr.e` : `A.0 → A.1` (right-to-right transposition)
- `.liftr.e` : lifting on the right
- `.trl.e` : `A.1 → A.0` (left-to-left transposition)
- `.liftl.e` : lifting on the left
- `.ide.e` : fibrancy of identity types

**Status**: PROVED (definitional — it is a type definition, checked by the Narya typechecker).

### `lib/hott/visible.ny` (12 lines)

Defines `glue` — a **glue type** for univalence. Given types `A`, `B`, a correspondence `R : A → B → Type`, and contraction data (`trr`, `liftr`, `utrr`, `uliftr`, `trl`, `liftl`, `utrl`, `uliftl`), produces `Id Type A B` (an identification of types).

**Status**: PROVED (definitional).

### `lib/hott/fibrancy.ny` (291 lines)

The main formal development. Contains 17 definitions, all complete (no holes, no axioms, no `sorry`).

**Headline results** (all PROVED, checked by the Narya typechecker):

| Definition | Line | Description |
|------------|------|-------------|
| `eq` | 2 | Martin-Löf equality type (inductive, with `rfl.` constructor) |
| `eq.trr` | 4 | Transport along equality |
| `eq.trr2` | 9 | Binary transport |
| `rtr` | 16 | Retraction structure (to/fro/to_fro) |
| `Id_eq` | 21 | Equality of identity-type instantiations |
| `Id_rtr` | 33 | Retraction induced on identity types |
| `fib_rtr` | 51 | Fibrancy of a retraction target |
| `Σ` | 67 | Sigma types (definitional) |
| `isContr` | 69 | Contractibility |
| `is11` | 73 | 1-1 correspondence (both directions contractible) |
| `is11_Id` | 78 | **1-1 correspondence on identity types** — described in comments as "where the real work of univalence lies" |
| `glue_is11` | 142 | The 1-1 correspondence given by glue arguments |
| `rtr_comp` | 160 | Composition of retractions |
| `fib_any` | 169 | Every type is fibrant (intrinsic fibrancy, by recursion on the type structure) |
| `pre_univalence` | 178 | Pre-univalence: constructs `Id isFibrant G (fib_any A) (fib_any B)` from a 1-1 correspondence and retractions |
| `glue_rtr` | 226 | Retraction for glue types |
| `fib_glue` | 239 | Fibrancy of glue types |

**No holes, axioms, or `sorry`** appear in any of the three `lib/hott/*.ny` files.

---

## Interval / Face Structure: Semicartesian (NOT de Morgan)

Per `lib/dim/README.md`:

> "As of May 5, 2024, this category is the **n-ary semicartesian cube category**, with arity specified by the user on the command-line."

Key characteristics:

1. **Semicartesian, not de Morgan**: The interval has **no reversal/symmetry operator** (no `negate`, no de Morgan law). The "symmetry" mentioned in the code (`lib/dim/dim.ml`, `lib/core/act.ml`) refers to **permuting dimensions** (swapping generators in a dimension word), NOT reversing the interval.

2. **Faces are order-preserving**: Strict faces (`lib/dim/sface.ml`) are order-preserving partial maps with endpoint indices. General faces (`lib/dim/face.ml`) are a strict face composed with a permutation (`Face : ('m, 'n) sface * ('k, 'm) perm -> ('k, 'n) face`).

3. **Variable arity**: Each direction has an arity (number of endpoints). The static HOTT direction has arity 2 (`Dir.hott_len : (hott, N.two) len`). User-declared parametricity directions can have any arity, including **0** (no endpoints).

4. **Degeneracies**: `Mid` constructor in strict faces represents degeneracy (the "middle" / no-endpoint case).

5. **No de Morgan structure found**: A search for `negate`, `reverse`, `flip`, `invol`, `de.morgan` across `lib/` found no interval-reversal operator. The category is **semicartesian** (faces + degeneracies + permutations), not a de Morgan algebra.

---

## OCaml Implementation (NOT Formally Verified)

The following are implemented in **OCaml** with no formal verification:

- **Core typechecker & NBE** (`lib/core/`): `check.ml`, `norm.ml`, `readback.ml`, `equal.ml`, `constr.ml`, `value.ml`, `term.ml`
- **Dimension theory** (`lib/dim/`): All 20+ `.ml` files implementing the semicartesian cube category
- **Modal type theory** (`lib/modal/`): All `.ml` files
- **Parser** (`lib/parser/`), **Top-level** (`lib/top/`), **Utilities** (`lib/util/`)

These use OCaml's type system (GADTs, phantom types, indexed types) for **compile-time guarantees** (e.g., intrinsically well-scoped terms via `Tctx`), but there is **no formal proof** that the implementation correctly formalizes the intended type theory. The README explicitly states:

> "Narya is eventually intended to be a proof assistant implementing Multi-Modal, Multi-Directional, Higher/Parametric/Displayed Observational Type Theory, but **a formal type theory combining all those adjectives has not yet been specified**."

---

## Assumptions & Gaps

1. **Test-file axioms**: 160 test `.ny` files use `axiom` declarations (e.g., `cnatfunext` in `test/black/churchnat_uniqueness.t/churchnat_uniqueness.ny`). These are **ASSUMED**, not proved. They are test files, not library developments.

2. **Test-file holes**: Narya holes (`?`) are treated as axioms until solved (per `docs/source/interactive.rst`). Many test files contain unsolved holes.

3. **No metatheory**: There is no formal proof of:
   - Consistency of the type theory
   - Soundness of the typechecker
   - Completeness of the typechecker
   - Subject reduction
   - Normalization (the NBE algorithm is implemented but not formally proven to normalize)
   - Existence of a semantic/set-theoretic model

4. **Bootstrap trust**: The `.ny` developments in `lib/hott/` are checked by the Narya typechecker, which is itself OCaml code. The bootstrap mechanism (`lib/hott/bootstrap.ml`) compiles these `.ny` files into blobs at installation time — the correctness of this process depends on the OCaml implementation being correct.

---

## Model / Soundness / Completeness Assessment

| Property | Status | Notes |
|----------|--------|-------|
| **Consistency** | ABSENT | No formal proof |
| **Soundness** (of typechecker) | ABSENT | No formal proof that typechecked terms are well-typed in the intended theory |
| **Completeness** | ABSENT | No formal proof |
| **Subject reduction** | ABSENT | No formal proof |
| **Normalization** | ABSENT | NBE is implemented in OCaml (`lib/core/norm.ml`) but not formally proven to terminate/normalize |
| **Semantic model** | ABSENT | No set-theoretic or other model constructed |
| **Formal .ny developments** | PROVED (within Narya) | The `lib/hott/*.ny` files are checked by the Narya typechecker itself; their correctness is relative to the OCaml implementation |

---

## Non-Exhaustive List of Test-File Proofs

The `test/` directory contains 289 `.ny` files (cram tests). These are **not** repository-owned library developments but test cases. Notable examples include:

- `test/black/churchnat_uniqueness.t/churchnat_uniqueness.ny` — Church-encoded natural numbers uniqueness from parametricity (uses `axiom cnatfunext` — **ASSUMED**)
- Various `test/black/bugs.t/` files — regression tests for specific bugs
- Various `test/black/direction-fibrancy.t/` files — fibrancy tests for glue types

These are tests of the implementation, not formal library developments.
