Here is a detailed breakdown of the directory structure of `/home/srghma/projects/Lean0` and the purpose of its files, organized by their role in the project's pipeline.

---

### 📦 Root Configuration
- **`Cargo.toml` / `Cargo.lock`**: Rust workspace configuration. The project is a multi-crate Rust workspace.
- **`flake.nix` / `flake.lock`**: Nix flake configuration for reproducible builds, ensuring the correct versions of Rust, Lean, and MM0 tools are used.
- **`README.md`**: Project overview, explaining the goal (translating `nanoda` traces to MM0 proofs) and the metatheoretic results (consistency via a TG set-theoretic model).

---

### 🦀 Core Rust Crates

#### 1. `lean0/` (The Certificate Generator)
This is the main crate that hooks into a modified `nanoda` kernel to intercept type-checking steps and generate Metamath Zero (MM0) proof certificates.
- **`src/lib.rs`**: Module declarations.
- **`src/elab.rs`**: Elaboration logic. Maps `nanoda`'s internal state and expressions to MM0 terms.
- **`src/gen.rs`**: Proof generation. Constructs the actual MM0 derivation steps (axiom applications, modus ponens, etc.).
- **`src/induct.rs`**: **Crucial module**. Handles the MM0 schema for inductive types. It verifies that the kernel's inductive block matches the spec's `ind_wf` (well-formedness) and generates the necessary typing and iota-reduction lemmas.
- **`src/natlit.rs` / `src/natrec.rs`**: Handles the "accelerated" arithmetic for large `Nat` literals, translating kernel bignum operations into MM0 arithmetic rules (`badd`, `bmul`, etc.) without unary step-by-step reduction.
- **`src/names.rs` / `src/costs.rs`**: Name mangling (to avoid MM0 keyword clashes) and cost/complexity tracking for proof generation.
- **`src/bin/lean0/`**: The CLI binary entry points (`main.rs`, `generate.rs`) that orchestrate reading the NDJSON, running the instrumented kernel, and writing the `.mm0` output.
- **`baked/`**: Contains pre-baked `Baked.lean` and `baked.ndjson` files, likely used for bootstrapping, testing, or providing a known-good baseline environment.

#### 2. `lean0-check/` (The Statement Checker & Verifier Bridge)
A separate crate focused on validating the generated output and interfacing with the set-theoretic model.
- **`src/lib.rs`**: Core checking logic.
- **`src/statements.rs` / `src/joined.rs`**: Parses and joins the generated MM0 statements, ensuring they form a coherent, well-formed proof tree.
- **`src/tg.rs`**: Logic specifically for checking that the generated proofs align with the Tarski-Grothendieck (TG) set-theoretic model definitions.
- **`src/summary.rs`**: Generates human-readable summaries of the verification results.

#### 3. `mm0kit/` (Metamath Zero Toolkit)
A reusable Rust library for parsing, manipulating, and analyzing Metamath Zero files. It is the engine that reads the `.mm0` spec and proofs.
- **`src/lib.rs` / `src/parse.rs`**: Parser for MM0 syntax.
- **`src/env.rs`**: Manages the MM0 environment (sorts, terms, axioms, theorems).
- **`src/horn.rs`**: A Horn clause prover/solver, used to automatically derive trivial lemmas in the MM0 spec without writing them out manually.
- **`src/modes.rs`**: Checks "moding" (input/output argument classification) to ensure MM0 relations are well-formed and deterministic.
- **`src/lean.rs` / `src/level.rs`**: MM0-specific utilities tailored to Lean's syntax (e.g., handling universe levels).

---

### 📜 The Trusted Specification (`spec/`)
This directory contains the **axiomatic foundation** of the project. These `.mm0` files are the actual logical rules that the tiny `mm0-c` verifier checks.
- **`lean.mm0`**: The master file that imports the four core Lean theory files.
- **`lean-core.mm0`**: Defines de Bruijn indices, expressions, contexts, typing (`⊢`), and definitional equality (`≈`).
- **`lean-ind.mm0`**: The schema for inductive types (parameters, indices, constructors, recursors, and iota rules).
- **`lean-quot.mm0`**: Axioms for quotient types (`Quot.mk`, `Quot.lift`, `Quot.ind`).
- **`lean-lit.mm0`**: Axioms for accelerated `Nat` literal arithmetic.
- **`lib.auf`**: "Aufbau" proof scripts. Hand-written or semi-automated MM0 proofs of basic lemmas needed to bootstrap the system.

