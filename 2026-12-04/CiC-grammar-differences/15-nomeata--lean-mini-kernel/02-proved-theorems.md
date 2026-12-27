# Proved Theorems and Verification Status: lean-mini-kernel

**Repository:** `nomeata/lean-mini-kernel`
**Commit analyzed:** `3a88e8c` ("Reject undeclared universe level parameters")
**Toolchain:** `leanprover/lean4:v4.28.0`
**Analysis method:** Source inspection only. No builds were run.

---

## Scope & Method

This repository is a **minimal, educational implementation** of the Lean 4 type checker kernel, written in Lean 4. The core kernel logic lives in a single file (`MiniKernel/Kernel.lean`, 850 lines). The repository contains **2,011 lines** of Lean code across 8 `.lean` files (2,008 lines excluding the 3-line `mini-kernel.lean` stub).

**Critical finding:** The repository contains **NO formal proofs about the kernel itself** — no soundness, no type safety, no subject reduction, no completeness, no normalization. The only formal proofs in the entire repository are in `MiniKernel/LevelProofs.lean` (474 lines), and they concern **only the universe level inequality procedure** (`Level.le`), not the type checker.

All kernel functions (`whnf`, `inferType`, `assertIsDefEqImpl`, `Environment.add`, etc.) are `partial def` — executable Lean code with no accompanying correctness theorems.

---

## Status Table

| Category | Status | Location |
|----------|--------|----------|
| Kernel soundness (type checker) | **ABSENT** | No theorems in `Kernel.lean` |
| Type safety / subject reduction | **ABSENT** | No theorems in `Kernel.lean` |
| Completeness of type checking | **ABSENT** | No theorems in `Kernel.lean` |
| Normalization | **ABSENT** | No theorems in `Kernel.lean` |
| Semantic/set-theoretic model | **ABSENT** | No model constructed |
| Universe level inequality correctness | **PROVED** | `LevelProofs.lean:173` (`Level.le_correct`) |
| Universe level inequality completeness | **PROVED (negative)** | `LevelProofs.lean:246` (`Level.le_incompleteness`) |
| Level evaluation monotonicity | **PROVED** | `LevelProofs.lean:148` (`Level.eval_mono`) |
| Level simplification correctness | **PROVED** | `LevelProofs.lean:158` (`Level.simplify_correct`) |
| `imax` smart constructor correctness | **PROVED** | `LevelProofs.lean:152` (`Level.mkIMax_correct`) |
| `elimIMax` correctness | **PROVED** | `LevelProofs.lean:155` (`Level.elimIMax_correct`) |
| `Level.le_complete` (attempted) | **ASSUMED** | `LevelProofs.lean:433-474` — commented out, contains 5 `sorry` |
| `sorry` / `axiom` / `admit` in active code | **NONE** | All 5 `sorry` occurrences are inside a block comment |

---

## Headline Proved Results

All proved theorems are in `MiniKernel/LevelProofs.lean` and concern **universe level arithmetic only**. They do **not** speak to the soundness of the type checker.

### 1. `Level.le_correct` — Correctness (soundness) of level inequality
**File:** `MiniKernel/LevelProofs.lean:173`
```lean
theorem Level.le_correct (ctx : Name → Nat) (l1 l2 : Level) balance :
    l1.le l2 balance = true → l1.eval ctx ≤ l2.eval ctx + balance
```
If the (partial, well-founded) level comparison procedure returns `true`, then the semantic inequality holds under every evaluation context. This is the **only soundness result** in the repository, and it is restricted to universe levels.

### 2. `Level.le_incompleteness` — Incompleteness of level inequality
**File:** `MiniKernel/LevelProofs.lean:246`
```lean
theorem Level.le_incompleteness (p : Name) :
    let l1 := (Level.param p).succ
    let l2 := (Level.zero.succ).max (.imax ((Level.param p).succ) (.param p))
    (∀ ctx, l1.eval ctx ≤ l2.eval ctx) ∧ l1.le l2 = false
```
Provides an explicit counterexample: there exist levels where the semantic inequality holds for all contexts, yet `Level.le` returns `false`. This **proves the procedure is incomplete**.

### 3. `Level.eval_mono` — Monotonicity of level evaluation
**File:** `MiniKernel/LevelProofs.lean:148`
```lean
theorem Level.eval_mono (ctx1 ctx2 : Name → Nat) (l : Level)
    (hmono : ∀ n, ctx1 n ≤ ctx2 n) : l.eval ctx1 ≤ l.eval ctx2
```

### 4. `Level.simplify_correct` — Simplification preserves semantics
**File:** `MiniKernel/LevelProofs.lean:158`
```lean
@[simp] theorem Level.simplify_correct (ctx : Name → Nat) (l : Level) :
    l.simplify.eval ctx = l.eval ctx
```

### 5. `Level.mkIMax_correct` — Smart `imax` constructor preserves semantics
**File:** `MiniKernel/LevelProofs.lean:152`
```lean
@[grind =] theorem Level.mkIMax_correct (ctx : Name → Nat) (l1 l2 : Level) :
    (mkIMax l1 l2).eval ctx = (Level.imax l1 l2).eval ctx
```

