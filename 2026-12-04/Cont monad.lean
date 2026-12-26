def Cont
  (r : Type w) -- always `String`
  (α : Type u) -- `Bool` (for `exampleCallCC` / `pure (y % 2 == 0)`)
               -- or `Unit` (for `exit true` / `pure ()` in the `if` statement)
  := (α → r) → r

def Cont.callCC
    {r : Type w}  -- String
    {α : Type u}  -- Bool
    {β : Type v}  -- Unit
    (f : (α → Cont r β) → Cont r α)  -- (Bool → Cont String Unit) → Cont String Bool
    : Cont r α :=                    -- Cont String Bool
  fun a2r =>                         -- a2r  : Bool → String
    (f fun a =>                      -- a    : Bool
       fun _b2r =>                   -- _b2r : Unit → String (ignored)
         a2r a)                      -- String
    a2r                              -- String

instance {r : Type u} : Monad (Cont r) where
  -- r : Type u              -- always `String`
  -- α : Type u              -- `Bool` (for `pure (y % 2 == 0)`)
  --                         -- or `Unit` (for `pure ()` in the `else` branch)
  pure a   :=                -- a   : α        (`y % 2 == 0 : Bool` or `() : Unit`)
    fun k =>                 -- k   : α → r    (`Bool → String` or `Unit → String`)
      k a                    -- k a : r        (`String`)

  -- In `exampleCallCC`:
  --   r = String
  --   α = Unit              -- result of the `if` statement
  --   β = Bool              -- result of `pure (y % 2 == 0)`
  bind m f :=                -- m        : Cont r α       (`Cont String Unit`, i.e. `(Unit → String) → String`)
                             -- f        : α → Cont r β   (`Unit → Cont String Bool`)
    fun k =>                 -- k        : β → r          (`Bool → String`, later substituted with `a2r`)
      m fun a =>             -- a        : α              (`Unit`, named `_unit` in the derivation)
        (f a) k              -- f a      : Cont r β       (`Cont String Bool`, i.e. `(Bool → String) → String`)
                             -- (f a) k  : r              (`String`)
                             -- fun a => (f a) k : α → r  (`Unit → String`, passed to `m`)
                             -- m (...)  : r              (`String`)

def exampleCallCC (x : Nat) : Cont String Bool :=
  Cont.callCC fun exit => do
    let y := x + 1
    if y > 5 then
      exit true
    return y % 2 == 0

-- Step 1: Desugar `do` notation
--   `return e` becomes `pure e`, and the sequential `if` becomes
--   `bind (if y > 5 then exit true else pure ()) (fun _unit => ...)`
example (x : Nat) : Cont String Bool :=
  Cont.callCC fun exit =>
    let y := x + 1
    bind (if y > 5 then exit true else pure ()) (fun _unit => pure (y % 2 == 0))

-- Step 2: Unfold `pure` (`pure a := fun k => k a`)
example (x : Nat) : Cont String Bool :=
  Cont.callCC fun exit =>
    let y := x + 1
    bind (if y > 5 then exit true else fun k' => k' ())
      (fun _unit => fun k => k (y % 2 == 0))

-- Step 3: Unfold `bind` (`bind m f := fun k => m fun a => (f a) k`)
example (x : Nat) : Cont String Bool :=
  Cont.callCC fun exit =>
    let y := x + 1
    fun k =>
      (if y > 5 then exit true else fun k' => k' ())
        (fun _unit => (fun k₁ => k₁ (y % 2 == 0)) k)

-- Step 4: β-reduce the inner continuation application `(fun k₁ => k₁ (y % 2 == 0)) k`
example (x : Nat) : Cont String Bool :=
  Cont.callCC fun exit =>
    let y := x + 1
    fun k =>
      (if y > 5 then exit true else fun k' => k' ())
        (fun _unit => k (y % 2 == 0))

-- Step 5: Desugar `let` into a lambda application (`let y := e; body` → `(fun y => body) e`)
example (x : Nat) : Cont String Bool :=
  Cont.callCC fun exit =>
    (fun y =>
      fun k =>
        (if y > 5 then exit true else fun k' => k' ())
          (fun _unit => k (y % 2 == 0)))
    (x + 1)

-- Step 6: Inline `let` by β-reducing `(fun y => ...) (x + 1)` (substitute `y` with `x + 1`)
example (x : Nat) : Cont String Bool :=
  Cont.callCC fun exit =>
    fun k =>
      (if x + 1 > 5 then exit true else fun k' => k' ())
        (fun _unit => k ((x + 1) % 2 == 0))

-- Step 7: Unfold `Cont.callCC`
example (x : Nat) : Cont String Bool :=
  fun a2r =>
    (fun exit =>
      fun k =>
        (if x + 1 > 5 then exit true else fun k' => k' ())
          (fun _unit => k ((x + 1) % 2 == 0)))
    (fun a => fun _b2r => a2r a) a2r

-- Step 8: β-reduce `exit` (substitute `exit` with `fun a => fun _b2r => a2r a`)
example (x : Nat) : Cont String Bool :=
  fun a2r =>
    (fun k =>
      (if x + 1 > 5 then (fun a => fun _b2r => a2r a) true else fun k' => k' ())
        (fun _unit => k ((x + 1) % 2 == 0)))
    a2r

-- Step 9: β-reduce `k` (substitute `k` with `a2r`)
example (x : Nat) : Cont String Bool :=
  fun a2r =>
    (if x + 1 > 5 then
      (fun a => fun _b2r => a2r a) true
    else
      fun k' => k' ())
    (fun _unit => a2r ((x + 1) % 2 == 0))

-- Step 10: β-reduce `(fun a => fun _b2r => a2r a) true` in the `then` branch
example (x : Nat) : Cont String Bool :=
  fun a2r =>
    (if x + 1 > 5 then
      fun _b2r => a2r true
    else
      fun k' => k' ())
    (fun _unit => a2r ((x + 1) % 2 == 0))

-- Step 11: Push the continuation application into both branches of `if`
--   (valid by case split on `x + 1 > 5`)
example (x : Nat) : Cont String Bool :=
  fun a2r =>
    if x + 1 > 5 then
      (fun _b2r => a2r true) (fun (_unit : Unit) => a2r ((x + 1) % 2 == 0))
    else
      (fun k' => k' ()) (fun _unit => a2r ((x + 1) % 2 == 0))

-- Step 12: β-reduce both branch applications
--   then: `_b2r` discards the remaining continuation, returning `a2r true`
--   else: passes `()` as `_unit` to the remaining continuation
example (x : Nat) : Cont String Bool :=
  fun a2r =>
    if x + 1 > 5 then
      a2r true
    else
      (fun _unit => a2r ((x + 1) % 2 == 0)) ()

-- Step 13: β-reduce the `else` branch (discard `()`)
example (x : Nat) : Cont String Bool :=
  fun a2r =>
    if x + 1 > 5 then
      a2r true
    else
      a2r ((x + 1) % 2 == 0)

#eval (exampleCallCC 2) (fun b => s!"result: {b}")   -- "result: false"
#eval (exampleCallCC 10) (fun b => s!"result: {b}")  -- "result: true"