#### `spec/tg/` (Tarski-Grothendieck Set Theory Model)
This is the **consistency proof**. It defines a model of Lean's type theory inside TG set theory, proving that if TG is consistent, so is `lean.mm0`.
- **`tg.mm0` / `tg/`**: Top-level TG axioms and the main model definition.
- **`tg/set/`**: Foundational set-theoretic constructions (ordinals, universes, pairs, sequences, trees, arithmetic, Hartogs number, least fixed points).
- **`tg/model/`**: The actual interpretation of Lean constructs into sets (e.g., `model-ind.mm0` interprets inductives as fixed points, `model-quot.mm0` interprets quotients as equivalence classes).
- **`tg/encoding/`**: Technical lemmas about how Lean terms are encoded as sets.
- **`tg/readback/`**: Proofs that the set-theoretic model correctly "reads back" to the expected Lean behavior (e.g., `model-fo.mm0` for first-order logic, `model-set.mm0` for the cumulative hierarchy).

#### `spec/examples/`
Tiny, self-contained MM0 proofs (like Church numerals or basic constants) used to test that the `lean-core.mm0` spec is usable and well-moded.

---

### 🛠️ Tooling & Automation

#### `scripts/`
Shell and Python scripts that orchestrate the complex verification pipeline:
- **`nanoda.sh`**: Runs the patched `nanoda` kernel on an export.
- **`baked.sh` / `baked.py`**: Scripts to generate or manage the baked baseline data.
- **`check.sh` / `check-parts.sh`**: Runs the MM0 verifier (`mm0-c`) on the generated proofs.
- **`tg-check.sh` / `tg-lean.py`**: Scripts to verify the TG set-theoretic model or translate between Lean exports and TG model inputs.
- **`mutate-export.py`**: A fuzzing/mutation tool. It deliberately corrupts the NDJSON export to ensure the MM0 verifier *correctly rejects* invalid proofs (testing negative soundness).
- **`spec-page.py`**: Generates the HTML documentation for the MM0 spec (outputting to `docs/`).

#### `patches/`
- **`nanoda_lib.patch`**: A git patch applied to the external `nanoda_lib` repository. It adds the "tracing" hooks that allow `lean0` to intercept and record every step of the kernel's unification and reduction process.

#### `notes/`
- **`audit-lean-mm0.md`**: **The most important human-readable document.** It is a line-by-line audit mapping every single axiom in `spec/lean-core.mm0` to its justification in Lean/Lean4Lean. It proves *why* the MM0 spec is a sound representation of Lean's kernel.

#### `docs/`
- **`index.html`**: The generated static website documenting the MM0 specification (using `JuliaMono` font for clean mathematical rendering).

---

### 🧪 Testing (`tests/`)
- **`tests/lean/`**: A suite of Lean 4 files designed to exercise specific, tricky parts of the kernel (e.g., `Nested.lean` for nested inductives, `Lit.lean` for large numerals, `PropProj.lean` for projection in `Prop`, `Illegal.lean` for things that *should* fail).
- **`tests/lake/`**: A minimal Lean project (`lakefile.toml`, `Demo.lean`) used to test the `lean4export` pipeline end-to-end.
- **`tests/lean/heavy/`**: Stress tests (e.g., `LitHeavy.lean`) with massive numerals to ensure the accelerated arithmetic (`natlit.rs`) works and doesn't time out.

---

### Summary of the Data Flow
1. **`tests/lean/`** → compiled and exported to NDJSON.
2. NDJSON + **`patches/nanoda_lib.patch`** → instrumented `nanoda` runs, producing a trace.
3. **`lean0/`** (Rust) reads the trace and uses **`mm0kit/`** to generate a `.mm0` proof file.
4. **`scripts/check.sh`** runs `mm0-c` to verify the proof against **`spec/lean.mm0`**.
5. The soundness of `spec/lean.mm0` is guaranteed because it is modeled in **`spec/tg/`**, which is also verified in MM0, as documented in **`notes/audit-lean-mm0.md`**.
