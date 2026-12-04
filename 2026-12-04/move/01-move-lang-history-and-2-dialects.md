> smart contracts `move` language history:
>
> 1. this guy https://github.com/sblackshear created https://github.com/move-language/move
>
> 2. which then was moved to https://github.com/move-language/move-on-aptos/tree/main (completely same repo)
>
> ...

----------

Here is the full picture of how the Move repositories split, why you saw what you saw in GitHub, and how the **two main surviving dialects (Aptos Move 2 vs. Sui Move 2024)** diverged in grammar, type systems, and formal verification.

---

### 1. Direct Answers to Your Questions

#### What is `github.com/move-language/move-sui`?
`move-language/move-sui` is a **stale subtree mirror** of `MystenLabs/sui/external-crates/move`.
When `move-language/move` was archived on May 4, 2024, the maintainers wanted standalone mirrors so people wouldn't have to clone massive blockchain monorepos just to read Move:
* `move-language/move-on-aptos` mirrored `aptos-labs/aptos-core/third_party/move`.
* `move-language/move-sui` mirrored `MystenLabs/sui/external-crates/move`. (Notice the PR numbers in your `move-sui` screenshot—`#17218`, `#17164`, `#16824`—those are `MystenLabs/sui` PR numbers from mid-2024.)

Both mirrors stopped syncing (`move-sui` in Aug 2024, `move-on-aptos` in Jan 2025). **Neither is maintained anymore.**

#### How is `MystenLabs/sui` powered? (Is it a spiritual child or the real Move crates?)
It uses the **real Move codebase**, not a clean-room reimplementation. You didn't find it in `MystenLabs/sui/crates/` because:
1. `crates/` holds **Sui-specific** wrappers and node crates (`sui-move`, `sui-move-build`, `sui-move-lsp`, `sui-types`, etc.), whereas the actual Move toolchain lives in **`external-crates/move/`** (`external-crates/move/crates/move-compiler`, `move-core-types`, `move-binary-format`, `move-bytecode-verifier`, `move-vm-runtime`, etc.).
2. You couldn't find `z3_termination_problem.smt` because **Mysten Labs removed `move-prover` (Boogie/Z3)** from `external-crates/move/` (while Aptos kept and heavily expanded it).

---

### 2. Repository Lineage & Status Map

```text
facebook/libra -> diem/diem -> move-language/move (2019–2024, ARCHIVED May 2024)
   │
   ├──► aptos-labs/move (early standalone Aptos fork, ARCHIVED June 2025)
   │       └──► aptos-labs/aptos-core/tree/main/third_party/move  [ACTIVE: Aptos Move 2.x]
   │               └──► move-language/move-on-aptos (STALE mirror, Jan 2025)
   │               └──► movement-network/* (downstream forks)
   │
   ├──► MystenLabs/sui/tree/main/external-crates/move             [ACTIVE: Sui Move 2024]
   │       └──► move-language/move-sui (STALE mirror, Aug 2024)
   │       └──► iotaledger/iota/tree/develop/external-crates/move (downstream syncs from Sui)
   │
   └──► anza-xyz/move (Solana/Anza fork of original Move)
```

| Repository | Status | Role |
| :--- | :--- | :--- |
| **`move-language/move`** | Archived (May 2024) | Original Diem/Libra Move ("Move 1" / Move 2020). |
| **`aptos-labs/move`** | Archived (Jun 2025) | Early Aptos fork before moving inside `aptos-core`. |
| **`move-language/move-on-aptos`** | Stale (Jan 2025) | Mirror of `aptos-core/third_party/move`. |
| **`move-language/move-sui`** | Stale (Aug 2024) | Mirror of `MystenLabs/sui/external-crates/move`. |
| **`aptos-labs/aptos-core`** (`third_party/move/`) | **Active Source of Truth** | **Move 2** (`2.0`–`2.4`), `move-compiler-v2`, Move Prover (Boogie + **Lean 4**!). |
| **`MystenLabs/sui`** (`external-crates/move/`) | **Active Source of Truth** | **Move 2024 Edition**, `move-compiler`, `tree-sitter-move`, `sui-execution`. |

---

### 3. Language Design & Grammar Evolution (for a Language Designer)

