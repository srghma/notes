TODO read https://verdagon.dev/grimoire/grimoire#the-list (found here in google https://news.ycombinator.com/item?id=40744910)

from Derek Dreyer (not Mattew):
- formally verified https://gitlab.mpi-sws.org/FP/ghostcell
- https://plv.mpi-sws.org/rustbelt/ghostcell/paper.pdf
- https://www.reddit.com/r/rust/comments/p5f78s/ghostcell_separating_permissions_from_data_in_rust/ todo watch video
- https://plv.mpi-sws.org/rustbelt/ghostcell/

Mattew's:
- https://github.com/matthieu-m/ghost-cell/pull/40/changes
- https://github.com/matthieu-m/static-rc/pull/17/changes
- https://github.com/matthieu-m/ghost-collections/pull/1/changes

- https://www.reddit.com/r/rust/comments/1d06gjo/comment/l61qmnw/?context=3 - it uses Ratios like granule

there are also at https://crates.io/search?q=ghost%20cell **GhostCell / token-branded cells / zero-cost interior mutability / recursive or self-referential structures**:

### 1. Invariant-Lifetime Branding (`for<'brand>` / Generativity)
*The core GhostCell idea: use a rank-2 existential lifetime (`for<'brand> FnOnce(Token<'brand>)`) as a compile-time capability/brand, separating permission from data.*
- [`token-cell`](https://github.com/p-avital/token-cell-rs) (2026-09-27) — Ergonomic wrapper/variation around GhostCell.
- [`generativity`](https://github.com/CAD97/generativity) (2026-04-26) — Standalone macro/mechanism for generating unique invariant lifetimes (`'id`) without a closure.
- [`toast-cell`](https://codeberg.org/wackbyte/toast-cell) (2025-07-05) — Minimalist zero-cost type-branded cell with no runtime checks.
- [`ghost-cell`](https://github.com/matthieu-m/ghost-cell) (2024-01-28) — The canonical implementation (`GhostToken<'brand>`, `GhostCell<'brand, T>`).

### 2. Alternative Token Encodings (Type-Keyed, Singleton, Const-Generic)
*Encoding permission-data separation without `for<'brand>` closures—trading existential lifetimes for unique marker types, singletons, or const generics.*
- [`qcell`](https://github.com/uazu/qcell) (2025-09-17) — The classic taxonomy: `QCell` (runtime ID), `TCell` / `TLCell` (unique marker type `T`), `LCell` (lifetime-branded like GhostCell).
- [`cell_wrappers`](https://github.com/inventor200/cell_wrappers) (2025-03-05) — Ergonomic macros for `TCell` / `TLCell`.
- [`token-ref-cell`](https://github.com/ZettaScaleLabs/token-ref-cell) (2024-08-31) — External token synchronization for interior mutability.
- [`frankencell`](https://github.com/spencerwhite/frankencell) (2023-02-07) — Uses `const` generics as the cell key instead of lifetimes or marker types.
- [`cell-family`](https://github.com/71/cell-family) (2022-12-08) — Unique-owner type families for cheap cell access.
- [`tokenlock`](https://github.com/yvt/tokenlock) (2022-06-12) — Decouples permissions from data using explicit token types.
- [`singleton-cell`](https://gitlab.com/jcarr0/scell) (2022-05-02) — Uses any singleton type as the key instead of a `'brand` lifetime.

### 3. Generalized Capabilities, Multi-Token, & Static Alias Proofs
*Moving beyond a single global `GhostToken` to splittable capabilities, multi-token proofs, or static topology validation.*
- [`melinoe`](https://github.com/ryancinsight/melinoe) (2026-11-28) — Zero-sized, branded, **multi-token** phantom capabilities for compile-time data-access and thread-synchronization proofs (generalized GhostCell).
- [`ordag`](https://github.com/rhetro/ordag) (2026-11-28) — Static alias proofing over DAGs: validates graph topology before execution to eliminate runtime borrow checks.
- [`threadteam`](https://github.com/tensor4all/threadteam-rs) (2026-11-22) — Splittable, non-`Clone` `Exec` token for barrier-capable thread teams (substructural capability splitting).

### 4. Fractional Permissions & Compile-Time Reference Counting
*Linear/affine types and fractional ownership (`NUM / DEN`) in Rust's type system, enabling cyclic structures ("tying the knot") without runtime refcounts.*
- [`rec_cell`](https://github.com/ivan-shrimp/rec-cell) (2026-07-16) — Zero-cost borrow-checking of aliased references with cyclic construction.
- [`static-rc`](https://github.com/matthieu-m/static-rc) (2025-05-18) — Compile-time reference counting (`StaticRc<T, NUM, DEN>`) + `lift` for tying the knot.
- [`recursive_reference`](https://github.com/noamtashma/recursive_reference) (2021-06-23) — Safe traversal/walking over recursive structures.

### 5. Invariant-Lifetime Branding Beyond Cells
*Applying `for<'brand>` generativity to other verification problems (bounds checks, GC heaps, determinism).*
- [`branded-index`](https://github.com/dahankzter/branded-index) (2026-11-18) — Pay bounds checks once at validation using branded indices.
- [`j8gc`](https://github.com/0x00-Community/j8) (2026-11-16) — Generational, moving/compacting parallel GC using a `'gc` brand lifetime.
- [`arkhe-kernel`](https://github.com/aceamro/ArkheKernel) (2026-06-10) — Deterministic microkernel using an invariant-lifetime shell brand.

### 6. Real-World Case Studies Built on GhostCell
*Concrete examples of how GhostCell scales to non-trivial data structures and algorithms.*
- [`gaia-mesh`](https://github.com/ryancinsight/gaia) (2026-11-20) — Watertight CFD mesh generation, GhostCell-permissioned.

### 7. Contrasts & Baselines (Runtime / Deferred / Self-Referential)
*Useful as a comparison point for what happens when you don't use compile-time branding.*
- [`borrow_lite`](https://github.com/cipansor/Borrow-Lite) (2026-11-02) — Ergonomic `Rc<RefCell<T>>` / `Arc<RwLock<T>>` with conflict diagnostics.
- [`self_cell`](https://github.com/Voultapher/self_cell) (2026-07-16) — Proc-macro-free self-referential structs in stable Rust.
- [`deferred-cell`](https://github.com/BernardIgiri/deferred-cell) (2026-03-03) — Single-assignment weak reference wrapper for cyclic node graphs with late initialization.
- [`flexcell`](https://github.com/haruleekim/flexcell) (2025-03-19) — Flexible cell for circumventing double-borrow issues.
- [`loopcell`](https://gitlab.com/infomorphic-matti/loopcell) (2024-08-16) — Cell for multiple routes of access used one-at-a-time in sequence.
