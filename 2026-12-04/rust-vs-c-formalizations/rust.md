# Rust formal verification — tools & pipelines

Survey of formal verifiers for Rust, with focus on **Lean-based** tools (since
we care about Rust → Lean translation, like Aeneas does for `MIR → LLBC → Lean`).

Search source: `c_scanner/search_rust_verif.py` (see "Search methodology" at the end).

---

## TL;DR — the three Lean-based tools

| # | Repo | ⭐ | Lean files | Backend | Rust→Lean | Unsafe? | Depth |
|---|---|---|---|---|---|---|---|
| 1 | **google/anneal** | **3,549** | **1,329** | Lean 4 | ✅ MIR→Lean + **vendored `lean-miri`** | ✅ **targeted** | full FC |
| 2 | **AeneasVerif/aeneas** | 1,416 | ~500 | Lean 4 | ✅ MIR→LLBC→Lean | ❌ safe-only | full FC |
| 3 | **JaviMuller/MiniRust-to-Lean** | 2 | 63 | Lean 4 | ✅ Rust→MIR→minimised MiniRust→Lean `Program` | ⚠️ single-thread subset | executable spec + 13 triples |

Everything else (Verus, Creusot, Prusti, Kani, Miri, RefinedRust) is SMT / Coq /
interpreter — **none produce Lean**.

---

## 🥇 Lean-based (Rust → Lean)

### **google/anneal** — Lean 4, unsafe-targeted, 3,549 ⭐
The flagship Lean-Rust project. *"Formal verification for Rust programs in Lean 4."*

- **Backend:** 🟢 **Lean 4** — every obligation is a Lean 4 proof checked by the kernel
- **Pipeline:** `rustc` **MIR** → `MirTy` / `Program` data types in `correspondence/Anneal/` → Lean theorems
- **Reference semantics:** ✅ **mechanised MIR semantics in Lean** (`theory/`, ~525 paths), refinement/fault-equivalence proofs against pinned **`lean-miri`** (vendored, 637 paths) and **`MiniRust`** (vendored)
- **Source integration:** 🔴 **not** a macro DSL — specs live **out-of-line in Lean modules** (via `tools/anneal-spec/`); inline Rust spec syntax is on the roadmap
- **Unsafe coverage:** ✅ **the explicit target**
- **Trust model:** small TCB under `trusted/` (237 paths) with explicit `THREAT_MODEL.md`, `PRINCIPLES.md`, and continuous differential testing vs real `rustc`/Miri
- **Status:** 🔥 **alpha**, extremely active (pushed 2026-12-10)

**🎯 Why it matters:** the only Lean-based verifier that targets **`unsafe` Rust** at
serious engineering scale. For "Rust formalization vs C formalization", Anneal is the
strongest Lean-side answer.

### **AeneasVerif/aeneas** — Lean 4, mature, safe-only, 1,416 ⭐
The classic MIR→LLBC→Lean translator. *"A verification toolchain for Rust programs."*

- **Backend:** 🧠 **Lean 4**
- **Pipeline:** Rust → MIR → **LLBC** (Low-Level Borrow Calculus) → Lean; proofs written in Lean 4
- **Source integration:** 🔴 clean Rust source — no macro DSL, no annotations in `.rs`. Generated Lean lives separately.
- **Unsafe coverage:** ❌ safe-Rust focus
- **Depth:** full functional correctness (pre/post, loop invariants, panic-freedom)
- **Companions:** `AeneasVerif/charon` (Rust→LLBC extractor), `aeneas-lean-core`, `aeneas-lean-std`, `aeneas-macros` (Lean-side ergonomics)
- **Papers:** "Aeneas: Rust verification by functional translation" (I/O 2022)

