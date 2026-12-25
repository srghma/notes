def Cont (r : Type w) (α : Type u) := (α → r) → r

def Cont.callCC {r : Type w} {α : Type u} {β : Type v}
    (f : (α → Cont r β) → Cont r α) : Cont r α :=
  fun a2r => (f fun a => fun _b2r => a2r a) a2r

instance {r : Type u} : Monad (Cont r) where
  pure a   := fun k => k a
  bind m f := fun k => m fun a => (f a) k

def exampleCallCC (x : Nat) : Cont Nat Nat :=
  Cont.callCC fun exit => do
    let y := x + 1
    if y > 5 then
      exit 42
    return y * 2

example (x : Nat) : Cont Nat Nat :=
  Cont.callCC fun exit =>
  (fun y =>
    fun k =>
      (if y > 5 then exit 42 else fun k' => k' ())
        (fun _ => k (y * 2)))
  (x + 1)

example (x : Nat) : Cont Nat Nat :=
  fun a2r => (fun exit =>
  (fun y =>
    fun k =>
      (if y > 5 then exit 42 else fun k' => k' ())
        (fun _ => k (y * 2)))
  (x + 1)) (fun a => fun _ => a2r a) a2r

example (x : Nat) : Cont Nat Nat :=
  fun a2r => (fun exit =>
  (fun k =>
      (if x + 1 > 5 then exit 42 else fun k' => k' ())
        (fun _ => k ((x + 1) * 2)))
  ) (fun a => fun _ => a2r a) a2r

example (x : Nat) : Cont Nat Nat :=
  fun a2r => (
  (fun k =>
      (if x + 1 > 5 then (fun a => fun _ => a2r a) 42 else fun k' => k' ())
        (fun _ => k ((x + 1) * 2)))
  ) a2r

example (x : Nat) : Cont Nat Nat :=
  fun a2r =>
    (if x + 1 > 5 then
      (fun a => fun _ => a2r a) 42 else
      fun k' => k' ()
    )
    (fun _ => a2r ((x + 1) * 2))


example (x : Nat) : Cont Nat Nat :=
  fun a2r =>
    (if x + 1 > 5 then
      fun _ => a2r 42 else
      fun k' => k' ()
    )
    (fun _ => a2r ((x + 1) * 2))

example (x : Nat) : Cont Nat Nat :=
  fun a2r =>
    if x + 1 > 5 then
      a2r 42 else
      a2r ((x + 1) * 2)

#eval (exampleCallCC 2) id   -- 6
#eval (exampleCallCC 10) id  -- 42
