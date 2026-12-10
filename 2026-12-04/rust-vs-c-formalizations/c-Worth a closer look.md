## Worth a closer look

### Core: C semantics / CompCert front-end ports
- **rdevshp/c_operational_semantics_lean4** — *"Lean 4 port of the CompCert C front-end operational semantics."* Directly what you want.
- **digama0/kremlin** — *"Lean port of the CompCert project in Coq, for the KreMLin compiler."* High-quality (digama0 = Mario Carneiro).
- **jeffbaumes/lean-c** — *"Low\*-style C-like language deeply embedded in Lean 4, with formal semantics, program logic, and (eventually) readable C output."* This is a serious project direction.
- **septract/lean-c-semantics** — archived, but a *C semantics* — check what's in it.
- **scidonia/sealean** — *"A Lean model of a C subset's semantics and the contract language over it."*
- **rdevshp/c_verif_seplogic_lean4** — *"separation logic formal verification library for C programs."* Companion to the semantics port.
- **fanlong/compcert4lean** — no description; check the repo directly.

### C → Lean translation / verification tooling
- **jfhg/c2lean** — *"Experimental Lean models of compiled C programs."*
- **mkatkov/lean_c** — *"Lean-based framework to generate portable C and enable machine-checked code manipulation."*
- **cla7aye15I4nd/oss-proof** — *"Lean proofs for zlib, reproducible C source fidelity checks, and Lean-to-C extraction."* Interesting: real C code (zlib) ↔ Lean.
- **cla7aye15I4nd/7zip-f** — *"Lean 4 top-down modeling and safety verification of the official 7-Zip C SDK."* Same author, real C.
- **kim-em/nauty-verified** — *"Machine-checked refinement from nauty's C code to HexGraphIso, down to x86-64."* (nauty is a real C program.) Solid author.
- **dec9ue/CLeanToy** — *"A single C unit test turned into a Lean proof with CLean and Codex CLI"* — small, may reveal a tool worth knowing.
- **MichaelStollBayreuth/RatpointsLean** — *"A verified Lean 4 model of ratpoints, the C program that finds rational points..."* — real C program verified.
- **codebydaksh/FluxWitness** — *"Formal verification of a C heat solver using Lean, Rocq and Frama-C."*

### C compilers written *in* Lean
- **ClockworksCompute/ccc** — *"verified C Compiler written in Lean 4."*
- **Wang-yifan666/Cean_cc** — *"A C compiler implemented in Lean 4."*
- **Fletterio/C-compiler** — *"C compiler from Nora Sandler's book, vibecoded in Lean."*
- **chrissuu/c0vc** — *"C0 compiler in Lean 4 targeting LLVM."* (listed under LLVM)

### C interpreters / parsers
- **Akic25/Interpretor_C_Lean-** — *"Mini-C interpreter in Lean 4, pointers, functions, control flow."*
- **rikitoro/MiniCcgParser** — minimal C parser (worth a peek, no desc).
- **hra687261/diva** — *"program verification and analysis tool for a subset of C and OCaml, written in Lean4."* Very relevant.
- **sneeker/heresy** — *"Fil-C → Haskell compiler with a Lean 4 checker that validates generated modules against the typed C syntax tree."* Uses a C AST in Lean — the typed C syntax tree part is reusable.

### Tooling / FFI / C-adjacent but useful
- **tydeu/lean4-alloy** — *"Write C shims from within Lean code."* (very popular pattern for C FFI from Lean)
- **poteat/lean-bytes** — *"Verified ByteArray primitives in C"* — verified C for Lean's core runtime.
- **drcicero/sqlite.lean** — Lean wrapper of sqlite3 C API.
- **lecopivo/lean-cpp-ffi**, **ekmett/auth** — C++ FFI/patterns.

### CompCert-adjacent real verification
- **BasisResearch/ship-your-interpreter** — *CompCert-style proof of a real interpreter binary (RISC-V Sail).*
- **BasisResearch/ship-your-tcc** — *TinyCC on Sail RV64I, differential against CompCert, Lean Clight.* Uses **Clight** — the CompCert C intermediate language — ported to Lean. Extremely relevant.
- **kiranandcode/ship-your-sqlite** — *CompCert clightgen → Lean Clight* pipeline. Shows the Clight bridge is real.
- **gersh/leancompcert** — *"Experimental Lean-to-CompCert pipeline."*

### C-like embedded languages
- **reutermj/cstyle-lean** — *"C styled syntax for lean"* — parser/printer-adjacent.
- **jihoo-language/jihoo** — a C-speed systems language (not C formalization; probably skip).

### LLVM / MLIR / Clang in Lean (indirectly needed for a C pipeline)
- **GaloisInc/lean-llvm** — the reference LLVM binding in Lean.
- **opencompl/lean-mlir-old**, **microsoft/AliveInLean**, **asymmetric-research/lean-mlir**, **arco-compilers/lean-nano-llvm**, **phongndo/ir-lean**, **tydeu/lean4-papyrus** — pick whichever matches your target IR.

---

## Skip (noise — `C` is a math constant, semigroup, graph, etc.)
Almost everything in `topic_formal_verification_c` after the top ~15 (all the `erdos-*`, `*-c53`, `c*-frontier`, `schur-siegel`, `*-c11-*` capacity repos, `Aghora-*`, `lluiseriksson/*`, `0thernes/*`, `VanGogh7777/*`, etc.) is C-the-letter, not C-the-language. Same for most of the `c` / `c++` broad section beyond the ones I listed. In the `formal verification + c` section, only these are real:

- **h5i-dev/NoCompiler** — typed assembly / machine code verification (not C, but compiler-verification adjacent — worth a look given your Rust-vs-C framing)
- **UniquesKernel/Formal-Verification-Template-C** — *"high-performance C/C++ projects with formal verification using Lean 4"* — literally your topic.
- **Beneficial-AI-Foundation/vsync** — *"verified rsync delta algorithm in Lean 4, compiled to C"* — real C target.
- **Verified-zkEVM/machine-checked** — RISC-V/x86/ARM bytecode verification (adjacent).
- **cleverlang/cleverlang** — systems language with built-in formal verification (competitor/comparison, not C).

---

## Suggested next steps (priority order)
1. **`rdevshp/c_operational_semantics_lean4`** + **`rdevshp/c_verif_seplogic_lean4`** — closest match to "C formalization + parser/printer."
2. **`BasisResearch/ship-your-tcc`** + **`kiranandcode/ship-your-sqlite`** + **`digama0/kremlin`** — the Clight-in-Lean bridge (front-end to CompCert).
3. **`jeffbaumes/lean-c`** — an actual embedded C-like DSL with semantics.
4. **`hra687261/diva`**, **`scidonia/sealean`**, **`jfhg/c2lean`**, **`mkatkov/lean_c`** — C verification tooling.
5. **`kim-em/nauty-verified`**, **`cla7aye15I4nd/oss-proof`**, **`cla7aye15I4nd/7zip-f`** — verified real-C case studies (evidence the technique works).
6. **`GaloisInc/lean-llvm`** / **`opencompl/lean-mlir-old`** / **`tydeu/lean4-papyrus`** — if the back-end matters.

If you want, I can dig into each of these via `gh repo view` to summarize READMEs, Lean/Coq split, proof completeness (`sorry` counts), and whether the parser/printer is actually implemented — and put that into `c.md`.
