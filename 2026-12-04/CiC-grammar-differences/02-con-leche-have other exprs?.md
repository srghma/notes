Based on the analysis of the repository, ConLeche uses **three distinct layers** of expression-like datatypes, moving from raw stream parsing to the verified kernel. It deliberately **does not reuse `Lean.Expr`** to maintain a clean, type-safe, and verification-friendly boundary.

Here is the breakdown of the expression-like datatypes used in the repo:

---

### 1. The Core Kernel Expression: `ConLeche.Expr`
**Location:** `ConLeche/Kernel/Expr.lean`

This is the primary term representation used by the kernel checker. It is a simplified, hardened version of `Lean.Expr`.

```lean
inductive Expr where
  | bvar (i : Nat)                              -- Bound variable (de Bruijn index)
  | fvar (idx : Nat) (type : Expr)              -- Free variable (de Bruijn level + explicit type)
  | sort (u : Level)                            -- Universe level (Prop, Type u, Sort u)
  | const (n : Name) (us : List Level)          -- Constant with universe instantiation
  | app (f a : Expr)                            -- Function application
  | lam (type body : Expr)                      -- Lambda abstraction (no binder name/info)
  | forallE (type body : Expr)                  -- Dependent function type (no binder name/info)
  | letE (type value body : Expr)               -- Let expression (no declName/nondep flag)
  | lit (l : Literal)                           -- Literal (Nat, String, ByteArray)
  | proj (structName : Name) (idx : Nat) (e : Expr) -- Structure projection
```

**Key Design Choices:**
- **No `mvar` or `mdata`**: Metavariables and metadata are elaborator features and never reach the kernel.
- **Type-safe `fvar`**: Unlike `Lean.Expr` (which stores only an `FVarId` and relies on a separate `LocalContext`), ConLeche's `fvar` carries its type directly. This makes the local context implicit and the term self-contained.
- **Hybrid De Bruijn**: Uses de Bruijn **indices** for `bvar` (counting up from the binder) and de Bruijn **levels** for `fvar` (counting from the outermost context), following the `nanoda` prover's efficient substitution model.
- **Packed Data Word**: Every `Expr` node has a computed `data : UInt64` field that packs a 32-bit hash, loose-bvar bound, fvar range, and a "has level params" flag, enabling $O(1)$ hashing and bound checks.

---

### 2. The Frontend Stream Representation: `ConLeche.Frontend.ExprRec`
**Location:** `ConLeche/Frontend/Scan/Records.lean`

When parsing `.olean` files (via the `lean4export` NDJSON dialect), the checker does not immediately build `ConLeche.Expr`. Instead, it parses into an index-based intermediate representation.

```lean
inductive ExprRec where
  | bvar (k : Nat)
  | sort (u : Nat)
  | const (name : Nat) (us : List Nat)          -- Indices into the name/level pools
  | app (fn arg : Nat)                          -- Indices into the expression pool
  | lam (name : Nat) (binderInfo : BinderInfoRec) (type body : Nat)
  | forallE (name : Nat) (binderInfo : BinderInfoRec) (type body : Nat)
  | letE (name : Nat) (type value body : Nat) (nondep : Bool)
  | proj (typeName idx struct : Nat)
  | natVal (n : Nat)                            -- Parsed directly, not yet wrapped in Literal
  | strVal (s : String)
  | byteArrayVal (b : ByteArray)
```

**Purpose:**
- **Lazy Resolution**: Uses `Nat` indices (pointers into linear arrays of names, levels, and expressions) instead of direct references. This allows the frontend to parse gigabyte-sized `.olean` files in a single pass without building a massive, interconnected AST in memory.
- **Faithful to Stream**: Retains fields like `name`, `binderInfo`, and `nondep` that the kernel will ultimately discard, ensuring the parser can validate the stream's schema before resolution.

---

### 3. The Resolved Frontend Entry: `ConLeche.Frontend.CEntry`
**Location:** `ConLeche/Frontend/Olean/Lazy.lean`

After the `ExprRec` indices are resolved (looking up names, levels, and sub-expressions), they are materialized into this structure, which bridges the frontend and the kernel.

```lean
structure CEntry extends CEntryF Name Expr where
  uses : Subarray Name := (#[] : Array Name).toSubarray
```
*(Where `CEntryF` is a generic container for constant metadata, type, and value).*

---

### 4. Top-Level Declarations: `ConLeche.Declaration`
**Location:** `ConLeche/Kernel/Env.lean`

Expressions do not exist in a vacuum; they are wrapped in declarations that populate the `Env` (environment).

```lean
inductive Declaration where
  | axiomDecl (val : ConstantVal)
  | defnDecl (val : ConstantVal) (value : Expr) (hint : ReducibilityHint)
  | thmDecl (val : ConstantVal) (value : Expr)
  | opaqueDecl (val : ConstantVal) (value : Expr)  -- Checked but never unfolded
  | indDecl (block : List ConstantInfo) (numParams : Nat) -- Inductive block
  | quotDecl (kind : QuotKind) (val : ConstantVal)        -- Quotient primitive
```

---

### Summary of the Pipeline

```mermaid
graph LR
    A[.olean NDJSON Stream] --> B(Scanner)
    B --> C["ExprRec / DeclRec<br/>(Index-based, lazy, retains all stream fields)"]
    C --> D{Semantic Layer / applyLine}
    D --> E["CEntry<br/>(Resolved: Nat indices → Name / Expr)"]
    E --> F["ConLeche.Expr / Declaration<br/>(Kernel-ready: no mvar/mdata, type-safe fvar, packed hash)"]
    F --> G((Kernel Checker))

    style C fill:#fff9c4,stroke:#f57f17
    style E fill:#e1f5fe,stroke:#01579b
    style F fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

### Why Not Just Use `Lean.Expr`?
As stated in `ConLeche/Kernel/Expr.lean`'s docstring:
> *"We deliberately do not reuse `Lean.Expr`: our own inductive has no cached metadata, which keeps the verification story clean."*

By owning the `Expr` definition, ConLeche guarantees:
1. **No hidden state**: No `mdata` or C++-side cached pointers that are hard to reason about in Lean.
2. **Explicit contexts**: `fvar` carries its type, eliminating the need to thread and validate a separate `LocalContext` during kernel operations.
3. **Deterministic hashing**: The packed `UInt64` word ensures α-equivalence checks are $O(1)$ and structurally identical to the official C++ kernel's behavior.
