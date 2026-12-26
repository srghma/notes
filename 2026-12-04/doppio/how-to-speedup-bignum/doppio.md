Based on the tool calls, here is the complete picture of Doppio's bignum implementation:

## Key Difference from con-agua

**Doppio has NO L code analogue.** The assembly files (`.s`) ARE the implementation. There is no intermediate language or verified compiler. The AI wrote the assembly directly.

## Where to Find the Algorithm

The actual `natAdd` implementation is in:
- **`checker/asm/pilot_nat_add.s`** - This is the hand-written x86-64 assembly code that performs bignum addition

The Lean files are **proofs about the assembly**, not implementations.

## Complete List of Files Related to `natAdd`

### Assembly Files (the actual implementation)
```
checker/asm/pilot_nat_add.s          ← THE implementation
checker/asm/nat_big.s                ← calls pilot_nat_add
checker/asm/nat_gcd_limbs.s          ← calls pilot_nat_add
checker/asm/nat_pow_limbs.s          ← calls pilot_nat_add
checker/asm/nat_succ.s               ← calls pilot_nat_add
```

### Lean Proof Files (contracts and proofs about the assembly)
```
ConLecheX86/Pilot/NatAdd.lean        ← Contract definition (natAddC)
ConLecheX86/Pilot/NatAddRun.lean     ← Assembly code as Lean text
ConLecheX86/Pilot/NatAddRunText.lean ← Text equality theorem
ConLecheX86/F2/Pilot/NatAdd.lean     ← Proof that assembly meets contract
ConLecheX86/F2/Compose/Placed3/Part3.lean ← inf3_pilot_nat_add
ConLecheX86/F2/Compose/Knot/PlugRNC.lean    ← Plugs pilot_nat_add into composition
```

### Files that USE pilot_nat_add (callers)
```
ConLecheX86/F2/Prove/Nat/Big.lean
ConLecheX86/F2/Prove/Nat/BigBits.lean
ConLecheX86/F2/Prove/Nat/GcdLimbs.lean
ConLecheX86/F2/Prove/Nat/GcdLimbsCode.lean
ConLecheX86/F2/Prove/Nat/GcdLimbsText.lean
ConLecheX86/F2/Prove/Nat/PowLimbs.lean
ConLecheX86/F2/Prove/Nat/SuccPred.lean
ConLecheX86/F2/Prove/Nat/SuccPredCode.lean
ConLecheX86/F2/Prove/Nat/SuccPredText.lean
ConLecheX86/F2/Prove/Nat/NatTop.lean
ConLecheX86/F2/Prove/Nat/LimbHelp.lean
```

### Other Nat-related Assembly Files
```
checker/asm/nat_and.s
checker/asm/nat_binop.s
checker/asm/nat_cmp.s
checker/asm/nat_divmod.s
checker/asm/nat_from_dec.s
checker/asm/nat_make.s
checker/asm/nat_mul.s
checker/asm/nat_mul1add.s
checker/asm/nat_op_certify.s
checker/asm/nat_op_guard.s
checker/asm/nat_or.s
checker/asm/nat_shape.s
checker/asm/nat_shl.s
checker/asm/nat_shr.s
checker/asm/nat_sqr.s
checker/asm/nat_sub.s
checker/asm/nat_view.s
checker/asm/nat_xor.s
```

## How to Improve Speed in Doppio

Since there is no L code, you would:

1. **Edit `checker/asm/pilot_nat_add.s` directly** - This is the actual implementation
2. **Update the proof** - Modify `ConLecheX86/Pilot/NatAddRun.lean` to match your new assembly
3. **Re-prove the contract** - Update `ConLecheX86/F2/Pilot/NatAdd.lean` to prove your new version still meets `natAddC`

This is fundamentally different from con-agua where you edit L code and the compiler generates assembly. In Doppio, you edit assembly directly and must manually update the proofs.
