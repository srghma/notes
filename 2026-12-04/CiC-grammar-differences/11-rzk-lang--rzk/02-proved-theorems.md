# Proved Theorems and Verification Status — rzk

## Scope & Method

- **Repository:** `/home/srghma/projects/rzk`
- **Commit:** `64030b9d` (merge of PR #439, playground parse errors)
- **Date analyzed:** 2026-12-27
- **Method:** Source inspection via `git ls-files`, reading Haskell source files, `.rzk` test files, and documentation. No builds were run.

## Executive Summary

**`rzk` has NO repository-owned formal theorem development.** The repository contains:

- A Haskell implementation of a proof assistant for synthetic ∞-categories (Riehl–Shulman type theory with shapes)
- 430 `.rzk` files, all of which are **test cases** (`rzk/test/`), **benchmarks** (`bench/`), **playground examples** (`rzk-playground/`), or **documentation snippets** (`docs/`)
- **Zero** `.rzk` files containing formal mathematical developments (theorems with proofs)

The large formalizations mentioned in the README (sHoTT, yoneda) live in **separate repositories**:
- https://github.com/rzk-lang/sHoTT
- https://github.com/emilyriehl/yoneda

## Status Table

| Category | Status | Count / Location |
|----------|--------|------------------|
| Repository-owned formal theorems (`.rzk` with proofs) | **ABSENT** | 0 files |
| Test cases (`.rzk`) | N/A (test infrastructure) | 430 files in `rzk/test/`, `bench/`, `rzk-playground/` |
| Documentation examples (`.rzk.md`) | INTENDED (illustrative, not verified developments) | 21 in `docs/docs/en/` (44 across `docs/docs/en`, `docs/docs/ru`, and `rzk/test`) |
| `#postulate` / `#assume` axioms | ASSUMED | Used in test files and docs; no repository-owned postulates of substance |
| Haskell implementation | N/A (executable, not a formal development) | 85 `.hs` files |

## Headline Findings

### 1. No Formal Proofs in This Repository

The `rzk` repository is the **proof assistant implementation**, not a formalization library. All `.rzk` files are:

- **Test cases** (`rzk/test/typecheck/cases/`): Small snippets exercising typechecker features (modalities, lattice laws, RSTT fragment checks, etc.). These are not mathematical theorems — they are typechecking tests.
- **Benchmarks** (`bench/testdata/`): `church-64.rzk`, `church-128.rzk` — Church numeral computations for performance testing.
- **Documentation examples** (`docs/docs/en/`): Illustrative snippets in `.rzk.md` files (e.g., `recId.rzk.md`, `hurkens.rzk.md`).
- **Playground examples** (`rzk-playground/`): Editor/IDE examples.

### 2. Where the Real Formal Developments Live

The README and docs reference large formalizations in **external repositories**:

| Project | URL | Description |
|---------|-----|-------------|
| **sHoTT** | https://github.com/rzk-lang/sHoTT | Simplicial HoTT formalization; largest development |
| **yoneda** | https://github.com/emilyriehl/yoneda | Formalization of the ∞-categorical Yoneda lemma (Riehl) |
| **sHoTT `diruniv` branch** | https://github.com/LIshy2/sHoTT/tree/diruniv | Directed univalence / Triangulated Type Theory with modalities |

These are **not part of** the `rzk` repository being analyzed.

### 3. Interval Structure: Distributive Lattice (Not de Morgan, Not Purely Cartesian)

The cube/tope layer has two built-in interval cubes:

| Cube | Points | Order | Lattice Structure |
|------|--------|-------|-------------------|
| `2` (directed interval) | `0_2`, `1_2` | **Total order** with `≤` | Bounded distributive lattice with `sup`/`inf` |
| `𝕀` (II, Dedekind cubical) | `0_I`, `1_I` | **No total order** | Bounded distributive lattice with `sup`/`inf` |

**Key structural facts:**

- Both `2` and `𝕀` are **bounded distributive lattices** (documented in `docs/docs/en/reference/cube-layer.rzk.md`)
- The `2` cube has a **total order** (`t <= s` tope), making it **directed**
- The `𝕀` cube has **no total order** — it is the "sound place" for certain modalities (see modalities doc)
- The lattice operations `sup` (join, `⊔`) and `inf` (meet, `⊓`) are available on both
- **Distributivity holds**: `inf a (sup b c) === sup (inf a b) (inf a c)` and dually — verified in `rzk/test/typecheck/cases/happy-lattice.rzk`
- **This is NOT a de Morgan structure**: There is no involution/negation on the interval points themselves (the `flip`/`unflip` and `inv`/`uninv` operators are for the `op` modality, reversing orientation, not De Morgan negation)
- **This is NOT purely cartesian**: The presence of `sup`/`inf` lattice operations and the `≤` order goes beyond cartesian cubes

The structure is best described as: **directed interval `2` with total order + Dedekind cubical interval `𝕀` without total order, both as bounded distributive lattices.**

### 4. Axioms and Assumptions

The `#postulate` and `#assume` commands introduce unproven assumptions:

- `#postulate <name> : <type>` — introduces an axiom without proof
- `#assume <name> : <type>` — equivalent to postulate (declares a variable)

In the `rzk` repository itself, these appear only in:
- Test files for the typechecker's RSTT fragment checking (e.g., `warn-rstt-shape-dependency.rzk`)
- Documentation examples (e.g., `define-postulate.rzk.md` showing `DNE` as a hypothetical postulate)

**No repository-owned formal development relies on postulates.**

### 5. Known Consistency Limitation: Hurkens's Paradox

The documentation (`docs/docs/en/reference/limitations/hurkens.rzk.md`) records that `rzk` is **inconsistent** when type-in-type (`U : U`) is allowed:

- A formalization of Hurkens's paradox constructs a term of `(A : U) → A` without postulates or holes
- The `--rstt-safe=error` mode rejects this via schematic kind checking
- This is a **known limitation**, not a bug — the RSTT fragment is designed to exclude such constructs

### 6. RSTT-Safe Fragment

The `Rzk.TypeCheck.Fragment.RSTT` module implements checks for the **Riehl–Shulman Type Theory (RSTT)** fragment:

- Rejects modal constructs, inductive types, auxiliary intervals (`𝕀`), and other features outside the RS17 paper
- Checks shape dependencies (no outer cube points in shape domains)
- Checks free-standing restrictions (restrictions must be on shape-Π codomains)
- This is a **static check**, not a kernel verification

## Assumptions / Gaps

| Item | Status | Location |
|------|--------|----------|
| `#postulate` / `#assume` mechanism | ASSUMED (by design) | `rzk/src/Language/Rzk/Syntax/Abs.hs` (lines 56-57) |
| Type-in-type inconsistency (Hurkens) | Known limitation | `docs/docs/en/reference/limitations/hurkens.rzk.md` |
| Tope solver correctness | Not formally verified | `rzk/src/Rzk/Check/Topes.hs` (Haskell implementation) |
| NbE conversion checker correctness | Not formally verified | `rzk/src/Rzk/Check/Conversion.hs` (Haskell implementation) |
| RSTT fragment soundness | Not formally verified | `rzk/src/Rzk/TypeCheck/Fragment/RSTT.hs` (Haskell implementation) |

## Model / Soundness / Completeness Assessment

### Consistency
- **UNKNOWN for the full system**: The type-in-type fragment is inconsistent (Hurkens).
- **RSTT-safe fragment**: Designed to be consistent, but **not formally proven** — the checks are heuristic Haskell code, not a verified kernel.

### Soundness
- **NOT formally verified**: The Haskell implementation has no machine-checked correctness proof.
- The NbE converter, tope solver, and RSTT fragment checker are all **executable Haskell**, not formally verified.

### Completeness
- **NOT formally verified**: No completeness proof for the typechecker exists.
- The NbE converter is **intentionally incomplete** (graceful degradation via `VAbort`).

### Subject Reduction / Normalization
- **NOT formally verified**: No proofs of subject reduction or normalization exist for the rzk type theory as implemented.
- The NbE approach assumes normalization but does not prove it.

### Semantic / Set-Theoretic Model
- **No model exists** in this repository. The Riehl–Shulman paper provides a simplicial-set model for the type theory, but rzk does not formalize or verify this model.

## Conclusion

**`rzk` is a proof assistant implementation, not a formal development.** It contains zero repository-owned theorems with proofs. The `.rzk` files are test cases and documentation examples. The actual formal mathematics (sHoTT, yoneda) lives in separate repositories. The Haskell implementation itself has no formally verified correctness properties.

For the shape/tope interval structure: **bounded distributive lattices** with a directed total order on `2` and no total order on `𝕀` — **not de Morgan, not purely cartesian**.

---

*Note: `rzk-lean-core` is a separate Lean project. It has now been analyzed independently; see [20-higher-category-formalization--rzk-lean-core/01-index.md](../20-higher-category-formalization--rzk-lean-core/01-index.md) and its `02-proved-theorems.md`.*
