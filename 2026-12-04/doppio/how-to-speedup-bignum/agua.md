To improve the speed of the bignum implementation in `con-agua`, you **must modify the L source code** (the `.lean` files), **not** the `.s` file.

Here is exactly where to find it, why, and how to make changes.

---

### 1. Where to find the Bignum Algorithm
The bignum (large integer) arithmetic is implemented in the `ConAgua/Arena/` directory in files starting with `Nat`. These files are written in the **L language** (using Lean macros like `lfn` to define L functions).

Key files to examine:
* **`ConAgua/Arena/NatAdd.lean`**: Addition and normalization (`nat_add`, `nat_trim`).
* **`ConAgua/Arena/NatMul.lean`**: Multiplication (`nat_mul`, `nat_mul_lit`).
* **`ConAgua/Arena/NatDiv.lean`**: Division and modulo (`nat_divmod`, Knuth's Algorithm D for multi-limb division).
* **`ConAgua/Arena/NatShl.lean` / `NatShr.lean`**: Bitwise shifts.
* **`ConAgua/Arena/NatLeaf.lean`**: The low-level, unrolled loop bodies (the "leaves") for operations like `add_n`, `add_1`, `mul_n`, etc.

### 2. Why you MUST NOT edit `checker.s`
`checker.s` is a **committed, generated artifact**. It is the output of the verified compiler (`ConAgua/Compiler/`).
* If you edit `checker.s` manually, your changes will be **overwritten** the next time you run `make regen`.
* More importantly, the entire security guarantee of `con-agua` relies on the theorem `compile_correct`, which proves that the assembly in `checker.s` perfectly simulates the L code. If you change the assembly without changing the L code and re-running the verified compiler, the proof will fail, and the binary will no longer be trusted.

### 3. What the L Code Looks Like
Here is an excerpt from `ConAgua/Arena/NatAdd.lean` showing how bignum addition is written in L:

```lean
/-- `add_n` over the limbs both operands have, `add_1` over the rest of the longer one, the carry
limb, `nat_trim`. The passes are leaves (`NatLeaf.lean`). -/
@[no_expose, l_impl ConRon.Arena.natBinOpResult]
def natAdd : FunDecl := lfn (oa, la, ob, lb) locals (top, n, c, pt, pb) {
  top := CTL.u64[0];          -- Read current top of the pool
  pt := ⦃top⦄.tier;           -- Get the tier (0 or 1)
  pb := ⦃top⦄.idx;            -- Get the index within the tier
  n := la;
  if la < lb { n := lb };     -- n = max(la, lb)
  if len(POOL⟨pt⟩) - pb <= n { abort }; -- Bounds check: abort if no room

  ⟪addCore⟫;                  -- Execute the core addition loop (defined above)

  n := call nat_trim(top, n + 1); -- Normalize: strip trailing zero limbs
  CTL.u64[0] := top + n;      -- Update the pool top
  return n                    -- Return the new length
}
```
*Notice the L-specific syntax:* `POOL⟨pt⟩[pb]` for tiered array access, `call` for function invocation, and `abort` for explicit failure.

### 4. How to Improve Speed (The Workflow)
If you want to optimize a bignum operation (e.g., making `nat_add` faster by reducing loop overhead or improving carry propagation), follow this exact workflow:

**Step 1: Modify the L code**
Edit the relevant file, e.g., `ConAgua/Arena/NatAdd.lean` or `ConAgua/Arena/NatLeaf.lean`.

**Step 2: Regenerate the whole program**
Because the whole checker is compiled as one giant `Prog`, you must regenerate it:
```bash
cd /home/srghma/projects/con-agua
python3 scripts/checker_prog.py
```

**Step 3: Rebuild the Lean code**
```bash
scripts/lake build ConAgua.Checker.ProgI
```
*(This will type-check your new L code and run the `vcgen` (verification condition generator) to ensure your changes are still provably correct.)*

**Step 4: Regenerate the assembly**
Run the verified compiler to emit the new `checker.s`:
```bash
python3 scripts/asm_file.py
# Or simply: make regen
```

**Step 5: Test the performance**
Compile the new binary and run your benchmarks:
```bash
make
./checker --jobs=16 your_large_mathlib_export.ndjson
```

### Summary of the Optimization Constraint
Because every L function must be proven to refine its `con-ron` twin (via the `@[l_impl ConRon.Arena.xxx]` attribute), **your optimizations must preserve the exact same observable behavior and memory safety guarantees**. You can change *how* the loops are structured or how carries are computed, but you cannot change the fundamental algorithm in a way that breaks the existing refinement proofs without also updating the corresponding proof scripts in `ConAgua/Arena/Nat*.lean`.
