# Rocq4All: Core Grammar and de Bruijn Representation

## Scope and main conclusion

Rocq4All is a fork of MetaRocq — a verified type checker for the type theories of Lean and Rocq, developed in Rocq on top of MetaRocq. It does **not** introduce a new intrinsically scoped calculus whose term type is indexed by context length. Its principal syntax comes from three layers inherited from (or added to) the MetaRocq ecosystem:

1. **Template AST** — `MetaRocq.Template.Ast.term` (`template/theories/Ast.v`), a relatively direct reified syntax with explicit casts and list-valued applications.
2. **PCUIC AST** — `MetaRocq.PCUIC.PCUICAst.term` (`pcuic/theories/PCUICAst.v`), a more fully annotated calculus used by the type-theoretic development. It has a distinct representation with type/sort annotations on every node.
3. **Rocq4All's locally-nameless helper syntax** — `TemplateLN` (`safechecker/theories/template-typechecker/TemplateLNSyntax.v`), an auxiliary representation used by parts of the safechecker.

**De Bruijn indices are ordinary `nat` values in all three layers.** None of the term datatypes is of the form `Term n`, and no variable constructor carries a proof that its index is below the current context length. Scope is handled by operations and predicates over unindexed syntax trees: lifting, substitution, occurrence tests, and locally-closed/scoped predicates.

## 1. Template AST

Primary source: `template/theories/Ast.v` (line 299).

The key declaration is the inductive `term`:

```coq
#[warning="-register-all"] Inductive term : Type :=
| tRel (n : nat)
| tVar (id : ident)
| tEvar (ev : nat) (args : list term)
| tSort (s : sort)
| tCast (t : term) (kind : cast_kind) (v : term)
| tProd (na : aname) (ty : term) (body : term)
| tLambda (na : aname) (ty : term) (body : term)
| tLetIn (na : aname) (def : term) (def_ty : term) (body : term)
| tApp (f : term) (args : list term)
| tConst (c : kername) (u : Instance.t)
| tInd (ind : inductive) (u : Instance.t)
| tConstruct (ind : inductive) (idx : nat) (u : Instance.t)
| tCase (ci : case_info) (type_info:predicate term)
        (discr:term) (branches : list (branch term))
| tProj (proj : projection) (t : term)
| tFix (mfix : mfixpoint term) (idx : nat)
| tCoFix (mfix : mfixpoint term) (idx : nat)
| tInt (i : PrimInt63.int)
| tFloat (f : PrimFloat.float)
| tString (s : PrimString.string)
| tArray (u : Universe.t) (arr : list term) (default : term) (type : term)
| tNat (ind : inductive) (value : NatLit.natlit)
| tStr (names : string_names) (payload : string_payload) (expansion : term).
```

This settles the index question for Template syntax: a relative variable is represented by a natural number (`tRel (n : nat)`). There is no context-length parameter on `term`, and no dependent bound in `tRel`.

The AST is a conventional first-order inductive tree. Its constructors cover the usual CIC syntax and Rocq-specific/elaboration-level forms, including relative variables, existential variables, named constants, inductives and constructors, applications, lambdas, products, lets, casts, cases, projections, fixpoints/cofixpoints, and related metadata. Template applications use a function plus a list of arguments (`tApp u v`), rather than requiring a binary application node at every step.

### Binding and scope

The file defines ordinary lifting/weakening over this unindexed tree (around line 366):

```coq
Fixpoint lift n k t : term :=
  match t with
  | tRel i => tRel (if Nat.leb k i then n + i else i)
  | tEvar ev args => tEvar ev (List.map (lift n k) args)
  | tLambda na T M => tLambda na (lift n k T) (lift n (S k) M)
  | tApp u v => tApp (lift n k u) (List.map (lift n k) v)
  | tProd na A B => tProd na (lift n k A) (lift n (S k) B)
  | tCast c kind t => tCast (lift n k c) kind (lift n k t)
  | tLetIn na b t b' => tLetIn na (lift n k b) (lift n k t) (lift n (S k) b')
  | tCase ind p c brs =>
    let k' := List.length (pcontext p) + k in
    let p' := map_predicate id (lift n k) (lift n k') p in
    let brs' := map_branches_k (lift n) k brs in
    tCase ind p' (lift n k c) brs'
  ...
```

The important structural pattern is that the traversal carries a numeric binder depth `k`; when it enters a binder body, the depth is incremented (`S k`). This is the standard extrinsic de Bruijn approach:

- indices are naturals;
- binder depth is a separate argument to the operation;
- validity/closedness is not enforced by the type of terms.

The file also defines substitution and related operations over the same `term` datatype. These are computational operations on raw syntax, not constructors of a dependently scoped syntax.

## 2. PCUIC AST

Primary source: `pcuic/theories/PCUICAst.v` (line 273).