#### Phase 0: Original Move ("Move 1" / Diem Move)
Move was designed by Sam Blackshear et al. as a **resource-oriented bytecode + source language** combining Rust-like syntax with linear/affine type discipline:
* **Abilities instead of traits/typeclasses**: Structs declare a subset of `{copy, drop, store, key}`. Without `copy` or `drop`, values are strictly **linear** (must be explicitly unpacked/moved).
* **Bytecode-level safety**: Unlike Rust (which erases ownership/lifetimes before LLVM IR), Move enforces type safety, reference exclusivity (`&` vs `&mut`), and resource linearity in its **bytecode verifier** (`move-bytecode-verifier`) via abstract interpretation over operand stacks and a borrow graph.
* **Global Storage Model**: Move 1 had built-in global storage primitives (`move_to`, `move_from`, `borrow_global`, `borrow_global_mut`, `exists`) keyed by `(address, Type)`. Functions accessing global storage had to declare effect-like `acquires T` annotations in their signature.
* **Specification Language (MSL)**: Integrated `spec` blocks alongside Move code (`ensures`, `aborts_if`, `invariant`) verified by translating Move AST -> Boogie -> Z3.

---

#### The Great Split: Why Two Dialects?
When Diem shut down, the original Move team split mainly into **Aptos** and **Mysten Labs (Sui)**. The languages diverged first at the **storage/semantics layer**, and then both independently redesigned their **surface grammars** in 2024–2026:

##### Dialect A: Aptos Move (`Move 2.0` → `Move 2.4`, 2024–2026)
Aptos kept Diem's global storage model (`move_to`, `borrow_global`) and built **`move-compiler-v2`** (default since Jan 2025), unifying the compiler AST with the Move Prover's `move-model`.

Key grammar & type-system additions:
* **Sum types (`enum`) & `match`** (2.0, extended in 2.4): Algebraic data types with pattern matching, guards, literal/range patterns (`lo..hi`, `lo..=hi`), and matching through `&` / `&mut` references.
* **Receiver-style method syntax** (2.0): Declared directly on the function signature via `self`:
  ```move
  public fun Token.transfer(self: &mut Token, to: address) { ... }
  ```
* **First-class Function Values / Closures** (2.2): Unlike Sui's compile-time macros, Aptos added **runtime function values and lambdas** (`|x| ...`, typed as `|T1| T2 has copy + drop`) that can be passed as arguments and **stored inside structs/resources**.
* **Inferred `acquires`** (2.2): `acquires T` effect annotations became optional.
* **Visibility on types & constants** (2.4): `public struct`, `public enum`, `package struct`, allowing cross-module construction, destruction, and pattern matching.
* **Signed integers** (`i8`..`i256`) (2.3), **index notation** (`Resource[addr]`, `v[i]`) (2.0), **positional structs** (`struct S(u64)`) (2.0), **loop labels** (2.1), and formatted `abort` / `assert!` messages (2.4).

**Special note for a Lean researcher (`Verex` & `RustMV`)**:
* In `aptos-core/third_party/move`, Wolfgang Grieskamp's team built **Verex** (`move-prover --lean`), a **Lean 4** verification backend for Move (replacing/complementing Boogie/Z3) with compositional specs for higher-order closures, frame conditions (`reads_of` / `modifies_of`), and two-state specs. *(Note: in late 2026 PR `#21021`, `[prover] Verex: move the Lean tree to its own repository`, they began factoring the Lean tree out of `aptos-core`.)*
* They are also experimenting with **`mono-move`** and **RustMV** (compiling safe sequential Rust onto MoveVM bytecode).

---

##### Dialect B: Sui Move (`Move 2024 Edition`)
Mysten Labs (led by Sam Blackshear) **removed global storage instructions** (`move_to`, `borrow_global`, `acquires`) entirely. Instead, Sui uses an **Object-centric model**: structs with `key` ability must carry `id: UID`, live in Sui's distributed object store, and are passed explicitly as transaction inputs.