### **JaviMuller/MiniRust-to-Lean** — Lean 4, executable spec of MiniRust, 2 ⭐
A Lean 4 **port of MiniRust** (Ralf Jung's reference interpreter for the Rust abstract machine) — an executable interpreter you write Lean theorems over.

- **Backend:** 🟢 **Lean 4** (interpreter + proof layer)
- **Pipeline:** Rust → `rustc` **MIR** → **minimise** → MiniRust JSON → *importer* → `Program` in Lean → `interp` in Lean
- **Source integration:** 🔴 separate — hand-written Lean proofs over the interpreter
- **Unsafe coverage:** ⚠️ single-thread MiniRust spec only; Tree Borrows/threads not ported
- **Coverage:** 86/141 `tests/minirust` agree with `minirun`; **13 worked `{P}s{Q}` triples** in `src/Examples/Triples/` (`CheckedAdd`, `Fibonacci`, `Heap`, `Int2Ptr`, `Max`, `SumTo`, `Swap`, `UncheckedAdd`, …)
- **Status:** early, one developer, but progressing and structurally useful

**🎯 Why it matters:** this is the *executable Lean semantics of the Rust abstract
machine* — the anchor Anneal and Aeneas lean on for their soundness story.
Small but foundational.

---

## 🥈 SMT-based verifiers

### **verus-lang/verus** — 4,090 ⭐
The leading SMT-based Rust verifier.

- **Backend:** SMT (**Z3**)
- **Integration:** 🟢 **`verus! { … }` macro** — specs embedded inline in Rust
- **Unsafe coverage:** ⚠️ partial — safe subset with ghost-state tricks; unsafe largely out-of-scope
- **Depth:** full functional correctness (SMT discharges VCs)
- **Maturity:** production-grade (Microsoft Research, AWS)

### **creusot-rs/creusot** — 2,015 ⭐
SMT via Why3.

- **Backend:** SMT (**Why3** → Z3 / CVC5 / Alt-Ergo / …)
- **Integration:** `#[requires]` / `#[ensures]` attributes on clean Rust; extracts MIR-like WhyML
- **Unsafe coverage:** ⚠️ safe-Rust focus
- **Depth:** full functional correctness
- **Paper:** Denis et al., "Creusot: a Foundry for the Deductive Verification of Rust Programs" (2022)

### **viperproject/prusti-dev** — 1,851 ⭐
SMT via Viper.

- **Backend:** SMT (**Viper** → Silicon/Carbon → Z3)
- **Integration:** `#[requires]` / `#[ensures]` on clean Rust
- **Unsafe coverage:** ⚠️ limited
- **Depth:** functional correctness + borrow-checking via a "permission" model
- **Status:** research prototype, active

---

## 🥉 BMC / interpreter / Coq

### **model-checking/kani** — 3,865 ⭐
Bounded model checker.

- **Backend:** **CBMC** (SAT/SMT), bounded
- **Integration:** 🟢 `#[kani::proof]` proc-macro attribute
- **Unsafe coverage:** ✅ partial — bit-precise CBMC reaches many unsafe patterns
- **Depth:** bounded bug-finding (not full proofs)
- **Use:** AWS on real crypto code

### **rust-lang/miri** — 6,814 ⭐
UB-detection interpreter, **not a verifier**.

- **Backend:** interpreter
- **Purpose:** undefined-behaviour detection (aliasing, provenance, data races)
- **Unsafe coverage:** ✅ primary target
- **Relevance:** complementary — Anneal vendors a Lean port (`lean-miri`) as its semantic anchor

### **plvines/refinedrust** — 5 ⭐
Coq + Iris separation logic.

- **Backend:** **Coq + Iris**
- **Integration:** annotations → Coq model
- **Unsafe coverage:** ✅ **explicitly designed for safe + unsafe Rust**, low-level code
- **Depth:** full functional correctness
- **Relevance:** the strongest *unsafe* story after Anneal, but target is Coq — a `rocq2lean` bridge is conceivable but not built

### **immunant/c2rust**
C → Rust translator, **not a verifier**. Useful as a C↔Rust bridge if you want to lift C-side proofs through Rust.

---

## 📊 Full matrix

| Repo | ⭐ | Backend | Rust→Lean? | Source integration | Unsafe? | Depth | Auto? |
|---|---|---|---|---|---|---|---|
| 🥇 **google/anneal** | 3,549 | **Lean 4** | ✅ MIR→Lean + vendored `lean-miri` | out-of-line `.lean` specs | ✅ targeted | full FC | interactive |
| 🥇 **AeneasVerif/aeneas** | 1,416 | **Lean 4** | ✅ MIR→LLBC→Lean | clean `.rs` + generated `.lean` | ❌ safe-only | full FC | interactive |
| 🥇 **JaviMuller/MiniRust-to-Lean** | 2 | **Lean 4** | ✅ Rust→MIR→MiniRust→Lean `Program` | clean `.rs`, proofs over interp | ⚠️ subset | executable spec + 13 triples | interactive |
| **verus-lang/verus** | 4,090 | SMT (Z3) | ❌ | 🟢 `verus!` macro | ⚠️ limited | full FC | auto |
| **creusot-rs/creusot** | 2,015 | SMT (Why3) | ❌ | `#[requires]`/`#[ensures]` | ⚠️ limited | full FC | semi-auto |
| **viperproject/prusti-dev** | 1,851 | SMT (Viper) | ❌ | `#[requires]`/`#[ensures]` | ⚠️ limited | full FC | auto |
| **model-checking/kani** | 3,865 | CBMC | ❌ | 🟢 `#[kani::proof]` | ✅ partial | bounded | auto |
| **rust-lang/miri** | 6,814 | interpreter | ❌ | none | ✅ primary | UB detection | auto |
| **plvines/refinedrust** | 5 | Coq + Iris | ❌ | annotations | ✅ explicit | full FC | interactive |
| **immunant/c2rust** | 4,865 | — | ❌ | — | n/a | not a verifier | — |

---

## 🧭 Direct answers

### Q1: SMT or Lean-based? Can it be converted to Lean like Aeneas?

**Lean-based (3 tools):**
- **Aeneas** — Rust → MIR → LLBC → Lean, safe-only, mature
- **Anneal** — Rust → MIR → Lean with **mechanised MIR semantics**, unsafe-targeted, alpha, huge
- **MiniRust-to-Lean** — Rust → MIR → minimised MiniRust → Lean `Program`; an executable spec

**Not Lean:**
- SMT — Verus (Z3), Creusot (Why3), Prusti (Viper), Kani (CBMC), Miri (interpreter)
- Coq — RefinedRust (Iris)

No known push to add a Lean backend to any SMT tool.

### Q2: Does it extend `.rs` with macros like Verus?

**🟢 Yes (macro / attribute DSL):**
- Verus — `verus! { … }`
- Kani — `#[kani::proof]`
- Prusti / Creusot — `#[requires]` / `#[ensures]`

**🔴 No (clean `.rs`, separate proof artifact):**
- Aeneas, Anneal, MiniRust-to-Lean — generated/parked `.lean` proofs
- RefinedRust — annotations but not a Rust-macro DSL
- Miri — runs the code, no annotations

---

## 💡 Additional dimensions worth tracking

**D1. Proof import back into Rust?**
Can obligations be discharged in-place (contract-style) or must you maintain a
separate proof artifact?
- **In-place:** Verus, Creusot, Prusti, Kani
- **Side-car:** Aeneas, Anneal, MiniRust-to-Lean, RefinedRust

**D2. Rust feature coverage**
- **Aeneas** — strong on ownership-typed code; gaps in async and closures
- **Verus** — wide safe subset
- **Anneal** — safe + `unsafe`; Profile v2 work on `&dyn`, borrowed slices, raw pointers
- **RefinedRust** — low-level `&mut` / raw pointers via Iris
- **MiniRust-to-Lean** — single-thread only

**D3. Best pipeline for Lean proofs on real Rust**
- **Safe code, mature** → Aeneas
- **Unsafe code, aggressive** → Anneal
- **Formal reasoning about UB / the abstract machine** → MiniRust-to-Lean
- **Unsafe + Coq is acceptable** → RefinedRust (+ a `rocq2lean` bridge)

**D4. Reference semantics — is the Rust MIR semantics mechanised in the same prover?**
- Anneal ✅ (mechanised MIR semantics in Lean, anchored against `lean-miri` + `MiniRust`)
- MiniRust-to-Lean ✅ (is the mechanised semantics)
- Aeneas 🟡 (LLBC extracted by Charon; LLBC semantics not anchored in Lean)
- Verus / Creusot / Prusti 🟡 (trust the MIR→VC encoding)

**D5. TCB / threat model**
- Anneal 🟢 (explicit `THREAT_MODEL.md`, `PRINCIPLES.md`, 4 named TCB components, continuous red-teaming)
- Aeneas 🟡 (small trusted emitter, no explicit TCB doc)
- SMT tools 🟡 (trust VC generator + solver)
- Miri 🟢 (small interpreter, essentially its own spec)

**D6. Unsafe + aliasing models**
- Anneal 🟢 (Profile v2 work on `&dyn`, borrowed slices, raw pointers)
- MiniRust-to-Lean ⚠️ (single-thread; Tree Borrows not ported)
- RefinedRust 🟢 (Iris separation logic)
- Aeneas / Verus / Creusot / Prusti ❌ / ⚠️

---

## 🔧 Search methodology (and why round 1 missed Anneal & MiniRust-to-Lean)

Round-1 queries all had `language:rust` attached to Lean-oriented searches.
**That filter excludes Lean repos** (whose `language:` is `Lean`). It also
turned out that `language:lean rust program verification` is *invalid gh syntax*
(the `language:` qualifier swallows the rest of the string if not last).

Fixes applied in `c_scanner/search_rust_verif.py`:

- 🟢 removed `language:rust` from Lean-oriented queries
- 🟢 added name-based queries: `anneal language:lean`, `minirust language:lean`,
      `llbc language:lean`, `aeneas lean rust`
- 🟢 added `lean4 rust`, `lean4 rust unsafe`, `rust to lean`, `rust mir language:lean`
- 🟢 kept `language:rust` only on SMT queries where it is correct

After re-running, both missed repos appear in **5** (Anneal) and **3**
(MiniRust-to-Lean) result CSVs respectively.