PCUIC is described in the source as the AST of the fully annotated calculus of inductive constructions. Its terms carry type/sort annotations; applications are binary; inductive and constructor nodes carry their complete argument lists; explicit universe lifts are represented (`tUp`, `tUpA`), while casts are absent.

The key declaration:

```coq
#[warning="-register-all"] Inductive term :=
| tRel (n : nat)
| tVar (i : ident)
| tEvar (n : nat) (l : list term)
| tSort (u : sort)
| tUp (s s' : sort) (A : term)
| tProd (na : aname) (sA sB : sort) (A B : term)
| tLambda (na : aname) (sA sB : sort) (A B t : term)
| tLetIn (na : aname) (sB : sort) (b B t T : term)
| tApp (na : aname) (sA sB : sort) (A B : term) (u v : term)
| tConst (k : kername) (ui : Instance.t)
| tInd (ind : inductive) (ui : Instance.t) (args : list term)
| tConstruct (ind : inductive) (n : nat) (ui : Instance.t) (args : list term)
| tCase (indn : case_info) (p : predicate term) (c : term) (brs : list (branch term))
| tProj (p : projection) (ui : Instance.t) (params : list term) (s : sort) (c : term)
| tFix (mfix : mfixpoint sort term) (idx : nat)
| tCoFix (mfix : mfixpoint sort term) (idx : nat)
| tPrim (prim : prim_val term)
| tUpA (T : term) (s' : sort) (f : term)
| tNat (ind : inductive) (value : NatLit.natlit)
| tStr (names : string_names) (payload : string_payload) (expansion : term).
```

PCUIC also uses `tRel (n : nat)` — the same extrinsic de Bruijn representation. There is no `term n` indexing.

This is a meaningful distinction from Template syntax:

| Feature | Template AST | PCUIC AST |
|---|---|---|
| Purpose | Reified Template/Rocq term syntax | Fully annotated PCUIC calculus |
| Applications | Function + argument list (`tApp f args`) | Binary application node with annotation (`tApp na sA sB A B u v`) |
| Casts | Present (`tCast`) | Absent |
| Universe information | Template-level universe instances | Explicitly represented, including `tUp` and `tUpA` |
| Type/sort annotations | Minimal | Every binder and application node carries sorts |
| Relative indices | `nat` (`tRel (n : nat)`) | `nat` (`tRel (n : nat)`) |
| Intrinsically indexed by context length? | No | No |

The PCUIC source itself makes the numeric-depth design explicit in helper definitions. For example, the `lift` function (around line 414):

```coq
Fixpoint lift n k t : term :=
  match t with
  | tRel i => tRel (if Nat.leb k i then (n + i) else i)
  | tLambda na sA sB T C M =>
      tLambda na sA sB (lift n k T) (lift n (S k) C) (lift n (S k) M)
  | tApp na sA sB A B u v =>
      tApp na sA sB (lift n k A) (lift n (S k) B) (lift n k u) (lift n k v)
  | tProd na sA sB A B => tProd na sA sB (lift n k A) (lift n (S k) B)
  ...
```

Annotation traversals take functions of type `nat -> term -> term'`, and a numeric depth `k`. The application annotation's domain and argument are visited at depth `k`, while its codomain is visited at `S k`, because that codomain is under one binder. This is direct evidence that binder depth is threaded as a natural number through traversals rather than encoded in the term's type.

PCUIC also has `scoped`/`noccur_between`-style tests and corresponding lifting/substitution machinery. These are predicates and operations over the ordinary syntax, not a `term n` family.

## 3. Locally-nameless helper syntax in Rocq4All

Primary source: `safechecker/theories/template-typechecker/TemplateLNSyntax.v`.

This file introduces an auxiliary locally-nameless view used by the safechecker. The header comment states:

> *M0 binder/application core for a separate locally nameless checker. Bound variables use de Bruijn indices; free variables use positive names.*

The datatype:

```coq
Module TemplateLN.

#[warning="-register-all"] Inductive term : Type :=
| bvar : nat -> term
| fvar : positive -> term
| sort : Sort.t -> term
| constant : kername -> Instance.t -> term
| inductive_head : inductive -> Instance.t -> term
| constructor : inductive -> nat -> Instance.t -> term
| numeral : inductive -> NatLit.natlit -> term
| prod : aname -> term -> term -> term
| lam : aname -> term -> term -> term
| letin : aname -> term -> term -> term -> term
| app : term -> list term -> term
| proj : projection -> term -> term.
```

This is a **locally nameless** representation: bound variables (`bvar`) use de Bruijn indices (naturals), free variables (`fvar`) use positive names. It is still **not** intrinsically indexed — `bvar : nat -> term` carries a plain natural number, not a `Fin n` or a proof of bounds.

Scope is expressed as a predicate:

