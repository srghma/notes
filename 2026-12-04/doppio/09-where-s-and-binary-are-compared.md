Perfect question. Let me show you exactly where the comparison happens and prove the connection.

## 1. Decode's Return Type

From `Doppio/Bytes/Decode.lean` (lines 48-60):

```lean
/-- **What the bytes of one instruction say.** -/
inductive Decoded where
  | instr (i : Instr)          -- Regular instruction
  | jcc (cc : CondCode) (rel : Int64)  -- Conditional jump
  | syscall                     -- syscall instruction
  deriving DecidableEq, Repr

/-- A decoded instruction and the bytes after it. -/
abbrev Out := Option (Decoded × List Nat)

def decode (bs : List Nat) : Option (Decoded × Nat) :=
  ...
```

So `decode` returns `Option (Decoded × Nat)` - either nothing, or a `Decoded` value plus the number of bytes consumed.

## 2. Where the Comparison Happens

The comparison is in `Doppio/Bytes/Walk.lean` (lines 120-130):

```lean
def step [Labels] (s : Section) (o : Nat) : Directive → Option Nat
  | .label l => if label? l = some (s.at o) then some o else none
  | .instr i =>
    match decode (s.bytes o 15) with
    | some (d, n) => if resolve ⟨s.at o, s.at (o + n)⟩ i = some d then some (o + n) else none
    | none => none
  ...
```

**This is the critical line:**
```lean
if resolve ⟨s.at o, s.at (o + n)⟩ i = some d then some (o + n) else none
```

Here's what happens:
1. `decode (s.bytes o 15)` reads bytes → returns `(d, n)` where `d : Decoded`
2. `resolve ⟨s.at o, s.at (o + n)⟩ i` converts the text's instruction `i : Instr` → `Decoded`
3. **They are compared for equality**: `resolve ... = some d`

## 3. The `resolve` Function

From `Walk.lean` (lines 100-115):

```lean
/-- **An instruction of the text, at the addresses `p`, as the decoder gives an instruction**:
every label replaced by its address. -/
def resolve : Instr → Option Decoded
  | .regular a w op =>
    if a = .W64 then
      match op with
      | .jcc cc l => if w = .W64 then some (.jcc cc (label! l - p.upper)) else none
      | op => (numOperation p op).map fun op => .instr (.regular .W64 w op)
    else none
  | .avx _ _ _ => none
```

`resolve` takes an `Instr` (which has labels like `label! "whnf"`) and converts it to a `Decoded` (which has numbers like `Int64 -5` for relative jumps).

## 4. The Proof That They Match

The theorem `step_instr` in `Place.lean` (lines 75-80) proves this:

```lean
/-- What `step` says of an instruction. -/
theorem step_instr {o o' : Nat} {i : Instr} (h : step s o (.instr i) = some o') :
    ∃ d n, decode (s.bytes o 15) = some (d, n) ∧ resolve ⟨s.at o, s.at (o + n)⟩ i = some d ∧ o' = o + n := by
  simp only [step] at h
  split at h
  · rename_i d n hdec
    split at h
    · rename_i hres
      exact ⟨d, n, hdec, hres, (Option.some.inj h).symm⟩
    · exact nomatch h
  · exact nomatch h
```

This theorem states: **If `step` succeeds (returns `some o'`), then there exists a `d` such that:**
1. `decode (s.bytes o 15) = some (d, n)` - the bytes decode to `d`
2. `resolve ⟨s.at o, s.at (o + n)⟩ i = some d` - the text's instruction resolves to the same `d`

## 5. The Complete Chain

Here's the full proof chain:

```
Text side:
  .s file → AsmRead (Kraken parser) → Instr (with labels)
                                         ↓
                                      resolve
                                         ↓
                                      Decoded (with numbers)
                                         ↓
                                      EQUALITY CHECK
                                         ↑
                                      Decoded (with numbers)
                                         ↑
                                      decode
                                         ↑
Bytes side:
  binary bytes → decode → (Decoded, length)
```

The `Holds` predicate in `Walk.lean` (line 155) ties it all together:

```lean
def Holds (L : Labels) (s : Section) (o : Nat) (ds : Program) (o' : Nat) : Prop :=
  @walk L s o ds = some o'
```

This says: "The program `ds` (the text from `.s` files) is what the section `s` (the binary bytes) holds from offset `o` to `o'`."

And `walk` is defined as repeatedly calling `step`, which does the comparison.

## Summary

**Where is the comparison?** In `Walk.lean`, line 125:
```lean
if resolve ⟨s.at o, s.at (o + n)⟩ i = some d then some (o + n) else none
```

**What is being compared?**
- Left side: `resolve ... i` - the text's instruction converted to `Decoded`
- Right side: `d` - what `decode` read from the bytes

**Where is this proven?** In `Place.lean`, theorem `step_instr`, which proves that if the comparison succeeds, both sides produce the same `Decoded` value.

This is the exact moment where the mathematical model (from `.s` files) is proven to match the physical bytes (from the binary).