### 6. `Level.elimIMax_correct` — `elimIMax` preserves semantics
**File:** `MiniKernel/LevelProofs.lean:155`
```lean
@[simp] theorem Level.elimIMax_correct (ctx : Name → Nat) (l : Level) :
    l.elimIMax.eval ctx = l.eval ctx
```

### Supporting lemmas (non-exhaustive)
- `Level.countIMax_elimIMax` (line 68), `Level.countIMax_substOneLevel` (line 72) — termination metric lemmas
- `Level.substOneLevel_imax` (line 78), `Level.substOneLevel_param_self` (line 80) — substitution lemmas
- `Level.NF.mkIMax` (line 133), `Level.NF.simplify` (line 136) — normal form lemmas
- `Level.substOneLevel_eval'` (line 161), `Level.substOneLevel_eval` (line 168) — substitution/eval interaction
- `Level.forall_zero_le_eval` (line 261), `Level.coeff_le_eval_none` (line 285), `Level.coeff_some_eval` (line 289), `Level.coeff_le_eval_some` (line 349), `Level.forall_param_le_eval` (line 363), `max_is_wrong` (line 397), `Level.forall_param_le_eval'` (line 419) — lemmas from the incomplete completeness investigation

---

## Assumptions / Gaps

### Commented-out incomplete proof
**File:** `MiniKernel/LevelProofs.lean:432-474`

The theorem `Level.le_complete` (attempted completeness of `Level.le`) is **entirely commented out** within a `/- ... -/` block. It contains 5 `sorry` placeholders. The author's own comment notes: *"This is where the proof falls apart"* (line 456, in the `param le max` case). This confirms the incompleteness result from `Level.le_incompleteness`.

### No `sorry` in active code
All 5 `sorry` occurrences in the repository are inside the block comment (lines 446, 448, 450, 452, 456). There are **no `sorry`, `axiom`, `admit`, `conjecture`, `hypothesis`, or `Parameter` declarations in active (non-commented) code**. The kernel itself uses `partial def` throughout, which means Lean's termination checker is bypassed — but this is an implementation detail, not a logical gap in a proof.

---

## README Caveats Verification

The README's claims were verified against the source:

### "Deliberately omitted checks" — **CONFIRMED**

1. **Proof irrelevance** (`Kernel.lean`, `assertIsDefEqImpl` at line 492; the `isPropOrUnit (← inferType e1)` check is at lines 494-495): The kernel checks `isPropOrUnit (← inferType e1)` and returns `()` immediately if true, **without verifying that both compared terms actually have `Prop` type**. It only checks that the inferred types are definitionally equal.

2. **Projection type-checking** (`Kernel.lean`, `inferProj` at line 349): The kernel does **not fully verify that the major premise has the expected inductive type**. The comment at line 356 notes: *"Unclear if this can be happen, if `e` is well-typed"* — acknowledging the gap.

### "What's intentionally missing" — **CONFIRMED**

1. **Mutual inductives**: Parser rejects them (`Parser.lean`: `if allIdxs.size > 1 then fail "Mutual inductive ... not supported"`)
2. **Nested inductives**: Parser rejects them (`Parser.lean`: `if numNested > 0 then fail "Nested inductive ... not supported"`)
3. **String literal reduction**: `strLit` has no reduction rules in `whnf`
4. **Large `Nat` literal reduction**: Parser rejects literals > 10 (`Parser.lean`: `if natVal > 10 then fail`); `whnf` also throws for `n > 10` (`Kernel.lean`)
5. **Lazy unfolding**: No reduction hints (`reducible`/`irreducible`) are implemented

---

## Model / Soundness / Completeness Assessment

| Property | Status | Notes |
|----------|--------|-------|
| **Consistency** | Not established | No formal proof; relies on the official Lean kernel to check the Lean code itself |
| **Soundness** (of type checker) | **NOT PROVED** | No theorem about `inferType`/`whnf`/`assertIsDefEq` correctness |
| **Type safety** | **NOT PROVED** | No subject reduction or preservation theorem |
| **Completeness** | **NOT PROVED** (and known incomplete for levels) | `Level.le_incompleteness` proves the level procedure is incomplete; `Level.le_complete` was abandoned |
| **Normalization** | **NOT PROVED** | No strong/weak normalization theorem |
| **Semantic model** | **ABSENT** | No set-theoretic or denotational model of the type theory is constructed |
| **Level inequality soundness** | **PROVED** | `Level.le_correct` |
| **Level inequality completeness** | **DISPROVED** | `Level.le_incompleteness` |

---

## Conclusion

`lean-mini-kernel` is an **executable educational kernel with zero formal verification of the type checker itself**. The only formal proofs in the repository concern universe level inequality — a small, self-contained arithmetic procedure — and even there, completeness was investigated and **disproved**. The README's caveats about omitted checks (proof irrelevance, projection type-checking) are accurate and represent genuine, acknowledged soundness risks that are **not formally analyzed** anywhere in the repository.

There is **no repository-owned formal theorem development** about the kernel's soundness, type safety, subject reduction, normalization, or completeness. Any claim that the kernel "should be sound" (README) is an **intended property**, not a proved one.
