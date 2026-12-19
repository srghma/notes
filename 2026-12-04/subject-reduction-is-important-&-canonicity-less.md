https://x.com/thinkingheights/status/2134303431523508358


<details>

<summary>cubical tt is better than quot?</summary>


> https://www.cs.cmu.edu/~rwh/papers/uniform/uniform.pdf - what is this paper ? is it important? was it used to add --cubical to agda or this paper was released after or before or during? does agda implement this paper or

Broadly speaking, modern cubical type theories split into two major families:
1. De Morgan cubical type theory — pioneered by CCHM (Cohen, Coquand, Huber, Mörtberg, 2015/2018) (agda is using it).
2. Cartesian cubical type theory — solidified by this paper (often cited as ABCHFL), building on earlier work by Angiuli, Harper, Favonia, Brunerie, Licata, and Coquand.

CCHM https://arxiv.org/abs/1611.02108 (2015)
CHM https://arxiv.org/abs/1802.01170 (2018)

> were cartesian cubes added to agda now?

**No**—Cartesian cubes have not been added to Agda.

Even in the latest versions (Agda 2.9.0 and the 2.10.0 documentation), Cubical Agda still exclusively implements the **De Morgan** variant based on CCHM + CHM (`i0`, `i1`, `∧`, `∨`, `~`, with `transp` and `hcomp`), with no support for Cartesian diagonal cofibrations (`i = j`).

### What the new `--cubical=...` variants in Agda 2.9.0 are
If you have seen references to different "flavors" or "variants" of Cubical Agda added in Agda 2.9.0, those are **not** different cube categories—they are all still **De Morgan** cubical type theory, differing only in Glue types and erasure:

* `--cubical` / `--cubical=full` — standard Cubical Agda
* `--cubical=erased` (formerly `--erased-cubical`) — Glue types restricted to erased contexts
* `--cubical=no-glue` (new in 2.9.0) — keeps the De Morgan interval, `transp`, and `hcomp`, but disables `Glue` types so it can be combined safely with UIP/K
* `--cubical=compatible` (formerly `--cubical-compatible`) — generates internal cubical support code so non-cubical modules can be imported into cubical ones

### Why Agda hasn't added Cartesian cubes
Supporting Cartesian cubes alongside De Morgan cubes would require a fundamentally different interval, cofibration language (diagonals instead of connections/reversals), and Kan composition primitives (`com`/`coe` instead of `transp`/`hcomp`), which would split the core kernel and be incompatible with the existing `agda/cubical` ecosystem.

If you want to actually program in **Cartesian** cubical type theory, the dedicated proof assistants for it are **`redtt`** and **`cooltt`**.

</details>

---------------

TODO:

