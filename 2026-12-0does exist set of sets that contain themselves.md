```lean
def PSet (α : Sort u) := α → Prop

section
variable (α : Prop)

#check α              -- Prop
#check (α → Prop)     -- Prop
#check PSet α         -- Prop
#check PSet         -- Type 0
#check PSet (PSet α)  -- Prop

-- Fails to elaborate: `Set (Set α)` is `Prop`, not a type you can apply to itself,
-- and `Set α` has type `Prop` (not `Set (Set α)`), so `s ∈ s` doesn't typecheck.
--def selfContaining : PSet (PSet α) := fun s => s s
end
```

Aczel's encoding

```lean
inductive V : Sort 1 where
  | sup (A : Sort 0) (f : A → V)

def V.Mem (x : V) : V → Prop
  | .sup A f => ∃ a : A, f a = x

-- "the sets that contain themselves"
def S : V → Prop := fun x => V.Mem x x

theorem S_empty : ∀ x, ¬ S x := by
  intro x
  induction x with
  | sup A f ih =>
    intro ⟨a, h⟩
    have m : V.Mem (f a) (.sup A f) := ⟨a, rfl⟩
    rw [← h] at m
    exact ih a m

-- Examples

def empty : V := .sup False (fun h => False.elim h)  -- {}
def one   : V := .sup True  (fun _ => empty)         -- {{}}

-- {} is inside {{}}
example : V.Mem empty one := ⟨True.intro, rfl⟩

-- nothing is inside {}
example : ¬ V.Mem one empty := by
  intro ⟨h, _⟩
  exact h

-- {{}} is not inside itself
example : ¬ S one := S_empty one
```

**Russell's box** would be a box holding exactly the boxes that are *not* inside themselves. No such box can exist.

```lean
inductive V : Type 1 where
  | sup (A : Type) (f : A → V)

def V.Mem (x : V) : V → Prop
  | .sup A f => ∃ a : A, f a = x

theorem russell : ¬ ∃ r : V, ∀ x, V.Mem x r ↔ ¬ V.Mem x x := by
  intro ⟨r, h⟩
  -- r is not inside r, because being inside would mean it isn't
  have no : ¬ V.Mem r r := fun m => (h r).mp m m
  -- but then r qualifies, so it must be inside
  exact no ((h r).mpr no)
```

**ELI5:** ask, "is Russell's box inside itself?"

- If **yes**, it breaks the rule, since only boxes *not* inside themselves are allowed in.
- If **no**, it fits the rule, so it has to be inside.

Both answers fail, so there is no such box.

**Why can't we just build it?** You might try:

```lean
-- ❌ rejected: universe level error
def R : V := .sup {x : V // ¬ V.Mem x x} Subtype.val
```

The tags must be a *small* type (`Type`), but "all boxes that aren't inside themselves" needs tags from `V`, which is *big* (`Type 1`). You can't use the collection of all boxes to label one box.

So the encoding avoids the paradox: `fun x => ¬ V.Mem x x` is a fine **question** to ask about boxes, but it can't be packed into a **box**.

Since we proved earlier that no box contains itself, *every* box passes that question. Russell's box would therefore be the "box of all boxes", and that can't exist either.

========

> Is it true that lean doesn't allow to express the set of all sets that contain themselves because it would also open doors to Russell paradox? so it means that lean have disallowed too much ? it means that axioms of Lean are two restrictive?

....ai tells "no, lean allows" : No. Lean can express "the set of all sets that contain themselves". We did it with S, and in our universe of boxes it's simply empty

> No, it doesn't allow
> 
> `def selfContaining : PSet (PSet α) := fun s => s s`
>
> I expected lean was based on axioms that allow "the set of all sets that contain themselves" and doesn't allow "the set of all sets that don't contain themselves". 
>
> The Aczel's encoding allows both. Thus it is not what I am looking for
>
> Is there a variant of coc or CiC or HoTT with such property?

... ai tells "no, I don't know such variants" 