```coq
Fixpoint scoped (k : nat) (t : term) {struct t} : Prop :=
  match t with
  | bvar i => i < k
  | prod _ A B | lam _ A B => scoped k A /\ scoped (S k) B
  | letin _ v A b => scoped k v /\ scoped k A /\ scoped (S k) b
  | app f args => scoped k f /\ fold_right (fun a rest => scoped k a /\ rest) True args
  | proj _ c => scoped k c
  | _ => True
  end.

Definition locally_closed := scoped 0.
```

Substitution and abstraction are computational operations threaded with a numeric depth `k`:

```coq
Fixpoint instantiate_at (k : nat) (values : list term) (t : term) : term :=
  match t with
  | bvar i =>
    if Nat.leb k i then
      match nth_error values (i - k) with
      | Some v => v
      | None => bvar (i - length values)
      end
    else bvar i
  | prod na A B => prod na (instantiate_at k values A) (instantiate_at (S k) values B)
  ...
```

### Conversion to Template AST

The key architectural point is the conversion back to the Template AST:

```coq
Definition closing := positive -> nat.

Fixpoint close_at (depth : nat) (rho : closing) (t : term) : Ast.term :=
  match t with
  | bvar i => Ast.tRel i
  | fvar x => Ast.tRel (depth + rho x)
  | sort s => Ast.tSort s
  | constant c u => Ast.tConst c u
  | inductive_head i u => Ast.tInd i u
  | constructor i n u => Ast.tConstruct i n u
  | numeral i n => Ast.tNat i n
  | prod na A B => Ast.tProd na (close_at depth rho A) (close_at (S depth) rho B)
  | lam na A b => Ast.tLambda na (close_at depth rho A) (close_at (S depth) rho b)
  | letin na v A b => Ast.tLetIn na (close_at depth rho v)
      (close_at depth rho A) (close_at (S depth) rho b)
  | proj p c => Ast.tProj p (close_at depth rho c)
  | app f args => Ast.mkApps (close_at depth rho f) (map (close_at depth rho) args)
  end.

Definition close := close_at 0.
```

This translates locally-nameless variables into the Template AST's numeric relative indices. `bvar i` becomes `Ast.tRel i`, and `fvar x` becomes `Ast.tRel (depth + rho x)` — the free-variable mapping is encoded by adding a depth/offset before constructing `Ast.tRel`.

This is therefore **not** an intrinsically scoped `Term n` representation either. It is a separate locally-nameless layer with a conversion into the nat-indexed Template AST. The presence of this helper layer should not be mistaken for a change to the core MetaRocq term representation.

## 4. What is and is not indexed

| Question | Answer |
|---|---|
| Is there a single `Term n` indexed by the number of binders in scope? | No, not in the Template, PCUIC, or TemplateLN ASTs examined. |
| What is the type of a relative/de Bruijn index? | `nat`. |
| Does `tRel` / `bvar` prove that its index is in range? | No. It stores a natural number. |
| How is binder depth represented during traversals? | As an explicit `nat` parameter, incremented under binders (`S k`). |
| How is local closedness/scope expressed? | By separate predicates/tests such as `scoped 0` and occurrence/scope checks. |
| Is the locally-nameless helper the core AST? | No. It is an auxiliary layer that converts to Template `Ast.tRel`. |

## 5. Comparison with intrinsically scoped syntax

The design is closer to the usual MetaRocq/Rocq representation than to a dependently typed syntax such as:

```coq
Inductive Term : nat -> Type :=
| var : Fin n -> Term n
| lam : Term (S n) -> Term n
| app : Term n -> Term n -> Term n
...
```

Rocq4All's Template/PCUIC/TemplateLN syntax instead has the conceptual shape:

```coq
Inductive term : Type :=
| tRel : nat -> term
| ...
```

(The actual constructor set is much richer than this schematic fragment.)

Consequences:

- Arbitrary out-of-scope relative indices can be represented syntactically.
- Scope preservation is a theorem/property of transformations, not automatic from the result type.
- Lifting and substitution must explicitly track binder depth.
- Context length is not part of the syntax node's type.
- This representation is convenient for mirroring Rocq's existing AST and proving transformations over it, but it does not provide the same type-level guarantees as intrinsically scoped syntax.

## 6. Bottom line

For the question "is the grammar's `Term` parametrized by `Nat` for de Bruijn indices?" the precise answer is:

**The terms are not parameterized by context length. Individual de Bruijn indices are `nat`.**

All three AST layers in Rocq4All follow the same extrinsic strategy:

- **Template** (`tRel (n : nat)`): unindexed syntax, `nat` indices, `lift` threads numeric depth `k`.
- **PCUIC** (`tRel (n : nat)`): unindexed syntax with full type/sort annotations, `nat` indices, `lift` threads numeric depth `k`.
- **TemplateLN** (`bvar : nat -> term`, `fvar : positive -> term`): locally nameless, `nat` indices for bound variables, `scoped` predicate for bounds checking, conversion `close_at` maps back to Template `Ast.tRel`.