1. [zulip on why subject reduction is important](https://leanprover-community.github.io/archive/stream/113488-general/topic/What.20is.20the.20subject.20reduction.20debate.3F.html)

2. [Pierre diss on lean](https://github.com/rocq-prover/rocq/issues/10871#issuecomment-540452626)

-----


<details>

<summary>lean - canonicity bug</summary>

```lean
-- Canonicity breaks under `#reduce` with `propext` !!!!
theorem by_propext_not_by_refl : True = (True ∨ False) :=
  propext ⟨fun h => Or.inl h, fun _ => trivial⟩

--- HOW CUBICAL FIXES IT:
--- **Cubical Type Theory (CuTT) / Cubical Agda:** Even `propext` follows from univalence on mere propositions (`isProp`), and transporting (`coe`/`transp`) across univalence **does** have a computation rule—so `stuckByPropext` actually computes to `0` in the kernel too.

def stuckByPropext : Nat :=
  @Eq.rec Prop True (fun _ _ => Nat) 0 (True ∨ False) by_propext_not_by_refl

#print axioms stuckByPropext   -- [propext]
#reduce stuckByPropext         -- stuck: Eq.rec ... not_refl (not `0`)
#eval stuckByPropext           -- 0 (proofs erased at runtime)

-- >>> HOW LEAN HANDLES IT IN PRACTICE (prove `=` instead of `rfl`):
-- `rfl` fails because `stuckByPropext` does not reduce to `0`:
-- example : stuckByPropext = 0 := rfl

theorem eq_rec_const {α : Sort _} {a b : α} {β : Sort _} (x : β) (h : a = b) :
    @Eq.rec α a (fun _ _ => β) x b h = x := by
  cases h
  rfl

theorem stuckByPropext_eq : stuckByPropext = 0 :=
  eq_rec_const 0 by_propext_not_by_refl


-- Canonicity breaks under `#reduce` with `Quot.sound` !!!!
def r (_ _ : Bool) : Prop := True
def Q : Type := Quot r

def q1 : Q := Quot.mk r true
def q2 : Q := Quot.mk r false

theorem q1_eq_q2 : q1 = q2 :=
  Quot.sound trivial

def qToNat : Q → Nat :=
  Quot.lift (fun _ => 0) (fun _ _ _ => rfl)

#reduce qToNat q1              -- 0 (no `Quot.sound`, reduces cleanly)

def stuckByQuot : Nat :=
  qToNat (@Eq.rec Q q1 (fun _ _ => Q) q1 q2 q1_eq_q2)

#print axioms stuckByQuot
#reduce stuckByQuot
#eval stuckByQuot

-- >>> HOW LEAN HANDLES IT IN PRACTICE:
-- `rfl` fails because `stuckByQuot` is stuck on `q1_eq_q2`:
-- example : stuckByQuot = 0 := rfl

-- Way 1: rewrite away the stuck `Eq.rec`, then `qToNat q1` reduces by `rfl`:
theorem stuckByQuot_eq : stuckByQuot = 0 := by
  unfold stuckByQuot
  rw [eq_rec_const]
  rfl

-- Way 2: quotient induction (`Quot.ind`) proves it for *any* `q : Q`,
-- ignoring whatever stuck equality proof sits inside `q`:
theorem qToNat_eq_zero (q : Q) : qToNat q = 0 :=
  Quot.ind (fun _ => rfl) q

theorem stuckByQuot_eq' : stuckByQuot = 0 :=
  qToNat_eq_zero _

-- Using those propositional `=` proofs in downstream theorems:
example : stuckByPropext + stuckByQuot = 0 := by
  simp [stuckByPropext_eq, stuckByQuot_eq]


-- 1c. With `Classical.choice`, even `#eval` refuses to run it
noncomputable def stuckByChoice : Nat :=
  Classical.choice ⟨0⟩

#print axioms stuckByChoice
#reduce stuckByChoice
-- #eval stuckByChoice

-- >>> HOW LEAN HANDLES IT IN PRACTICE:
-- You CANNOT prove `stuckByChoice = 0`, because `Nonempty Nat : Prop` is
-- proof-irrelevant (`⟨0⟩` and `⟨42⟩` are definitionally equal):
theorem choice_indistinguishable :
    Classical.choice ⟨(0 : Nat)⟩ = Classical.choice ⟨(42 : Nat)⟩ :=
  rfl

-- Instead, use `Classical.choose` on an `∃`, and recover its property via `choose_spec`:
noncomputable def choiceZero : Nat :=
  Classical.choose (⟨0, rfl⟩ : ∃ n : Nat, n = 0)

theorem choiceZero_eq : choiceZero = 0 :=
  Classical.choose_spec (⟨0, rfl⟩ : ∃ n : Nat, n = 0)
```
</details>

<details>

<summary>lean - subject reduction bug</summary>

```lean
TODO
```
</details>

---------

<details>
<summary>

> eli5 canonicity vs subject reduction problem.

what is the difference btw too?

 how to identify when looking on coq or lean code?
</summary>

### 1. ELI5: Canonicity vs. Subject Reduction

#### **Canonicity** — *"Every closed calculation finishes at an actual answer"*
* **ELI5:** Imagine typing `2 + 2` into a calculator (a **closed** expression—no unknown `x` or `y`). You expect it to print `4`, not stop half-way and print `"2 + 2"` or `"0 + (proof that cats = dogs)"`.
* **In type theory:** If you write a **closed** program of type `Nat` or `Bool` (no free variables), running the kernel's evaluator (`#reduce` in Lean, `Eval compute` in Coq) should eventually produce a **concrete constructor** (`0`, `Nat.succ ...`, `true`, `false`).
* **Why `Quot` breaks it:** `Quot.sound` is an **axiom**—it proves `q1 = q2` without giving any computation rule. If you build a `Nat` by transporting (`Eq.rec` / `cast` / `match`) across `Quot.sound`, the evaluator waits forever for that equality proof to simplify to `Eq.refl` so it can step forward, and **gets stuck**.
* *(Note: Breaking canonicity does **not** make the logic unsound/inconsistent! At runtime Lean's `#eval` erases proofs and still outputs `0`; it just means the kernel's `#reduce` cannot compute through axioms.)*

#### **Subject Reduction** — *"Simplifying a valid program keeps it valid at the same type"*
* **ELI5:** Suppose you write `(2 + 3) + 1`, and the teacher agrees it is a valid `Nat`. Then you simplify `2 + 3` to `5` and hand in `5 + 1`. If the teacher suddenly says *"Type error! `5 + 1` is invalid!"*—your grading system has lost **subject reduction**.
* **In type theory (Type Preservation):** If a term `t` is accepted at type `T`, and `t` takes one computation step `t ⇝ t'` (e.g. substituting a function argument `(fun x => body) arg ⇝ body[arg/x]` or unfolding a definition), then `t'` **must still be accepted at type `T`**.
* **Why it can break:** Usually because the kernel's definitional equality (`≡`) is **not transitive** (`A ≡ B` and `B ≡ C` pass, yet `A ≡ C` fails):
  * A wrapped term `(fun x : B => x) proof_of_C` passes at type `A` because `B` acts as a stepping stone (`C ≡ B` on input, `B ≡ A` on output).
  * Doing one β-reduction step erases the stepping stone `B`, leaving `proof_of_C` checked directly against `A` (`C ≡ A`), which **fails**!
* *(Connection to your earlier tests: Mario's Zulip example broke subject reduction in Lean 3 and Lean 4 `< v4.37` using `Quot` of a `Prop` / `Acc.rec`, where proof irrelevance acted as the stepping stone. As you saw on your Dec 2026 Lean `master` build, `#14977`/`#16595` patched that loophole by moving `Quot` of a `Prop` to `Type` and removing large elimination from `Acc.rec`.)*

| | **Canonicity failure** | **Subject Reduction failure** |
|---|---|---|
| **What goes wrong?** | **Evaluation gets stuck** on a closed `Nat`/`Bool` instead of reaching a numeral/boolean. | **Typechecking breaks** after you simplify/reduce a valid term. |
| **Main symptom** | `#reduce e` (Lean) or `Eval compute in e` (Coq) prints an ugly stuck `Eq.rec`/`match` instead of `0`. | `def redex : T := (fun x : B => x) p` passes, while `def reduct : T := p` throws **`Type mismatch`**. |
| **Root cause** | **Axioms** (`Quot.sound`, `propext`, `funext`, `Classical.choice`, Coq `Axiom`) with no reduction rules. | **Kernel definitional equality bugs** (non-transitivity, e.g., proof irrelevance + `Prop` elimination, or Coq's old `cofix` unfolding bug). |
| **Needs free variables?** | **No** — it is specifically about **closed** terms (no variables). | **Usually yes** — often needs a variable `q : Quot R` or `h : Acc R x` to create a stuck term. |
| **Why CuTT / HITs matter** | In Cubical Type Theory (CuTT), quotient paths and `transport` have **actual computation rules**, so closed `Nat`s reduce all the way to numerals (**canonicity holds**). | CuTT's definitional equality and reduction rules are designed coherently so reduction preserves types (**subject reduction holds**). |
</details>


---------------

<details>

<summary>

> > In Cubical Type Theory (CuTT), quotient paths and transport have actual computation rules

> how it looks in code? in redtt code ? in cooltt code?

</summary>


In Cartesian cubical proof assistants like **`redtt`** and **`cooltt`**, paths are functions out of an interval **`𝕀`** (from `0` to `1`) with **judgmental endpoint equations**, rather than an inductive `Eq` type whose only constructor is `refl`. Because of that, eliminators and transport (`coe`) have actual computation rules on quotient paths and univalence.

---

### 1. How a Quotient looks in **`redtt`**

In `redtt` (`library/data/quotient.red`), a quotient is declared as a Higher Inductive Type (HIT) with a point constructor `pt` and an interval-indexed **path constructor** `gl`:

```redtt
data (A : type) (R : A → A → type) ⊢ quotient where
| pt (a : A)
| gl (a b : A) (p : R a b) (i : 𝕀) [ | i=0 → pt a | i=1 → pt b ]
```

Look at the bracket `[ | i=0 → pt a | i=1 → pt b ]`:
* `gl a b p 0` **computes definitionally** to `pt a`.
* `gl a b p 1` **computes definitionally** to `pt b`.
* Unlike Lean’s `Quot.sound` (which is an opaque axiom), `gl` is a real constructor that `elim` can pattern-match on!

Here is a concrete `ℤ/2` example in `redtt` (using `data.quotient`):

```redtt
import prelude
import data.quotient
import data.nat
import data.bool

def parity : nat → bool = elim [
| zero → tt
| suc (_ → p) → not p
]

def R (m n : nat) : type = path bool (parity m) (parity n)
def Z/2 : type = quotient nat R

def two : nat = suc (suc zero)
def r02 : R zero two = refl

-- A real path in Z/2 between 0 and 2, with boundary 0 and 2:
def p02 : path Z/2 (pt zero) (pt two) = λ i → gl zero two r02 i
```

Now look at eliminating out of `Z/2` with `elim`:

```redtt
def to-bool : Z/2 → bool = elim [
| pt n → parity n
| gl m n p i → p i
]
```

* `to-bool (pt zero)` reduces to `tt`.
* `to-bool (gl zero two r02 i)` reduces **definitionally** to `r02 i`, so `to-bool (p02 i)` computes to `tt` along the whole path—it never gets stuck!

---

### 2. How transport (`coe`) computes in **`redtt`**

In `redtt`, transport along a type family `i ↦ A i` from `0` to `1` is written `coe 0 1 x in λ i → A i`. Unlike Lean’s `Eq.rec`, **`coe` inspects the head of `A i` and computes**.

For example, in `redtt/library/paths/s1.red` (the circle HIT `S1`, which has `base` and `loop (i : 𝕀) [ i=0 → base | i=1 → base ]`), you can map `loop` to `int ≃ int` via univalence (`ua`), and transport `0` around a loop to compute its winding number:

```redtt
def s1-univ-cover : s1 → type = elim [
| base → int
| loop i → ua _ _ isuc/equiv i
]

def encode (x : s1) (p : path s1 base x) : s1-univ-cover x =
  coe 0 1 (pos zero) in λ i → s1-univ-cover (p i)

def winding (l : path s1 base base) : int = encode base l
```

When you normalize `winding (λ i → loop i)`:
1. `s1-univ-cover (loop i)` reduces to `ua _ _ isuc/equiv i`.
2. `coe 0 1 (pos zero)` along `ua ... isuc/equiv` **runs `isuc` on `pos zero`**.
3. The closed `int` term normalizes all the way to **`pos (suc zero)` (`+1`)**—purely by kernel computation! (Compare that to Lean, where transporting `0` across an equality built from `Quot.sound` or `propext` stays stuck at `Eq.rec`.)

---

### 3. How it looks in **`cooltt`**

An important practical note: **`cooltt`** (the successor to `redtt`) focused on Cartesian cubical primitives—extension types, `coe` (coercion), `hcom` (homogeneous composition), `V`-types (for univalence), `nat`, `circle`, and controlled unfolding—and **does not have `redtt`’s general `data ... ⊢ quotient` syntax**.

In `cooltt`, even `path` is not a separate primitive; it is encoded as an **extension type** (functions `i : 𝕀 → A` whose endpoints `i=0` and `i=1` are judgmentally fixed):

```cooltt
def + : nat → nat → nat := elim [
| zero => n => n
| suc {_ => ih} => n => suc {ih n}
]

def +0L (x : nat) : path nat {+ 0 x} x := i => x
```

Here:
* `i => x` is just an interval lambda; because `+ 0 x` reduces definitionally to `x`, both endpoints `i=0` (`+ 0 x`) and `i=1` (`x`) match `x` automatically.
* Instead of a black-box `Eq.rec` that gets stuck on axioms, `cooltt` breaks transport into two primitives:
  * **`coe`** (coercion across a changing type `i => A i`, which computes by cases on `A`: unfolding `V`-types for univalence, pushing inside `Π`/`Σ`, or reducing on `nat`/`circle`), and
  * **`hcom`** (homogeneous composition inside a fixed type, which builds path concatenation/squares and reduces on constructors—so e.g. `loopn 100` in `circle.cooltt` normalizes cleanly to a canonical term).

### Summary
* In Lean: `Quot.sound` and `propext` are **axioms** → `Eq.rec` blocks on them → closed `Nat`s fail **canonicity**.
* In `redtt` / `cooltt` (and **Cubical Agda**, which also has full general HITs like `redtt` plus `transp`/`hcomp`): quotient paths are **interval constructors**, and transport (`coe`) is **defined by recursion on types**, so closed `Nat`/`Int` expressions compute all the way to numerals.

</details>