Key grammar & type-system choices in **Move 2024** (specified in `edition = "2024"` in `Move.toml`):
* **Module Labels**: `module pkg::my_mod;` at the top of a file removes the outer `{ ... }` indentation block.
* **Explicit `let mut`**: Rust-style immutable-by-default bindings (`let mut x = 0;`). (Aptos Move 2 still allows mutating any `let` binding without `mut`.)
* **Strict Encapsulation**: Structs require `public struct` / `public enum`, and visibility uses `public(package)` instead of `public(friend)`. However, struct fields and enum constructors remain strictly **module-private** (unlike Aptos 2.4).
* **Method syntax via `use fun` aliases**: Instead of Aptos's `fun Type.method(self: ...)`, Sui introduces `use fun` declarations to bind any free function as a method (locally or publicly):
  ```move
  public use fun withdraw_coin as Coin.withdraw;
  ```
* **Syntactic Index Desugaring**: Marked with `#[syntax(index)]`, `&x[i]` / `&mut x[i]` / `x[i] = v` desugar syntactically to `.borrow(i)`, `.borrow_mut(i)`, `.assign(i, v)`.
* **Hygienic `macro fun` (Compile-time macros + syntactic lambdas)**: Instead of adding closures to the MoveVM bytecode (like Aptos 2.2), Sui Move 2024 keeps the VM first-order and introduces **macro functions** (`public macro fun map<$T, $U>(..., $f: |$T| -> $U)`):
  * Type parameters prefixed with `$` are syntactic/unconstrained during expansion;
  * Normal `$x` arguments are **call-by-name** (lazily substituted AST expressions);
  * Lambda arguments `$f: |...| -> ...` are expanded inline at compile time, enabling `do!`, `map!`, `filter!`, and control flow (`break`/`return` inside macro blocks) with zero VM changes.
* **Enums & `match`**: Supported for value types (structs with `key` objects remain structs).

---

### 4. Side-by-Side Grammar & Architecture Comparison

| Dimension | Original Move (2019–2022) | Aptos Move (`2.0`–`2.4`) | Sui Move (`2024 Edition`) |
| :--- | :--- | :--- | :--- |
| **State Model** | Global `(address, Type)` map (`move_to`, `borrow_global`) | Global `(address, Type)` map + Objects (`0x1::object`) | Pure Object model (`key` + `UID`), no global storage ops |
| **Module Syntax** | `module a::b { ... }` | `module a::b { ... }` | `module a::b;` (label) or `{ ... }` |
| **Mutability** | `let x` is mutable | `let x` is mutable | `let mut x` required for mutation/rebind |
| **Methods** | None (`Mod::fn(&mut x)`) | `fun T.f(self: &mut T)` | `use fun mod::f as T.f;` |
| **Higher-Order** | None | First-class runtime closures/function values (2.2) | Compile-time `macro fun` with `$`-params & inline lambdas |
| **Sum Types** | None | `enum` + `match` (with range/literal/ref patterns) | `enum` + `match` (non-`key` data types) |
| **Package Visibility** | `friend` / `public(friend)` | `public(package)` / `package` (plus type visibility in 2.4) | `public(package)` (functions only; fields stay private) |
| **Formal Verification** | Move Prover (Boogie -> Z3) | Move Prover (Boogie/Z3 + **Verex Lean 4** backend) | Removed Prover; static compiler lints & bytecode verifier |

---

### 5. Where to Read the Grammars Directly

If you want to inspect the concrete parsers, ASTs, and formal grammars:

* **Sui Move 2024**:
  * Lexer, hand-written recursive-descent parser & AST: `external-crates/move/crates/move-compiler/src/parser/{lexer.rs, syntax.rs, ast.rs}` in `MystenLabs/sui`.
  * Maintained **Tree-sitter grammar** (very clean to read): `external-crates/move/tooling/tree-sitter/grammar.js` (and `src/grammar.json`) in `MystenLabs/sui`.
* **Aptos Move 2.x + MSL (Specification Language)**:
  * Parser & AST: `third_party/move/move-compiler/src/parser/` and `third_party/move/move-compiler-v2/` in `aptos-labs/aptos-core`.
  * Specification language & unified typed AST (`move-model`): `third_party/move/move-model/` in `aptos-labs/aptos-core`.
  * Lean 4 verification IR (`Verex`): Look at recent `aptos-core` commits around `#21021` (`third_party/move/lean/verex-ir/`, `verex-move/`) to see where the Lean repo was split out.