The project should therefore be classified as **unindexed syntax with nat-valued de Bruijn indices and extrinsic scope discipline**, not intrinsically scoped syntax.

## Source locations inspected

- `template/theories/Ast.v`
  - `term` declaration, especially `tRel (n : nat)` (line 299–325).
  - `lift` and binder-depth handling (around lines 366–380).
- `pcuic/theories/PCUICAst.v`
  - PCUIC AST header and representation description (lines 1–15).
  - `term` declaration with `tRel (n : nat)` (line 273–328).
  - `lift` function with numeric depth threading (around lines 414–440).
  - Annotation traversal helpers (`map_predicate_k`, `test_annot_k`) threading `nat` binder depths.
- `safechecker/theories/template-typechecker/TemplateLNSyntax.v`
  - `TemplateLN.term` with `bvar : nat -> term` and `fvar : positive -> term` (lines 14–26).
  - `scoped` predicate and `locally_closed := scoped 0` (lines 56–68).
  - `instantiate_at` with numeric depth threading (lines 104–120).
  - `close_at` conversion to `Ast.tRel` (lines 147–163).
- `common/theories/BasicAst.v`
  - `name`, `aname`, `context_decl` definitions.

---

## Proved theorems and verification status

**Commit inspected:** `e63fe9e33`. Source inspection only; no build or kernel check was run. The theorem list in [02-proved-theorems.md](02-proved-theorems.md) is **non-exhaustive** (~30,839 Theorem/Lemma declarations across 1,409 `.v` files).

Key findings:

1. **Set-model consistency is proved relative to an IZFU model, not from postulated axioms.** `Module Consistency (Z : IZFU) : ConsistencySig` (`setmodel/theories/Consistency.v:76`) implements the consistency interface for every model of intuitionistic ZF with universes. The `Parameter`/`Axiom` declarations in `SetTheory.v` and `ConsistencySpec.v` are inside `Module Type` blocks — interface specifications, not global axioms. Headline results: `model_sound_rec` (ModelSound.v:4635), `consistency_no_inductives` (ModelNoInductives.v:597), `env_model_wf` (ModelBlocks.v:1272).

2. **Safe-checker soundness and completeness are proved but conditional on three assumed metatheory properties.** Every checker correctness theorem takes a certificate bundling `direct_kernel_assumptions` (TemplateDirectInductiveCorrectness.v:279-283): `DeepTypeCtorInjStatement` (type-constructor injectivity), `DeepNormalizationIn` (normalization), and `DeclarativeComparisonInjectivity` (neutral injectivity). **None of these three is proved in the repository** — they are definitions/classes used as hypotheses. Key theorems: `infer_template_direct_sound` (TemplateDirectCheck.v:1447), `infer_template_direct_guarded_complete` (TemplateDirectCheckCompleteness.v:1812), `check_template_kernel_environment_sound`/`_complete` (TemplateDirectKernelEnvironment.v:298, TemplateDirectKernelCompleteness.v:402), `run_unified_main_sound` (TemplateNestedExportPipeline.v:72).

3. **The untyped one-context converter's soundness needs no normalization/injectivity.** `untyped_checker_sound` (UntypedRecursiveSoundness.v:241) proves soundness of the almost-untyped conversion from `wf Σ` alone; its completeness (`untyped_complete`, UntypedRecursiveCompleteness.v:437) uses the section hypotheses.

4. **Zero `sorry`/`admit`/`Conjecture` in the entire repo.** One global placeholder axiom exists: `Axiom todo : string -> forall {A}, A.` at `utils/theories/MRUtils.v:189`, used only in a single test fixture (`setmodel/tests/Legacy/ModelNestedBornChecksTests.v:51-52`), not in any headline proof.

5. **Conversion = normal-form comparison is proved under the assumptions.** `certified_normal_comparison_iff_from_injectivity` (PCUICNormalComparisonEquivalence.v:122) proves convertibility coincides with equality of deep normal forms — but its premises (`DeepNormalizationIn`, `DeepTypeCtorInjStatement`, `DeclarativeComparisonInjectivity`) are all assumed. The README and PLAN.md explicitly list these as open (logical-relations proof planned).

6. **Verified import/export round-trips are proved unconditionally.** `parse_print_env_canon` (ExportJsonEnv.v:883), `print_env_injective` (ExportJsonEnv.v:997), `dialects_disjoint` (ImportUnified.v:102) — the parser/printer inversion does not depend on the metatheory assumptions.

Full status table, file:line references, and model/soundness/completeness assessment: [02-proved-theorems.md](02-proved-theorems.md).
