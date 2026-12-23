Type of groups in agda (one that is not isSet) - give definition and where it is formalized in agda
====


I'll check the current source in the Cubical Agda library so the names and paths are accurate.

In Cubical Agda, the type `Group ℓ` of all groups is such a type. Each group's carrier is a set, but `Group ℓ` itself is a **groupoid** (1-type): paths between two groups are group isomorphisms, and there can be more than one.

This is the definition in [agda/cubical](https://github.com/agda/cubical), abridged from [`Cubical/Algebra/Group/Base.agda`](https://github.com/agda/cubical/blob/master/Cubical/Algebra/Group/Base.agda):

```agda
record IsGroup {G : Type ℓ}
               (1g : G) (_·_ : G → G → G) (inv : G → G) : Type ℓ where
  field
    isMonoid : IsMonoid 1g _·_          -- includes isSet G
    ·InvR : (x : G) → x · inv x ≡ 1g
    ·InvL : (x : G) → inv x · x ≡ 1g

record GroupStr (G : Type ℓ) : Type ℓ where
  field
    1g      : G
    _·_     : G → G → G
    inv     : G → G
    isGroup : IsGroup 1g _·_ inv

Group : ∀ ℓ → Type (ℓ-suc ℓ)
Group ℓ = TypeWithStr ℓ GroupStr
```

The key results are in [`Cubical/Algebra/Group/GroupPath.agda`](https://github.com/agda/cubical/blob/master/Cubical/Algebra/Group/GroupPath.agda):

```agda
GroupPath       : (M N : Group ℓ) → GroupEquiv M N ≃ (M ≡ N)
isGroupoidGroup : ∀ {ℓ} → isGroupoid (Group ℓ)
```

`isGroupoidGroup` only says it is *at most* a groupoid. To show it is **not** a set, you need a group with a non-identity automorphism, such as negation on ℤ. This is the general argument (my own sketch, not type-checked):

```agda
¬isSetGroup : (G : Group ℓ) (e : GroupEquiv G G) (x : ⟨ G ⟩)
            → ¬ (e .fst .fst x ≡ x)
            → ¬ isSet (Group ℓ)
¬isSetGroup G e x moves S =
  moves (cong (λ f → f .fst .fst x) (propAut e idGroupEquiv))
  where
  propAut : isProp (GroupEquiv G G)
  propAut = isOfHLevelRespectEquiv 1 (invEquiv (GroupPath G G)) (S G G)
```

If `Group ℓ` were a set, `G ≡ G` would be a proposition. Then every automorphism of `G` would equal the identity, which contradicts `e` moving `x`.

========

I'll check the Rocq HoTT library source for the exact names.

In the [Rocq HoTT library](https://github.com/HoTT/HoTT), the definition is in [`theories/Algebra/Groups/Group.v`](https://github.com/HoTT/HoTT/blob/master/theories/Algebra/Groups/Group.v):

```coq
Record Group := Build_Group_internal {
  group_type :> Type;
  group_sgop :: SgOp group_type;
  group_unit :: MonUnit group_type;
  group_inverse :: Inverse group_type;
  group_isgroup :: IsGroup group_type;   (* includes IsHSet group_type *)
  group_assoc_opp : Associative (flip group_sgop);
}.
```

The same file has the univalence result for groups:

```coq
equiv_path_group : GroupIsomorphism G H <~> G = H   (* needs Univalence *)
ishset_groupisomorphism : IsHSet (GroupIsomorphism G H)
```

My search didn't turn up a ready-made lemma saying `Group` is a 1-type but not a set. Both parts follow from the results above. This is my own code and I haven't compiled it:

```coq
From HoTT Require Import HoTT.

Lemma istrunc_group `{Univalence} : IsTrunc 1 Group.
Proof.
  apply istrunc_S. intros G K.
  pose proof (@ishset_groupisomorphism _ G K).
  exact (istrunc_equiv_istrunc _ equiv_path_group).
Defined.

Lemma not_ishset_group `{Univalence} (G : Group)
  (e : GroupIsomorphism G G) (x : G) (moves : e x <> x)
  : ~ IsHSet Group.
Proof.
  intros S. apply moves.
  assert (p : e = grp_iso_id).
  { apply (equiv_inj equiv_path_group). apply path_ishprop. }
  exact (ap (fun f : GroupIsomorphism G G => f x) p).
Defined.
```

To finish the concrete counterexample, instantiate `G` with the additive group of integers, `e` with negation and `x` with 1.

========

**In Lean 4 this can't be done with `=`: the type of groups behaves as a set.** Lean has definitional proof irrelevance, so any two proofs of `G = H` are equal:

```lean
import Mathlib

universe u

example (G H : GrpCat.{u}) (p q : G = H) : p = q := rfl
```

So univalence for groups is inconsistent with Lean. Negation on ℤ would give an isomorphism distinct from the identity, but both would have to correspond to the same proof of equality.

You have two alternatives.

**1. In Lean 4 with Mathlib, make the groupoid structure explicit.** Take groups as objects and isomorphisms as morphisms:

```lean
open CategoryTheory

abbrev GroupGroupoid := Core GrpCat.{u}   -- morphisms are the isomorphisms
```

This is a groupoid in the category-theoretic sense, where two objects can have several distinct isomorphisms. It is not a HoTT 1-type, and `=` on its objects is still proof-irrelevant.

**2. Use a HoTT version of Lean.** [Lean 2](https://github.com/leanprover/lean2/tree/master/hott) had a HoTT mode with its own library, and [gebner/hott3](https://github.com/gebner/hott3) ported parts of it to Lean 3. Both are obsolete, so for actual HoTT work I'd use the Agda or Rocq versions above.

========


I'll check cooltt's source to see what syntax it supports and whether it already has groups.

In [cooltt](https://github.com/RedPRL/cooltt) you can write the type of groups, but I found no existing definition of groups or proof that the type of groups isn't a set. Its [`test/algebra.cooltt`](https://github.com/RedPRL/cooltt/blob/main/test/algebra.cooltt) has monoids, abelian groups and rings, and [`test/hlevel.cooltt`](https://github.com/RedPRL/cooltt/blob/main/test/hlevel.cooltt) defines h-levels.

Here is a definition in that style (my own code, not run through cooltt):

```
import prelude
import hlevel

def group : type :=
  sig
    def t : type
    def t-set : has-hlevel 2 t
    def op : t → t → t
    def emp : t
    def inv : t → t
    def opL : (u : t) → path t {op emp u} u
    def opR : (u : t) → path t {op u emp} u
    def opA : (u v w : t) → path t {op {op u v} w} {op u {op v w}}
    def invL : (u : t) → path t {op {inv u} u} emp
    def invR : (u : t) → path t {op u {inv u}} emp
  end
```

In this library's numbering, `has-hlevel 2` means "set" and `has-hlevel 3` means "groupoid". The `t-set` field matters: the `abelian-group` in the test file omits it, so its carrier can be any type.

To prove `group` is not a set, you would still need to:

1. Prove univalence using cooltt's `V` types ([`test/v.cooltt`](https://github.com/RedPRL/cooltt/blob/main/test/v.cooltt) shows the syntax).
2. Lift it to groups, so that isomorphisms give paths `path group G H`.
3. Define ℤ with negation, or another group with a non-identity automorphism.
4. Show that transporting along the negation path changes `1` to `-1`, while transporting along `refl` doesn't.

That is substantial work, so use `agda/cubical` if you just want a checked result. cooltt is an experimental implementation, and the latest commit in the copy I fetched is from October 2023. Its examples also put `type` inside `type` without universe levels, so don't treat a proof there as a consistency-safe certificate.
