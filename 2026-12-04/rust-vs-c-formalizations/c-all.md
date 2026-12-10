# Formalizations of C / C++ in Lean

Auto-generated from GitHub search via `gh search repos`.

Query source: `somenewdir/search_lean_c.py` → CSVs in `somenewdir/results/` → this file via `somenewdir/gen_md.py`.

Legend: ⭐ = stars · _[archived]_ · _[fork]_

Broad queries (`c`, `cpp`, `c++`, `topic:*`) are filtered: language = Lean AND name/description contains a C-family signal (compiler/parser/semantics/C99/…); each broad section capped at 60.
---

## compcert  —  `compcert`  (10 repos)

- [BasisResearch/ship-your-interpreter](https://github.com/BasisResearch/ship-your-interpreter) ⭐69 — Lean 4 + the Sail-generated RISC-V ISA model prove, CompCert-style, that an inductive WHILE semantics abstracts a real interpreter binary — zero sorries, zero axioms
- [fanlong/compcert4lean](https://github.com/fanlong/compcert4lean) ⭐18
- [SurmountSystems/systems-lean](https://github.com/SurmountSystems/systems-lean) ⭐14 — Freestanding high assurance Lean 4 implemented with no runtime GC and linear type multiplicities, compiles AOT to CompCert C
- [rdevshp/c_operational_semantics_lean4](https://github.com/rdevshp/c_operational_semantics_lean4) ⭐6 — A Lean 4 port of the CompCert C front-end operational semantics.
- [gersh/leancompcert](https://github.com/gersh/leancompcert) ⭐5 — Experimental Lean-to-CompCert pipeline with verified decision procedures and explicit assurance boundaries
- [scidonia/rocq2lean](https://github.com/scidonia/rocq2lean) ⭐4 — Translate the automatically translatable fragment of Rocq (Coq) to Lean 4, marking everything that needs hand translation.
- [BasisResearch/ship-your-tcc](https://github.com/BasisResearch/ship-your-tcc) ⭐3 — Ship your interpreter for tcc -run: TinyCC on Sail RV64I, a differential against CompCert and Certora's Lean Clight, and per-program end-to-end proofs
- [digama0/kremlin](https://github.com/digama0/kremlin) ⭐3 — Lean port of the CompCert project in Coq, for the KreMLin compiler
- [kiranandcode/ship-your-sqlite](https://github.com/kiranandcode/ship-your-sqlite) ⭐2 — Ship your interpreter for SQL: a SQL semantics validated against SQLite's own C code, via Certora/clean (CompCert clightgen -> Lean Clight)
- [Robertboy18/simple_cfem-lean](https://github.com/Robertboy18/simple_cfem-lean) ⭐1 — The Gaussian quadrature of simple_cfem, proved in Lean 4 from Mathlib's analysis down to the C code

## compiler  —  `c_compiler`  (5 repos)

- [ClockworksCompute/ccc](https://github.com/ClockworksCompute/ccc) ⭐2 — Clockworks C Compiler: A verified C Compiler written in Lean 4 to demostrate the power of Clockwork's Software Factory
- [Fletterio/C-compiler](https://github.com/Fletterio/C-compiler) ⭐2 — C compiler from Nora Sandler's book, vibecoded in Lean
- [spitters/catcrypt-compiler](https://github.com/spitters/catcrypt-compiler) ⭐2 — A compiler for cryptographic code in Lean
- [Wang-yifan666/Cean_cc](https://github.com/Wang-yifan666/Cean_cc) ⭐2 — A C compiler implemented in Lean 4.
- [kbak/clafer-compiler-lean](https://github.com/kbak/clafer-compiler-lean) ⭐1 — Structural Clafer-to-Alloy compiler in Lean 4, with machine-checked preservation proofs for its supported model representations.

## interpreter  —  `c_interpreter`  (1 repos)

- [Akic25/Interpretor_C_Lean-](https://github.com/Akic25/Interpretor_C_Lean-) ⭐1 — A Mini-C interpreter written in Lean 4, featuring arithmetic/boolean expressions, pointers, functions, and control flow.

## parser  —  `c_parser`  (4 repos)

- [runtimeverification/kernel-c-to-rust-spike](https://github.com/runtimeverification/kernel-c-to-rust-spike) ⭐2 — Hardening kernel C parsers via Rust rewrite + differential fuzzing + formal verification. First target: UVC (CVE-2024-53104).
- [rikitoro/MiniCcgParser](https://github.com/rikitoro/MiniCcgParser) ⭐1
- [shubhamkumar13/example-csv-parser](https://github.com/shubhamkumar13/example-csv-parser) ⭐1 — just an example
- [srghma/lean-purescript-language-cst-parser](https://github.com/srghma/lean-purescript-language-cst-parser) ⭐1

## semantics  —  `c_semantics`  (9 repos)

- [septract/lean-c-semantics](https://github.com/septract/lean-c-semantics) ⭐5 _[archived]_
- [pink10000/concrete-semantics-lean](https://github.com/pink10000/concrete-semantics-lean) ⭐3 — concrete semantics but in lean
- [Seasawher/ConcreteSemantics.lean](https://github.com/Seasawher/ConcreteSemantics.lean) ⭐2 _[archived]_ — 「Concrete Semantics」を Lean で読むノート
- [zeroth-research/CategoricalSemanticsOfDigitalCircuits](https://github.com/zeroth-research/CategoricalSemanticsOfDigitalCircuits) ⭐2 — Lean 4 formalization of categorical semantics of digital circuits.
- [kbak/clafer-semantics](https://github.com/kbak/clafer-semantics) ⭐1 — Machine-checked structural and behavioral semantics of Clafer in Lean 4, with reusable graph foundations and verified finite checkers.
- [imbrem/CambridgeSemantics](https://github.com/imbrem/CambridgeSemantics) ⭐0
- [Invisible-Rabbit-Hunter/CCC-Semantics](https://github.com/Invisible-Rabbit-Hunter/CCC-Semantics) ⭐0 — CCC Semantics of lambda calculus in Lean4
- [maxinelevesque/did-core-semantics](https://github.com/maxinelevesque/did-core-semantics) ⭐0 — Denotational semantics of the W3C DID standard: the Conforms contract methods prove into. Depends on sdd-lean.
- [SnO2WMaN/ClosureSemantics](https://github.com/SnO2WMaN/ClosureSemantics) ⭐0

## language (quoted)  —  `c_language_quoted`  (3 repos)

- [BalandinIlia/classical_language](https://github.com/BalandinIlia/classical_language) ⭐1 — Classical language formalization in Lean
- [SuperInstance/conservation-languages](https://github.com/SuperInstance/conservation-languages) ⭐1 — 🌍 Conservation law γ+η=C in 9+ languages: C, Rust, CUDA, Fortran, D, COBOL, Elixir, Julia, R, MATLAB/Octave — each paradigm reveals different properties
- [tanashanka/Limitations-of-Computational-Language-Recognition](https://github.com/tanashanka/Limitations-of-Computational-Language-Recognition) ⭐1

## C99  —  `c99`  (8 repos)

- [jamiebullock/LibXtract](https://github.com/jamiebullock/LibXtract) ⭐234 — A portable C99 library of feature extraction functions for time series and other numeric data
- [SNAPKITTYWEST/sovereign-orchestrator](https://github.com/SNAPKITTYWEST/sovereign-orchestrator) ⭐2 — Zero-dependency, air-gapped, formally verified multi-agent orchestration engine — C99 + Lean 4
- [Aghora-Abraham-Global-LLC/Applied-Purist-Vol3-Lean-Verification](https://github.com/Aghora-Abraham-Global-LLC/Applied-Purist-Vol3-Lean-Verification) ⭐0 — Mathlib-free **Lean 4.36.0 / Lake 5.0** formal verification suite (**179 `KERNEL_ONLY` theorems, `0 sorry`, `0 native_decide`**) and constant-time C99 baseline (`c_silicon/solinas_ct.c`) for **Applied Purist Series, Vol. III** (*Non-Smooth Robotics, Granular Terramechanics, and Contact Dynamics*).
- [Aghora-Abraham-Global-LLC/Applied-Purist-Vol5-Lean-Verification](https://github.com/Aghora-Abraham-Global-LLC/Applied-Purist-Vol5-Lean-Verification) ⭐0 — PuristSiliconCore provides a Mathlib-free Lean 4.36.0 / Lake 5.0 formal verification suite paired with a freestanding C99 silicon baseline (c_silicon/solinas_ct.c) for Applied Purist Series Vol. V (Deep-Space Autonomous X-Ray Pulsar Navigation (XNAV), Weak Stability Boundary Heteroclinic Transfers, Pure Artin Braid Swarms, and Cislunar Chronometry.
- [gaudinfrederic/CONJ-2COMP](https://github.com/gaudinfrederic/CONJ-2COMP) ⭐0 — Certified verification of the re-pairing digraph on Goldbach partitions (wells, bottlenecks, witnesses, m <= 1e6) - C99 + Python verifiers, Lean 4 artifact
- [h1neolzr7f/verified-c99-kernels](https://github.com/h1neolzr7f/verified-c99-kernels) ⭐0 — Lean 4.36.0 universally verified zero-dependency C99 micro-kernels (34 theorems, zero Mathlib, byte-exact Lean AST->C99 emitter, ASan/UBSan hardened, 2.7x-289x speedups)
- [mohamedhossammohamed/symplectic-pairwise-3body](https://github.com/mohamedhossammohamed/symplectic-pairwise-3body) ⭐0 — Machine-checked Lean 4 verification and C99 reference engine for pairwise symplectic 3-body decomposition (HB15)
- [takayuki-nagata/hack_tools](https://github.com/takayuki-nagata/hack_tools) ⭐0 — A modern toolchain for Nand2Tetris / Hack computer: C99 compiler frontend (hcc), MSP430-to-Hack assembly transpiler (m2h), and fast multi-format Hack assembler (has).

## C11  —  `c11`  (13 repos)

- [0thernes/cayley-dickson-terrace-frontier](https://github.com/0thernes/cayley-dickson-terrace-frontier) ⭐3 — Zero-Mathlib Lean 4.35.0 6-kernel formalization (28 theorems, 29 Palomar targets, 45 audited decls) of Cayley-Dickson terrace laws, Gray-code spectral band gaps, odd-parity zero-divisor exclusion & Hurwitz ruptures
- [0thernes/zero-error-torus-frontier](https://github.com/0thernes/zero-error-torus-frontier) ⭐3 — Zero-Mathlib Lean 4.35.0 proofs, six-kernel checked: lower bounds on the Shannon capacity of C25, C27, C29, C31 (C25 and C29 exceed the largest published values found; C27 and C31 do not), coset-quotient code families, and integer forms of Haemers and Lovasz bounds.
- [0thernes/coded-pir-mlwe-complexity-lab](https://github.com/0thernes/coded-pir-mlwe-complexity-lab) ⭐2 — Zero-Mathlib Lean 4.35.0 proofs (34 theorem bundles T1a-T3m + 11 boundary tests, 2,306 axiom-swept decls, 5,711 con-leche/con-ron decls across 6 kernels; in-kernel F_101 (6,3,3) PIR T1l & Blaser 5/2 m^2-3m T3m) + C11/Python/Eshkol/Paper (v5.4.0)
- [0thernes/pauli-doily-bridge](https://github.com/0thernes/pauli-doily-bridge) ⭐1 — Zero-Mathlib Lean 4.35.0 six-kernel formalization (31 decls strictly in [propext, Quot.sound]) & 5-engine bit-exact verification (2d6e76ef4b00f0e0) of Pauli-doily contextuality, 35 eight-qubit solid splits, and live Moonlab WASM 1.2.1.
- [mankala29/c11-wasm-verified-expr-compiler](https://github.com/mankala29/c11-wasm-verified-expr-compiler) ⭐1 — A verified expression compiler with WASM + CUDA backends and a Lean 4 correctness proof. Zero sorry. Zero axioms. Kernel-checked.
- [ObvMamut/Cpython-LEAN](https://github.com/ObvMamut/Cpython-LEAN) ⭐1 — A verified uscale replacement for CPython's dtoa.c: C11, with the algorithm proven correct in Lean 4
- [VanGogh7777/c112-lean](https://github.com/VanGogh7777/c112-lean) ⭐1 — C112 v0.6 Lean formalization of continuum capacity and bounded-band spectrum for fermionic backflow
- [VanGogh7777/c113-lean](https://github.com/VanGogh7777/c113-lean) ⭐1 — Lean formalization of the sharp physical Ising jump-width threshold
- [Hallllllll/c11-shannon-capacity-lean4](https://github.com/Hallllllll/c11-shannon-capacity-lean4) ⭐0
- [Moissanite-Labs/holoemit](https://github.com/Moissanite-Labs/holoemit) ⭐0 — Formally verified pure-Init Lean 4.36.0 zero-spill compiler emitting sm_86 PTX and AVX-512 C11 bitwise and [16,11,4] SECDED kernels (24 constructive theorems, 0 Classical.choice, 0 bv_decide)
- [mustafa-sec/shannon-capacity-c11-c13](https://github.com/mustafa-sec/shannon-capacity-c11-c13) ⭐0 — Pure Lean 4.36.0 Shannon capacity lower-bound records for C11 (D=219) and C13 (D=540)
- [Steve8323/elastic-opaque-qkd](https://github.com/Steve8323/elastic-opaque-qkd) ⭐0 — Traffic-hiding QKD (ElasticOpaque & ElasticMesh) formally verified in Lean 4, with MiniC-to-C11 constant-time codegen, ARM64 binary auditing, and mTLS ETSI GS QKD 014/004.
- [welthusai/welthus-deepmind-conjectures](https://github.com/welthusai/welthus-deepmind-conjectures) ⭐0 — Kernel-verified Lean 4 proofs & 100% repository audit for google-deepmind/formal-conjectures, plus multi-threaded C11 sieves for open conjectures

## C17  —  `c17`  (3 repos)

- [VanGogh7777/c173-lean](https://github.com/VanGogh7777/c173-lean) ⭐1 — C173 Lean formalization of complete-law identification in a quartic thermal network
- [VanGogh7777/c174-lean](https://github.com/VanGogh7777/c174-lean) ⭐1 — Lean formalization of same-support finite-ring fermion feasibility
- [VanGogh7777/c179-lean](https://github.com/VanGogh7777/c179-lean) ⭐1 — Lean formalization of the C179 Pass B2 clock rigidity theorem

## C23  —  `c23`  (3 repos)

- [Irvinwop/eDieSeL](https://github.com/Irvinwop/eDieSeL) ⭐1 — Lean 4 infrastructure for proving program behavior from machine code, with explicit memory, OS resource, and concurrency models.
- [mustafa-sec/shannon-capacity-odd-cycles](https://github.com/mustafa-sec/shannon-capacity-odd-cycles) ⭐0 — Lean 4.36.0 verified zero-error codes improving Shannon capacity lower bounds for C15, C19, C21, C23, C25, C27 and an explicit infinite family on C(4q+1), q >= 5
- [witt3rd/lung](https://github.com/witt3rd/lung) ⭐0 — Formally verified autonomous software factory — Lean 4 to C23/WASM verified bare-metal (VBM) agent harness & self-building application framework.

## LLVM  —  `llvm`  (18 repos)

- [GaloisInc/lean-llvm](https://github.com/GaloisInc/lean-llvm) ⭐53 — LLVM support for the lean theorem prover
- [opencompl/lean-mlir-old](https://github.com/opencompl/lean-mlir-old) ⭐48 _[archived]_ — embedding MLIR in LEAN
- [microsoft/AliveInLean](https://github.com/microsoft/AliveInLean) ⭐45 _[archived]_ — Formally verified implementation of Alive in Lean
- [eunomia-bpf/bpf-benchmark](https://github.com/eunomia-bpf/bpf-benchmark) ⭐29 — AI Agent eBPF optimization benchmark and framework
- [tydeu/lean4-papyrus](https://github.com/tydeu/lean4-papyrus) ⭐27 — An LLVM interface for Lean 4. (WIP)
- [arco-compilers/lean-nano-llvm](https://github.com/arco-compilers/lean-nano-llvm) ⭐6 — Zero-Dependency Lean 4 Formalization of LLVM IR for Translation Validation
- [scidonia/lean-llvm](https://github.com/scidonia/lean-llvm) ⭐4
- [asymmetric-research/lean-mlir](https://github.com/asymmetric-research/lean-mlir) ⭐3 — Lean semantics and syntax for the LLVM dialect of MLIR
- [Th0rgal/lean-native](https://github.com/Th0rgal/lean-native) ⭐3 — Standalone formally verified optimizing compiler backend for Lean 4 (LCNF -> LNIR0 -> LLVMAst, hybrid/native codegen & opt-in GPU/MCU targets).
- [chrissuu/c0vc](https://github.com/chrissuu/c0vc) ⭐2 — C0 compiler in Lean 4 targeting LLVM, with a Strata/Boole contract verifier
- [willishoke/tropical](https://github.com/willishoke/tropical) ⭐2 — A compiler that turns an audio patch into one pure function of time, f(τ, params). Research, not production. Lean 4 front end; LLVM JIT, WebAssembly and Metal backends.
- [banr1/forked-lean-llvm](https://github.com/banr1/forked-lean-llvm) ⭐1
- [isubasinghe/riscv-formal](https://github.com/isubasinghe/riscv-formal) ⭐1 — Vibe coded translation validation for LLVM
- [phongndo/ir-lean](https://github.com/phongndo/ir-lean) ⭐1 — A Lean backend for LLVM IR
- [salinhkuhn/llvm-riscv-verified-codegen-thesis-wip](https://github.com/salinhkuhn/llvm-riscv-verified-codegen-thesis-wip) ⭐1 _[archived]_ — Code generation for the RISC-V processor using the Lean 4 theorem prover
- [sidra-lang/sidra.sdr](https://github.com/sidra-lang/sidra.sdr) ⭐1 — Clarity, all the way down — a statically typed functional-systems language (.sdr) with HM inference, scoped zero-copy memory, and a Lean 4–verified core, compiled via LLVM 20.
- [zvikinoza/algol68-lean](https://github.com/zvikinoza/algol68-lean) ⭐1 — Verifiable compiler of Algol 68 emitting optimised and memory managed C or LLVM
- [0xStruct/helium-airship](https://github.com/0xStruct/helium-airship) ⭐0 — Zero-LLVM Lean 4 -> Minimal Multi-WASM compiler & formally verified smart contract suite (Arbitrum Stylus, Orbit, Robinhood Chain, NEAR Intents & Chain Signatures, Stellar Soroban)

## formal verification + c  —  `topic_formal_verification_c`  (133 repos)

- [h5i-dev/NoCompiler](https://github.com/h5i-dev/NoCompiler) ⭐174 — Not Only Compiler. A typed assembly framework for machine-code generation, optimization, and formal verification in Lean 4.
- [NethermindEth/LeanCIL](https://github.com/NethermindEth/LeanCIL) ⭐138 — LeanCIL is a Lean 4 formal verification framework for .NET programs. It enables machine-checked proofs of correctness and safety against compiled Common Intermediate Language (CIL), supporting applications written in C#, F#, and other .NET languages.
- [NethermindEth/Clear](https://github.com/NethermindEth/Clear) ⭐84 _[archived]_ — Interactive formal verification tool for Yul programs
- [cleverlang/cleverlang](https://github.com/cleverlang/cleverlang) ⭐48 — The fast systems programming language with formal verification built-in
- [jdan/compiler.lean](https://github.com/jdan/compiler.lean) ⭐30 — A formally verified compiler for a simple language with numbers and sums
- [ravst/SymbolicCryptographyLean](https://github.com/ravst/SymbolicCryptographyLean) ⭐22 — A formally verified symbolic cryptography library for Lean
- [NethermindEth/CertiPlonk](https://github.com/NethermindEth/CertiPlonk) ⭐20 — A framework for extracting and formally verifying constraint systems from the Plonky3 zkDSL in Lean.
- [lanyonai/CompressibleEuler](https://github.com/lanyonai/CompressibleEuler) ⭐16 — End-to-end formally verified solvers for the isothermal Euler and full compressible Euler equations in 1D, 2D, and 3D.
- [no-witness-labs/formal_verification_lean4_course](https://github.com/no-witness-labs/formal_verification_lean4_course) ⭐9
- [kavanaghpatrick/us-tax-code-lean](https://github.com/kavanaghpatrick/us-tax-code-lean) ⭐6 — Formal verification of the US Internal Revenue Code (Title 26 USC) in Lean 4 using Harmonic Aristotle
- [mariovagomarzal/higher_category_theory](https://github.com/mariovagomarzal/higher_category_theory) ⭐6 — A formal verification project based on the work by Enric Cosme Llópez on "Higher-order categories".
- [lambdaclass/lambda_compiler_kit](https://github.com/lambdaclass/lambda_compiler_kit) ⭐4 — Lambda Compiler Kit: formally verified toolkit for building compilers
- [UAI-VUT-Brno/Runtime-analysis-of-evolutionary-computation-algorithms](https://github.com/UAI-VUT-Brno/Runtime-analysis-of-evolutionary-computation-algorithms) ⭐4 — Formally verified runtime analysis of evolutionary algorithms in Lean 4 and Mathlib, checked theorem by theorem against the literature.
- [zksecurity/clean-orchard](https://github.com/zksecurity/clean-orchard) ⭐4 — Formally verified source-conformant port of the Zcash Orchard circuit to Clean
- [4p5tatami/Competitive-Programming-Verified](https://github.com/4p5tatami/Competitive-Programming-Verified) ⭐3 — An ongoing effort to algebraically generalize and formally verify algorithms and data structures I have personally used in competitive programming.
- [aeeravsar/curve448](https://github.com/aeeravsar/curve448) ⭐3 — no_std, zero-unsafe Rust implementation of Curve448 (X448, Ed448, Decaf448) formally verified in Lean 4
- [duckki/chebyshev-ephemeris](https://github.com/duckki/chebyshev-ephemeris) ⭐3 — Formally verified Chebyshev ephemeris reconstruction in Lean, with Python and Rust implementations
- [smoothjazzchazz/game-integrity-code](https://github.com/smoothjazzchazz/game-integrity-code) ⭐3 — Exploring the mathematical foundations of intrinsically secure games through partial state-transition functions, admissibility relations, and formal verification in Lean 4. This research project investigates whether game integrity can be guaranteed by construction rather than relying on traditional anti-cheat mechanisms.
- [zksecurity/CompStark](https://github.com/zksecurity/CompStark) ⭐3 — Fast, formally verified STARKs in Lean 4
- [AEjonanonymous/Tensegrity-Reservoir-Computing](https://github.com/AEjonanonymous/Tensegrity-Reservoir-Computing) ⭐2 — Formally Verified Pre-Stress Manifolds for Dynamic Stability and Adaptive Physical Intelligence in Tensegrity Reservoir Computing.
- [Antoine2718/LeanTorch-Cert](https://github.com/Antoine2718/LeanTorch-Cert) ⭐2 — Formal verification framework implemented in Lean for PyTorch. It bridges empirical deep learning workflows in PyTorch with interactive theorem proving, delivering static runtime-safety guarantees and machine-checked proofs of neural network behavior.
- [Beneficial-AI-Foundation/vsync](https://github.com/Beneficial-AI-Foundation/vsync) ⭐2 — Formally verified rsync delta algorithm in Lean 4, compiled to C
- [dhruvja/lean-clob-er](https://github.com/dhruvja/lean-clob-er) ⭐2 — Formally verified Lean 4 (lean-svm) Micro-CLOB matching engine running on MagicBlock Ephemeral Rollups
- [jordanrule/QuantCert](https://github.com/jordanrule/QuantCert) ⭐2 — Formally verified quantization
- [KitaKen1/lean-eval-conway-schneeberger-fifteen](https://github.com/KitaKen1/lean-eval-conway-schneeberger-fifteen) ⭐2 — LeanEval submission for the Conway–Schneeberger Fifteen Theorem, formally verified in Lean 4.
- [ldallolio/crosscheck](https://github.com/ldallolio/crosscheck) ⭐2 — Enforcing time and cost constraints on programs through formal verification
- [mlavrent/verified-crdt](https://github.com/mlavrent/verified-crdt) ⭐2 — Formal verification of CRDTs in Lean 4. Based on https://doi.org/10.1145/2535838.2535848
- [NethermindEth/FF_CVC5_Lean](https://github.com/NethermindEth/FF_CVC5_Lean) ⭐2 _[archived]_ — Plonky3 formal verification framework
- [peleg773/circle-packing-lean](https://github.com/peleg773/circle-packing-lean) ⭐2 — Formally verified (Lean 4 + Mathlib) optimality proofs for packing 15, 16 and 18 equal circles in a circle.
- [ramuza0113-sketch/ovoid-cphf-ca-lean4](https://github.com/ramuza0113-sketch/ovoid-cphf-ca-lean4) ⭐2 — Lean 4 Formal Verification of Tangent-Plane Sherwoodization, Coset-Affine Singer Ovoids, and Covering Perfect Hash Families
- [ramuza0113-sketch/route-chart-ddp-lean4](https://github.com/ramuza0113-sketch/route-chart-ddp-lean4) ⭐2 — Lean 4 formal verification and explicit all-pairs BFS certificates for generalized route-chart lifts and the degree-diameter problem (5 world-record lower bounds, Dec 2026)
- [rdevshp/c_verif_seplogic_lean4](https://github.com/rdevshp/c_verif_seplogic_lean4) ⭐2 — An experimental Lean 4 separation logic formal verification library for C programs
- [Skyelabz210/qmnf-lean-coq-security-proofs](https://github.com/Skyelabz210/qmnf-lean-coq-security-proofs) ⭐2 — Formal verification  FHE security (Lean 4 + Coq)
- [Verified-zkEVM/machine-checked](https://github.com/Verified-zkEVM/machine-checked) ⭐2 — Formal verification framework for riscv, x86, and arm bytecode
- [0xKarl98/NoirClean](https://github.com/0xKarl98/NoirClean) ⭐1 — Formal verify noir circuits with FV DSL clean
- [adithya-urban/lean4-dns-compress](https://github.com/adithya-urban/lean4-dns-compress) ⭐1 — Formally verified RFC 1035 DNS domain-name codec and message owner-name walker in core Lean 4
- [AEjonanonymous/Collatz](https://github.com/AEjonanonymous/Collatz) ⭐1 — A Formally Verified Structural Parity Proof of the  Collatz Conjecture.
- [AEjonanonymous/Schanuels-Conjecture](https://github.com/AEjonanonymous/Schanuels-Conjecture) ⭐1 — A Formally Verified Differential-Algebraic Reduction for Schanuel’s Conjecture.
- [aggie7375/fokam-souop-bitjoka-grid-conjecture](https://github.com/aggie7375/fokam-souop-bitjoka-grid-conjecture) ⭐1 — Proof and Lean 4 formal verification of the Fokam Souop-Bitjoka Grid Conjecture (Problem 6): eta(P_r □ P_r) = r(r+2) for all r >= 3.
- [brian-egra/elliptic-z4-rank7](https://github.com/brian-egra/elliptic-z4-rank7) ⭐1 — Infinitely many elliptic curves over Q with torsion Z/4Z and rank >= 7 (C(Z/4Z) >= 7), formally verified in standalone Lean 4
- [cgjteam/CGJteamLab](https://github.com/cgjteam/CGJteamLab) ⭐1 — Formal verification of synthetic geometry in Lean 4. Building a reusable geometry library and documenting the formalization process.
- [ClankPan/code-refinement](https://github.com/ClankPan/code-refinement) ⭐1 — Formal verification of compiled programs against specifications in Lean
- [CruzMolina/perm-combiner](https://github.com/CruzMolina/perm-combiner) ⭐1 — Lean 4 formal verification and ARMv8 hardware benchmarks for sequential unwrapped permutation combiners vs. salted XOR hash combiners
- [Dojo-1/cryptid-verifier](https://github.com/Dojo-1/cryptid-verifier) ⭐1 — Certified formal verification, dynamical reduction, and solver-assisted analysis for the Busy Beaver frontier and Mahler $(3/2)^n$ number theory.
- [DonGPalmer/CNRS_Lean](https://github.com/DonGPalmer/CNRS_Lean) ⭐1 — Lean-4 formal verification for the CNRS programme's mathematical claims (www.ss-cnrs.nul1.com)
- [dselsam/unrealistic_compiler](https://github.com/dselsam/unrealistic_compiler) ⭐1 — Formal verification of an unrealistic compiler
- [esonde/unfair-polynomials-conjecture](https://github.com/esonde/unfair-polynomials-conjecture) ⭐1 — AI-generated proof of the Unfair Polynomial Conjecture for trinomial factors (Ben Green's Problem 10), formally verified in Lean 4/mathlib. Directed by Alessandro Baravelli.
- [formalverification/lean4crypto](https://github.com/formalverification/lean4crypto) ⭐1 — formally verified cryptography
- [hashcloak/Verified-Privacy-Cash](https://github.com/hashcloak/Verified-Privacy-Cash) ⭐1 — Formal Verification for the Privacy Cash Protocol
- [hnap4862/terminal-curvature](https://github.com/hnap4862/terminal-curvature) ⭐1 — AI-assisted mathematical research on terminal log-concavity patterns in trees with perfect matchings, formally verified in Lean 4.
- [ivan-fr/crnt-multistationarity](https://github.com/ivan-fr/crnt-multistationarity) ⭐1 — BKK-tight tristability (5 steady states, 3 stable) in (3,8,3) and 4-state dynamics in (3,7,3) quadratic zero-one chemical reaction networks — formally verified in Lean 4.36.0, Rust pandsysroots/pandroots, and 250-digit arithmetic.
- [ivan-fr/polynomial-complexity-dichotomy](https://github.com/ivan-fr/polynomial-complexity-dichotomy) ⭐1 — Formally verified complexity dichotomy for algebraic 3-SAT and polynomial systems (22 Lean 4.36.0 theorems + pandsysroots v0.34.0 experiments + AMS LaTeX paper)
- [jihadalaasmi-svg/R1-Cosmic-Bound](https://github.com/jihadalaasmi-svg/R1-Cosmic-Bound) ⭐1 — A formally verified cosmic bound for smart contract execution. R1 Theory uses 10^186 as the absolute physical limit. Lean 4 + Theory + Simulation
- [Johaan70/PearlDoCalculus](https://github.com/Johaan70/PearlDoCalculus) ⭐1 — Formal verification of Pearl's do-calculus in Lean 4. Back-door and front-door adjustment proven sorry-free.
- [Kartoschky/cordic-rotation-scaling-bounds](https://github.com/Kartoschky/cordic-rotation-scaling-bounds) ⭐1 — Formally verified rotation–scaling complexity bounds for circular CORDIC in Lean 4.
- [MathewJHouser/Lean4-Code-Portfolio](https://github.com/MathewJHouser/Lean4-Code-Portfolio) ⭐1 — Lean4 is a purely functional programming language based on the calculus of constructions with inductive types. Formal verification of claims are expressed in precise mathematical terms.
- [meerlinconrad-ops/otp-verification](https://github.com/meerlinconrad-ops/otp-verification) ⭐1 — Formally verified cryptography in Lean 4 (0 sorry), C-to-Rust #![forbid(unsafe_code)] migration with affine single-use keys, and local-AI LoRA post-training flywheel.
- [naype888-cloud/nrs3-cristales](https://github.com/naype888-cloud/nrs3-cristales) ⭐1 — NRS³ · Cristaux : la symétrie donne la forme de Σ et Ω, le spectre donne la taille. Lean 4 sur Physlib. · EN: crystal symmetry and spectral theory, formally verified in Lean 4 on Physlib
- [ngundotra/LeanClaws](https://github.com/ngundotra/LeanClaws) ⭐1 — Personal agent with formally verified extension marketplace
- [OrchidDB/cypher-lean](https://github.com/OrchidDB/cypher-lean) ⭐1 — Formally verified openCypher 9 to SQL IR compiler in Lean 4
- [PayneJoe/lemmas-and-ciphers](https://github.com/PayneJoe/lemmas-and-ciphers) ⭐1 — Personal notes on mathematics, cryptography, and formal verification
- [Quantum4242/anisotropic-flatband-cls](https://github.com/Quantum4242/anisotropic-flatband-cls) ⭐1 — A 35-site compact localized state in an anti-PT-symmetric anisotropic lattice with absolutely summable infinite-range hopping, formally verified in Lean 4.
- [rajathgadagkar/conjectures](https://github.com/rajathgadagkar/conjectures) ⭐1 — Formally verified proofs and refutations of open mathematical conjectures in Lean 4
- [saadhij/rule115-conjecture-proof](https://github.com/saadhij/rule115-conjecture-proof) ⭐1 — AI-assisted proof of the Rule 115 even-period conjecture, formally verified in Lean 4.
- [SherbekjonDev/verified-crypto](https://github.com/SherbekjonDev/verified-crypto) ⭐1 — Formally verified ChaCha20 quarter-round invertibility in Lean 4
- [Shinsuke-Hamaji/oppermann-s-conjecture-lean4](https://github.com/Shinsuke-Hamaji/oppermann-s-conjecture-lean4) ⭐1 — Formal verification of Oppermann’s and Legendre’s Conjectures in Lean 4 via Synchronized Infinity and Square Pair Synchronization (0-sorry).
- [staccDOTsol/cascades-lean](https://github.com/staccDOTsol/cascades-lean) ⭐1 — Lean 4 + Mathlib formal verification of multi-family complete-graph AMM arbitrage cascades (29 theorems, 0 sorrys)
- [sterraf/chain-bounding](https://github.com/sterraf/chain-bounding) ⭐1 — Updated formal verification of "Chain Bounding, the leanest proof of Zorn's Lemma..." (AMM), by Incatasciato and Sánchez Terraf
- [study8677/obscure-conjectures](https://github.com/study8677/obscure-conjectures) ⭐1 — Monorepo of resolved obscure open conjectures across mathematics and physics — formally verified in standalone Lean 4 and audited by Codex CLI
- [tahahhsr-code/pisot-ceiling-recurrences](https://github.com/tahahhsr-code/pisot-ceiling-recurrences) ⭐1 — Lean 4 formal verification of the fifth-order recurrences for the ceiling-defined Pisot sequences OEIS A048590 and A048592.
- [tamddao/GaussCubicPeriods](https://github.com/tamddao/GaussCubicPeriods) ⭐1 — Lean 4 + Mathlib 4 formal verification for cubic Gauss periods (OEIS A394567)
- [teal-sea/lean-checked-network-exec](https://github.com/teal-sea/lean-checked-network-exec) ⭐1 — Safe Rust transformer inference engine formally verified in Lean 4 via Charon/Aeneas, independently rechecked by nanoda, and compiled unchanged to WebAssembly.
- [VjekoKovac/lean-carbery-rectangle](https://github.com/VjekoKovac/lean-carbery-rectangle) ⭐1 — Lean 4 formal verification of a quantitative disproof of a conjecture by Carbery, Christ, and Wright.
- [yura-ogura/crypto_topos](https://github.com/yura-ogura/crypto_topos) ⭐1 — A formally verified PoC framework in Lean 4 for zero-knowledge cryptographic protocols, utilizing Homotopy Type Theory and Effective 2-Topos semantics.
- [Aghora-Abraham-Global-LLC/Hodge-Vol1-COCHAIN-SP4Z-Lean-Verification-Final](https://github.com/Aghora-Abraham-Global-LLC/Hodge-Vol1-COCHAIN-SP4Z-Lean-Verification-Final) ⭐0 — Mathlib-free Lean 4.36.0 / Lake 5.0 (`HodgeVol1` + `HodgeVol1Audit`) 100% standalone formal verification archive for Hodge-Jacobi Topology Special Series - Volume I: Discrete Exterior Cochain Complexes, D106 Helmholtz-Hodge Splitting, Conformal Near-Horizon Conditioning, Exact BigInt Sp(4,Z) Period Matrices, and Non-Overlapping Hopf-Torsion Bridges
- [alexvanyo/advent-of-code-lean](https://github.com/alexvanyo/advent-of-code-lean) ⭐0 — Advent of Code 2026 in Lean 4 with formally verified solutions
- [alvarohumberto/CubicQuinticLean](https://github.com/alvarohumberto/CubicQuinticLean) ⭐0 — Formal verification of cubic-quintic Duffing oscillator theory in Lean 4 and mathlib, including energy conservation, Weierstrass reduction and rational-Jacobi transformations.
- [andyfresh72/TOE-Coalescent](https://github.com/andyfresh72/TOE-Coalescent) ⭐0 — Formal verification in Lean 4 of the Asymptotic Reduction Theorem in Coalescent Operative Metaphysics (TOE-Coalescent).
- [anton-shuravin/sm100check](https://github.com/anton-shuravin/sm100check) ⭐0 — Pure-kernel Lean 4.36.0 formal verifier and sub-microsecond native trace checker for NVIDIA Blackwell (sm_100a / sm_103a) asynchronous pipelines.
- [CertFEM/CertFEM](https://github.com/CertFEM/CertFEM) ⭐0 — Formally verified FEM framework in Lean
- [chenguang2046/ChenGuang_Studio](https://github.com/chenguang2046/ChenGuang_Studio) ⭐0 — Independent Research. Lean 4 formal verification.。
- [ChristopheSeverin/Formal-verification-of-the-theory-of-codes](https://github.com/ChristopheSeverin/Formal-verification-of-the-theory-of-codes) ⭐0
- [claudiohermida/Lean_CrowdfundingWithStaking](https://github.com/claudiohermida/Lean_CrowdfundingWithStaking) ⭐0 — Excercise in formal verification of a smart contract in Lean 4
- [codebydaksh/FluxWitness](https://github.com/codebydaksh/FluxWitness) ⭐0 — Formal verification of a C heat solver using Lean, Rocq and Frama-C
- [DawsonInstitute/energy-tensor-cone](https://github.com/DawsonInstitute/energy-tensor-cone) ⭐0 — Formal verification and computational exploration of the convex cone of stress-energy tensors satisfying Averaged Quantum Energy Inequalities (AQEI). Lean 4 formalization with Mathematica computational search.
- [dcass-121/d3-lean-verification](https://github.com/dcass-121/d3-lean-verification) ⭐0 — Lean 4 formal verification of three-fold product expansion of algebraic-geometry codes on the F_729 Garcia-Stichtenoth tower (C.Ding & M.Hsieh)
- [Devignaciovp/Construction-and-formal-verification-of-a-special-topology-on-Zn](https://github.com/Devignaciovp/Construction-and-formal-verification-of-a-special-topology-on-Zn) ⭐0 — We ask whether ℤ admits a topology whose connected subsets are exactly the sets of consecutive integers. We give a construction on every lattice ℤⁿ via coordinate-sum parity, where connectedness coincides with accessibility by unit lattice steps, and report a Lean 4/Mathlib formalization. The result stems from Marcus's Problem 5712 (1970).
- [dhsorens/circom-simple-fv](https://github.com/dhsorens/circom-simple-fv) ⭐0 — A simple example of formally verifying the logic of a Circom zero knowledge circuit.
- [divyanshp0109-ux/Cognition-Substrate-Theorem-](https://github.com/divyanshp0109-ux/Cognition-Substrate-Theorem-) ⭐0 — This repository contains the complete, formally verified proofs for the Cognition Substrate Theorem (CST).
- [ericequalsfive/conjecture-resolutions](https://github.com/ericequalsfive/conjecture-resolutions) ⭐0 — Resolutions of open mathematical conjectures, formally verified in Lean 4 / Mathlib
- [Fuji123-INIAD/five-point-covering-density](https://github.com/Fuji123-INIAD/five-point-covering-density) ⭐0 — Sharp five-point covering density theorem, formally verified in Lean 4. Human-supervised AI-driven research.
- [garaemon/nba-cba-lean](https://github.com/garaemon/nba-cba-lean) ⭐0 — Formal verification of NBA CBA using Lean
- [Gelukkig95/simple-convex-venn](https://github.com/Gelukkig95/simple-convex-venn) ⭐0 — Formally verified simple convex 8- and 9-Venn diagrams (k*(8) <= 8, k*(9) <= 25) with exact Z^2 coordinates and pure Lean 4 proofs.
- [hamiltoneyeinc/p01-verified-cl-optics](https://github.com/hamiltoneyeinc/p01-verified-cl-optics) ⭐0 — Preprint (not yet peer reviewed): Formal Verification of Coupled Contact-Lens First-Trial Optics (Lean 4 + independent real-ray verification)
- [headllesslulu/projective-exact-period-counterexample](https://github.com/headllesslulu/projective-exact-period-counterexample) ⭐0 — A rigorous counterexample to Conjecture 6.1 of Benedetto et al. (2019) on exact-period point counts in arithmetic dynamics, formally verified in Lean 4.
- [IulianRobert94/positive-cubic-splitting-fields](https://github.com/IulianRobert94/positive-cubic-splitting-fields) ⭐0 — The seven pairs of positive parameters with equal splitting fields for X^3+sX+s, formally verified in Lean.
- [ivan-fr/fewnomial-codim3-records](https://github.com/ivan-fr/fewnomial-codim3-records) ⭐0 — Formally verified fewnomial lower bounds in Lean 4.36.0: B(2,k)>=3k (B(2,3)>=9, B(2,4)>=12, B(2,5)>=15), irreducible 3D B(3,3)>=12, and pure degree-24 trinomial S_3(3,3,3)>=10
- [ivan-fr/fewnomial-codim3-records-v2](https://github.com/ivan-fr/fewnomial-codim3-records-v2) ⭐0 — Formally verified fewnomial lower bounds (Lean 4.36.0, Rust, 600-digit mpmath): bivariate records for k=3..7, explicit irreducible 3D B(3,3)>=12, and 3D trinomial symmetry obstruction
- [jeffadickson/CDCForge](https://github.com/jeffadickson/CDCForge) ⭐0 — Formally verified SystemVerilog Clock Domain Crossing (CDC) IP library for Xilinx, Gowin, Lattice, Microchip/Actel, RTG4, and RTAX FPGAs — proved with VeloFormal
- [junshanxu/contract-lean-verify](https://github.com/junshanxu/contract-lean-verify) ⭐0 _[archived]_ — ERC-20 smart contract formal verification in Lean 4 (14 theorems, zero sorry)
- [kelemeno/contracts-formal-verification](https://github.com/kelemeno/contracts-formal-verification) ⭐0
- [LAD021/ramanujan-congruence](https://github.com/LAD021/ramanujan-congruence) ⭐0 — Formal verification in Lean 4 of Ramanujan 1919: p(5n+4) = 0 mod 5, with the full AI trajectory including mistakes
- [LAguilon/reinsuranceLeanCockpit](https://github.com/LAguilon/reinsuranceLeanCockpit) ⭐0 — Formal verification and risk-intelligence engine for bound reinsurance portfolios: exact integer arithmetic, kernel-checked invariants, executable loophole and Solvency II cockpit.
- [larswagoner/formal_noetherian_completion](https://github.com/larswagoner/formal_noetherian_completion) ⭐0 — Formally verified proof that the associated graded ring of a Noetherian ring is Noetherian.
- [lfglabs-dev/glamsterdam-proof-closure](https://github.com/lfglabs-dev/glamsterdam-proof-closure) ⭐0 — Lean 4.31 formal verification monorepo for Glamsterdam EIPs (EIP-8246, EIP-8037/8038/2780/7778, EIP-7732/8282) powered by turbo-lean
- [Li-Evan/math-conjecture-proofs](https://github.com/Li-Evan/math-conjecture-proofs) ⭐0 — Proofs of open math conjectures, each in its own folder with an English write-up, source reference, and formal verification.
- [lioristhmus/no-exactly-three-dlo-comparator](https://github.com/lioristhmus/no-exactly-three-dlo-comparator) ⭐0 — Lean Comparator certificate for the Diderot Formal Verification of No Set Carries Exactly Three Dense Linear Orders.
- [liuweid95-hash/ctln-unbounded-thresholds](https://github.com/liuweid95-hash/ctln-unbounded-thresholds) ⭐0 — Lean 4.33.1 + Mathlib formal verification (Stage 1) and paper v1.3 source for Unbounded Parameter Thresholds for Non-Clique Stable Fixed Points in CTLNs
- [liuweid95-hash/neural-codes-six-neurons](https://github.com/liuweid95-hash/neural-codes-six-neurons) ⭐0 — Lean 4 formal verification & paper: Non-monotonicity of closed convexity and locally good non-convex neural codes on 6 neurons (disproving Conjecture 3.13 & lowering Remark 3.4)
- [lluiseriksson/conditional-maintenance-work-v2](https://github.com/lluiseriksson/conditional-maintenance-work-v2) ⭐0 — Formally verified v2 upgrade of ARR-2025-76C3S3SSMP8HJ8NF: The Conditional Maintenance Work Theorem (Lean 4.36.0 + Zero-Float SymPy)
- [lulgabc/codes-fr](https://github.com/lulgabc/codes-fr) ⭐0 — Dual-workspace static analysis (Soufflé Datalog) & formal verification (SWI-Prolog + Lean 4) of French codified law
- [nuki019/pcf-choosability-girth6](https://github.com/nuki019/pcf-choosability-girth6) ⭐0 — Formally verified proper conflict-free (deg+2)-choosability of sparse graphs with girth >= 6 and mad < 8/3 (Lean 4.36.0 + Mathlib)
- [nuki019/union-closed-03830](https://github.com/nuki019/union-closed-03830) ⭐0 — Formally verified 0.3830 lower bound for the union-closed sets conjecture (Lean 4.36.0 + Mathlib)
- [OdeenChang/ca-law-lean](https://github.com/OdeenChang/ca-law-lean) ⭐0 — Formal verification and structural auditing of all 5,874 Canadian federal Acts & Regulations in Lean 4 (498 kernel-proved faults)
- [OdeenChang/cn-law-lean](https://github.com/OdeenChang/cn-law-lean) ⭐0 — Static cross-reference auditing and Lean 4 formal verification for Chinese statutory texts (built on LawRefBook/Laws)
- [ojco142857-code/MILO-Theorem-530-Universal-Closure-Coprime-Triples](https://github.com/ojco142857-code/MILO-Theorem-530-Universal-Closure-Coprime-Triples) ⭐0 — Mathematical research on the universal exclusion of three or more coprime axes (c ≥ 3) in three infinite families of triprime centers of 3×3 magic squares of squares. Includes algebraic proofs and Lean 4.36.0 formal verification.
- [Pereste-Health/clinlean](https://github.com/Pereste-Health/clinlean) ⭐0 — Formal verification of clinical practice guidelines and FDA drug labels in Lean 4 and Z3
- [Quantum4242/mizzi-conjectures](https://github.com/Quantum4242/mizzi-conjectures) ⭐0 — Proofs of Mizzi's conjectures on canonical double covers and unstable asymmetric graphs, with cycle-packing extensions and Lean 4 formal verification.
- [rpinho/lean-math-bounty](https://github.com/rpinho/lean-math-bounty) ⭐0 — Formally verified Solana on-chain Math Bounty Vault for Tao's C_100 unit-triangle-free problem, built in Lean 4 on lean-svm (1,393 theorems, 0 sorry, LiteSVM-tested)
- [saabach/bimeron-in-curved-geometry](https://github.com/saabach/bimeron-in-curved-geometry) ⭐0 — Analytical micromagnetics of bimerons in curved geometry with formal verification in Lean 4.
- [safix-afk/CertiCSG](https://github.com/safix-afk/CertiCSG) ⭐0 — Formal Verification of Stochastic Gradient Descent Convergence
- [SarahMMMLi/QuditCliffordLean](https://github.com/SarahMMMLi/QuditCliffordLean) ⭐0 — Formal verification of qudit Clifford completeness in Lean
- [shawncalvinsnelling/axezent-opac016-type-c-exact-kappa](https://github.com/shawncalvinsnelling/axezent-opac016-type-c-exact-kappa) ⭐0 — Standalone proof, exact audits, referee package, and formal-verification work for AXZ-OPAC-016 — Type-C Signed-Component Exact Kappa Lemma.
- [thewulf7/lean-cz-law](https://github.com/thewulf7/lean-cz-law) ⭐0 — Formal verification and bug-finding for Czech laws in force (Sbírka zákonů) in Lean 4 + Rust
- [UniquesKernel/Formal-Verification-Template-C](https://github.com/UniquesKernel/Formal-Verification-Template-C) ⭐0 — A template for building high-performance C/C++ projects with formal verification using Lean 4 and property-based testing.
- [VjekoKovac/lean-large-configurations](https://github.com/VjekoKovac/lean-large-configurations) ⭐0 — Lean 4 formal verification of Theorems 1, 2, 3 of Kovač and Santos Sepčić from arXiv:2604.18544v1.
- [wechselstrom/cpu_sim](https://github.com/wechselstrom/cpu_sim) ⭐0 — Formal verification of a tiny simulated cpu
- [weingartlorenz/RungeKuttaLean](https://github.com/weingartlorenz/RungeKuttaLean) ⭐0 — A complete formal verification of Butcher's Theorem for Runge-Kutta methods in Lean 4. This project formalizes B-series, rooted trees, and proves that the algebraic conditions B(p), C(η) , and D(ζ)  are sufficient for method order.
- [wyj0707/Minimal-Optimal-Control](https://github.com/wyj0707/Minimal-Optimal-Control) ⭐0 — A Formal Verification Framework for Minimal Optimal Control and Its Applications
- [xxxxx119/cat-map-heat-transport](https://github.com/xxxxx119/cat-map-heat-transport) ⭐0 — A dynamic law of large numbers for heat transport under deterministic cat-map forcing, with partial Lean formal verification.
- [yukeins/Spectral-Confinement-Lean4](https://github.com/yukeins/Spectral-Confinement-Lean4) ⭐0 — Lean 4 formal verification of self-adjoint scaling generators and spectral confinement
- [zksecurity/clean-midnight](https://github.com/zksecurity/clean-midnight) ⭐0 — Formal verification of Midnight's Halo2 circuits in Clean
- [ZovacX/remainder-squares-conjecture](https://github.com/ZovacX/remainder-squares-conjecture) ⭐0 — A formally verified proof and strengthening of a number theory conjecture concerning square sums of divisor remainders.

## c (broad, top 1000)  —  `c`  (60 repos) (showing top 60 of 103 that matched C-family signals)

- [sneeker/heresy](https://github.com/sneeker/heresy) ⭐141 — Fil-C -> Haskell compiler with a Lean 4 checker that validates generated modules against the typed C syntax tree
- [tydeu/lean4-alloy](https://github.com/tydeu/lean4-alloy) ⭐86 — Write C shims from within Lean code.
- [spicylemonade/c-hd-proof](https://github.com/spicylemonade/c-hd-proof) ⭐65 — C-HD: Lean 4 proof package for a directed single-source shortest-path bound (snapshot 2026-09-20)
- [AlexeyMilovanov/kolmogorov-complexity-lean](https://github.com/AlexeyMilovanov/kolmogorov-complexity-lean) ⭐13 — Formalization of Algorithmic Information Theory  in Lean 4
- [GritMeng/Value-Chain-Physics](https://github.com/GritMeng/Value-Chain-Physics) ⭐8 — Value Chain Physics & Systems Science: Six Fundamental Laws, 5D Orthogonal State Model, Lean 4/Z3 formal proofs & non-commercial C++20 deterministic engine benchmarks for Non-IID strongly coupled giant systems. | 价值链物理学与系统科学：六大基本定律、五维三态模型、形式化验真与确定性引擎非商业压测主仓。
- [poteat/lean-bytes](https://github.com/poteat/lean-bytes) ⭐8 — Verified ByteArray primitives in C
- [drcicero/sqlite.lean](https://github.com/drcicero/sqlite.lean) ⭐7 — A thin wrapper around the sqlite3 C api for lean.
- [jconorgrogan/palomar-chair-verification](https://github.com/jconorgrogan/palomar-chair-verification) ⭐7 — Lean formalizations of aperiodic monotiles: JACKIE (4D), CLARK (5D), and constructions in every dimension d > 2. CLARK is Palomar-verified; verification of the remaining results awaits additional compute after the all-dimensional preflight exhausted its worker time budget.
- [Asad-Shahab/erdos-809-lean](https://github.com/Asad-Shahab/erdos-809-lean) ⭐6 — Lean 4 formalization of Erdős Problem #809 for all odd cycles C_{2k+1}, k ≥ 3
- [jihoo-language/jihoo](https://github.com/jihoo-language/jihoo) ⭐5 — A systems programming language that is as fast as C and memory-safe without lifetime annotations or a garbage collector.
- [ikelax/algebraic-complexity](https://github.com/ikelax/algebraic-complexity) ⭐4 — A blueprint for a formalization of Algebraic Complexity in Lean.
- [bjbraams/lean-CA](https://github.com/bjbraams/lean-CA) ⭐3 — Formalization of basic theory of single variable complex analysis
- [openedges/elk-lean](https://github.com/openedges/elk-lean) ⭐3 — Eclipse Layout Kernel (ELK) 0.12.0 ported to pure Lean 4 — same layouts as ELK Java, native CLI/C API, Node.js addon, WebAssembly, elkjs-compatible npm package
- [RSoulatIOHK/Dion](https://github.com/RSoulatIOHK/Dion) ⭐3 — A C/Lean Node for Cardano
- [Beneficial-AI-Foundation/leantls](https://github.com/Beneficial-AI-Foundation/leantls) ⭐2 — TLS 1.3 client and a terminal web browser written in Lean 4, with proofs and RFC vectors as specs; compiles to C
- [brianredbeard/hecke-mass-kernel](https://github.com/brianredbeard/hecke-mass-kernel) ⭐2 — Exact rational arithmetic for class masses and Hecke sums over finite tables, specified in Lean 4 with C and Rust implementations tested against Lean-generated fixtures.
- [cla7aye15I4nd/oss-proof](https://github.com/cla7aye15I4nd/oss-proof) ⭐2 — Lean proofs for zlib, reproducible C source fidelity checks, and Lean-to-C extraction
- [ekmett/auth](https://github.com/ekmett/auth) ⭐2 — c++26 authenticated data structures
- [fcescob/bf-c20](https://github.com/fcescob/bf-c20) ⭐2 — Self-contained Berge–Fulkerson C(20) proof with complete Lean formalization, explicit native-evaluation trust, and exhaustive certificates.
- [jeffbaumes/lean-c](https://github.com/jeffbaumes/lean-c) ⭐2 — A Low*-style C-like language deeply embedded in Lean 4, with a formal semantics, program logic, and (eventually) readable C output
- [kaito2/lean-http](https://github.com/kaito2/lean-http) ⭐2 — Pure Lean 4 HTTP/1.1 server library inspired by go-chi/chi. No C FFI, no external dependencies.
- [mkatkov/lean_c](https://github.com/mkatkov/lean_c) ⭐2 — Lean-based framework to generate portable C and enable machine-checked code manipulation.
- [n-yamaguchi-0729/ProCGroups](https://github.com/n-yamaguchi-0729/ProCGroups) ⭐2 — Profinite and pro-C groups in Lean 4.
- [ryzfsu/abc-log-bound-subexponential](https://github.com/ryzfsu/abc-log-bound-subexponential) ⭐2 — A subexponential upper bound for log c in the abc conjecture (paper and Lean 4 formalization)
- [Vulkin-prog/paper-c-lean](https://github.com/Vulkin-prog/paper-c-lean) ⭐2 — Lean 4 formalization accompanying Paper C — 4,070 audited public declarations; zero sorry in the frozen core and Solution files; seven explicit external literature bridges; byte-hashed manuscripts and reproducible kernel audit.
- [abhijit-c/abhijit-c.github.io](https://github.com/abhijit-c/abhijit-c.github.io) ⭐1
- [alexspetty/nfield](https://github.com/alexspetty/nfield) ⭐1 — C tools and Lean proofs for digit fields, alignment, and collision spectra.
- [anaxia-research/Poincar-conjecture-lean-verification-full-Julia-Shell-C-C-](https://github.com/anaxia-research/Poincar-conjecture-lean-verification-full-Julia-Shell-C-C-) ⭐1
- [FordUniver/lean-comp-bench](https://github.com/FordUniver/lean-comp-bench) ⭐1 — Baseline performance benchmarks: Lean 4 vs C/C++/Rust/Haskell on core algorithms
- [frjnn/bf-c24](https://github.com/frjnn/bf-c24) ⭐1 — Lean formalization of the Berge–Fulkerson C(24) theorem, with exhaustive finite verification and reproducible proof evidence.
- [houyx22/causal_lowerbound](https://github.com/houyx22/causal_lowerbound) ⭐1 — Lean 4 formalization of minimax lower bounds for pointwise CATE estimation. Parts B and C complete.
- [hra687261/diva](https://github.com/hra687261/diva) ⭐1 — DIVA: a (protoype) program verification and analysis tool for a subset of C and OCaml, written in Lean4.
- [Isabelle9999/c-to-rust-check](https://github.com/Isabelle9999/c-to-rust-check) ⭐1 — Behavior-preservation checks for C-to-Rust migration, which aims to end memory-safety bugs in C.
- [joelcanary/b37s2378-c5-spaceship-lean](https://github.com/joelcanary/b37s2378-c5-spaceship-lean) ⭐1 — Lean 4: an orthogonal spaceship of speed c/5 (177 cells) in the Life-like rule B37/S2378 and three rules next to it
- [lecopivo/lean-cpp-ffi](https://github.com/lecopivo/lean-cpp-ffi) ⭐1 — test of using c++ in lean ffi
- [lockqueue/intmul](https://github.com/lockqueue/intmul) ⭐1 — Integer Multiplication Below  n log ⁡ n : Papers, Lean 4 Formalizations, Python Reference Implementation, and Companion C/GMP Implementation
- [MichaelStollBayreuth/RatpointsLean](https://github.com/MichaelStollBayreuth/RatpointsLean) ⭐1 — A verified Lean 4 model of ratpoints, the C program that finds the rational points of bounded height on y^2 = F(x, z) by sieving
- [ryogrid/JomoDB](https://github.com/ryogrid/JomoDB) ⭐1 — A simple on-disk embedded KVS written in C++23, whose core algorithms are formally proved in Lean 4
- [ryogrid/JomoDB_Zeta](https://github.com/ryogrid/JomoDB_Zeta) ⭐1 — Embedded KVS having Transaction and Stream I/F written in C++23, whose core algorithms are formally proved in Lean 4
- [ryzfsu/abc-log-bound-two-ninths](https://github.com/ryzfsu/abc-log-bound-two-ninths) ⭐1 — An upper bound for log c in the abc conjecture with exponent 2/9 (paper and Lean 4 formalization)
- [scidonia/sealean](https://github.com/scidonia/sealean) ⭐1 — A Lean model of a C subset's semantics and the contract language over it
- [Trlstanc/latin-square-imbalance](https://github.com/Trlstanc/latin-square-imbalance) ⭐1 — Verified Lean 4 library (20 modules, 0 sorry), CUDA/C solvers (all n<=79), and open-problem roadmap for Latin square imbalance (n ≡ 1 mod 3)
- [V-Sekai-archive/contract-rotation-star](https://github.com/V-Sekai-archive/contract-rotation-star) ⭐1 — The rotational-star rotation solver: Lean spec and proofs, Slang kernels and a C port
- [V-Sekai-archive/contract-sinew-align](https://github.com/V-Sekai-archive/contract-sinew-align) ⭐1 — The rotation fitter: its Lean specification and its C port, linked by the drape and headfit guests
- [V-Sekai-archive/interactor-character-domain-c-abi](https://github.com/V-Sekai-archive/interactor-character-domain-c-abi) ⭐1 — A pure-Lean character model whose rig, skin and pose goals the RECTGTN planner solves unchanged.
- [willk30/c94-upper-bound-lean4](https://github.com/willk30/c94-upper-bound-lean4) ⭐1 — Standalone Lean 4 (v4.36.0) formalization of C94 <= 1.570479158429 for online bin packing (Tao Optimization Constant 94a)
- [x1tp/satlab-p-vs-np](https://github.com/x1tp/satlab-p-vs-np) ⭐1 — Zero-dependency Python 3.11 + C++20 3-SAT proof-complexity & adversarial red-teaming research workbench (Experiments 1-7)
- [adsor27/erdos23-lean4-reduction](https://github.com/adsor27/erdos23-lean4-reduction) ⭐0 — Zero-sorry Lean 4 reduction and verified cut/double-counting framework for Erdős Problem #23, plus Python SDP and C branch-and-bound solvers
- [Algebra-of-Feeling/algebra-of-feeling](https://github.com/Algebra-of-Feeling/algebra-of-feeling) ⭐0 — Verification core for the Algebra of Feeling manuscript: Lean 4 proofs, C++23 realization, Sounio comparator (ADR009).
- [ARTHONG1/domination-polynomial-independent-verification](https://github.com/ARTHONG1/domination-polynomial-independent-verification) ⭐0 — Manuscript, C++17 exhaustive tree computations, and Lean 4 formalisation for 'Unimodality of domination polynomials of forests with upper domination gap at most four'
- [brian-egra/all-integer-additive-primes-grh-2026](https://github.com/brian-egra/all-integer-additive-primes-grh-2026) ⭐0 — All-integer proofs of four classical additive prime conjectures under Dirichlet GRH (256-bit Arb, C++20 Pocklington bridge, standalone Lean 4)
- [carlostoledo1891/ramsey-r310-c35](https://github.com/carlostoledo1891/ramsey-r310-c35) ⭐0 — Theorem C35 in Lean 4 + Mathlib: a triangle-free graph with no independent 10-set that contains an induced C35(1,7,11,16) has at most 39 vertices. AI-written Lean (GPT-6.2 Astra, Claude), directed by Carlos Toledo.
- [CasimirKnights/Orbital](https://github.com/CasimirKnights/Orbital) ⭐0 — The Spherical Unit Base, formalized in Lean 4 — C. Forrester
- [cla7aye15I4nd/7zip-f](https://github.com/cla7aye15I4nd/7zip-f) ⭐0 — Lean 4 top-down modeling and safety verification of the official 7-Zip C SDK
- [cmbant/airy-edge-companion](https://github.com/cmbant/airy-edge-companion) ⭐0 — Companion to the Airy-edge papers on Fourier sign uncertainty and the large-c modular bootstrap: articles, supplements, verification programs and Lean formalisation
- [dec9ue/CLeanToy](https://github.com/dec9ue/CLeanToy) ⭐0 — A single C unit test turned into a Lean proof with CLean and Codex CLI
- [DICTOR-Master/dicto-ice-stacking-lean](https://github.com/DICTOR-Master/dicto-ice-stacking-lean) ⭐0 — Ice stackings in Lean: keep-and-swap labellings on the bond graph of any stacking are exactly the h/c words (companion to DICTO's paper #131)
- [dvip1/ledger](https://github.com/dvip1/ledger) ⭐0 — LoggerBench server in Lean 4 with a small C io_uring shell
- [EdouardBonnet/polynomial-grid-minor-theorem](https://github.com/EdouardBonnet/polynomial-grid-minor-theorem) ⭐0 — Formalization in Lean 4 that graphs of treewidth at least c k^8 log^{c'} k admit a k x k grid minor, building on this paper https://www.sciencedirect.com/science/article/pii/S0095895620300952 and the dependencies therein.
- [emirhaninan/shannon-capacity-c7](https://github.com/emirhaninan/shannon-capacity-c7) ⭐0 — New lower bounds on the Shannon capacity of odd cycles: Θ(C7) >= 3.2588405877 and Θ(C13) >= 6.3029303591, with exact certificates. The search strategy was conceived by me and the code developed through many a back and forth with Claude.

## cpp  —  `cpp`  (2 repos)

- [ByteCorn/llama-stack](https://github.com/ByteCorn/llama-stack) ⭐1 — Hybrid CPU+GPU LLM inference with LLaMA.cpp
- [JLimperg/aesop-script-evaluation](https://github.com/JLimperg/aesop-script-evaluation) ⭐1 — Mathlib fork belonging to the evaluation for the CPP 2025 paper "Tactic Script Optimisation for Aesop"

## c++ (broad)  —  `cplusplus`  (39 repos)

- [GuoruiMaGRM/Yau-Conjecture](https://github.com/GuoruiMaGRM/Yau-Conjecture) ⭐1 — Yau’s conjecture asserts that the moduli algebra of an isolated weighted homogeneous hyper surface singularity over C has no nonzero derivation of negative degree. We prove this conjecture.
- [mahdi-jfri/MinCostFlowAlmostLinear](https://github.com/mahdi-jfri/MinCostFlowAlmostLinear) ⭐1 — Lean 4 formalization of the deterministic almost-linear-time minimum-cost flow algorithm (arXiv:2309.16629): exact min-cost flow in m^(1+o(1)) log U log C time, fully machine-checked.
- [BenFrohman/frohmanian-tether-conditional-regularity](https://github.com/BenFrohman/frohmanian-tether-conditional-regularity) ⭐0 — Conditional continuation & small-data regularity for 3D Navier–Stokes on T³ with the Frohmanian Tether as a metric term (classical A/B/C cited; large-data regularity open)
- [cicorias/formal-software-verification](https://github.com/cicorias/formal-software-verification) ⭐0 — formal software verification A hands-on course in formal software verification for C and systems engineers, built around Anthropic's LLMs are making formal software verification feasible at a much larger scale (Oct 2026).
- [haibo18/doubao-nobel-buchwald-hartwig-c-n-cross-coupling-amination-skill](https://github.com/haibo18/doubao-nobel-buchwald-hartwig-c-n-cross-coupling-amination-skill) ⭐0 — Buchwald–Hartwig 钯催化 C–N 交叉偶联芳基胺化方法学候选课题；Buchwald–Hartwig Pd-catalyzed C–N cross-coupling (arylamination) Nobel Chemistry candidate topic.
- [huqingzhen8-lgtm/erdos-708-g7](https://github.com/huqingzhen8-lgtm/erdos-708-g7) ⭐0 — Computer-assisted proof and Lean 4 formalization of g(7) = 9 for Erdős Problem #708 (Erdős–Surányi interval product problem), with manuscript and reproducible C++17/Python certificates
- [inc-research/lorentz-c-time-series](https://github.com/inc-research/lorentz-c-time-series) ⭐0 — A Lean-verified kinematics of the Lorentz c for time series
- [jfhg/c2lean](https://github.com/jfhg/c2lean) ⭐0 — Experimental Lean models of compiled C programs
- [jjtripodo-lgtm/c13-covering-number](https://github.com/jjtripodo-lgtm/c13-covering-number) ⭐0 — The covering number C(13,7,4)=30: manuscript, exact computational verification, and classification-relative Lean formalization.
- [jkudlerflam/entropic-c-theorem-lean](https://github.com/jkudlerflam/entropic-c-theorem-lean) ⭐0 — Lean 4 formalization of an entropic c-theorem in 2D algebraic QFT (AI-generated; not checked by a human for faithfulness)
- [jmars/cpm-lean-mathlib](https://github.com/jmars/cpm-lean-mathlib) ⭐0 — The mathlib companion lane of cpm-lean: Choi–PSD over C and the Ind-completion. Clone beside jmars/cpm-lean and dcare/lean (path requires).
- [kim-em/nauty-verified](https://github.com/kim-em/nauty-verified) ⭐0 — Machine-checked refinement from nauty's C code to HexGraphIso, down to x86-64
- [koolkao/mo381998-hadwiger-saturation](https://github.com/koolkao/mo381998-hadwiger-saturation) ⭐0 — Answer to MathOverflow 381998: complements of C_{4k+1} are vertex-critical and every added edge raises the Hadwiger number; census n <= 10; Lean check (n = 9)
- [kpcpark/unbounded-fanin-divalg](https://github.com/kpcpark/unbounded-fanin-divalg) ⭐0 — Lean 4.36.0 formalization and symbolic verifier proving C_∞(ℂ^c) = 3c and division-algebra unbounded fan-in lower bounds
- [kts-global/lean-proofs-navier-stokes-cd](https://github.com/kts-global/lean-proofs-navier-stokes-cd) ⭐0 — Lean 4 - Proof - Navier–Stokes C/D (KTS Global)
- [lluiseriksson/acyclic-index-c55](https://github.com/lluiseriksson/acyclic-index-c55) ⭐0 — Refutation of unordered witness-tree compression for the acyclic chromatic index (C_55), exact orbit-stabilizer collapse, and Lean 4.36.0 + exact-Q certified plane-tree bounds (ARR-2026-5RJ5AJ17JW8H0VZK)
- [lluiseriksson/autoconvolution-c1a-moment-duality](https://github.com/lluiseriksson/autoconvolution-c1a-moment-duality) ⭐0 — Rigorous proof of C_{1a} >= 263/200 = 1.315 and B_2[g] Sidon bound sigma < 1.744083 via Hybrid Fourier-Moment Duality (zero-float, mpmath.iv, Lean 4.36.0)
- [lluiseriksson/jsp-000410-lemniscates](https://github.com/lluiseriksson/jsp-000410-lemniscates) ⭐0 — Lean 4.31 formalization of JSP-000410 / Erdős Problem #511 (Pommerenke 1961 / Huang 2025): monic complex polynomials with arbitrarily many lemniscate components of diameter > c for every c in (0, 4).
- [lluiseriksson/offdiag-ramsey-multiplicity-k4-k5](https://github.com/lluiseriksson/offdiag-ramsey-multiplicity-k4-k5) ⭐0 — Lean 4 formalization of improved upper bounds on the off-diagonal Ramsey multiplicity c_{4,5} (< 0.007859602) via O^-(6,2) elliptic orthogonal graphons
- [lluiseriksson/reverse-brunn-minkowski-c70](https://github.com/lluiseriksson/reverse-brunn-minkowski-c70) ⭐0 — First explicit finite upper bounds on Milman's Reverse Brunn-Minkowski constant C_70 (< 13.589 all-n), simultaneous M-ellipsoids, Lozanovskii unconditional bound (< e), and low-dim kinematic bounds (ARR-2026-73AG1DQKM199H9A8)
- [lluiseriksson/turan-power-sum-c42](https://github.com/lluiseriksson/turan-power-sum-c42) ⭐0 — Unconditional lower bound R_n > 251/500 = 0.502 for Turan's Pure Power Sum Constant (C_42 / Erdos #519), 100% Lean 4.36.0 kernel-verified (ARR-2026-44BA0G4B9D8EYRH4)
- [mathesis-papers/10.5281-zenodo.23885968-oeis-a391810-formula-5-comments-c-1-c-10-and-prime-index-vanishing](https://github.com/mathesis-papers/10.5281-zenodo.23885968-oeis-a391810-formula-5-comments-c-1-c-10-and-prime-index-vanishing) ⭐0 — OEIS A391810: formula (5), COMMENTS (C.1)--(C.10), and prime-index vanishing
- [milanleonard/subquadratic-online-snake](https://github.com/milanleonard/subquadratic-online-snake) ⭐0 — Breaking the Quadratic Barrier in Online Snake: O(N^{7/4}) guaranteed-win algorithm, structural barriers, lower bounds, Lean 4 safety kernel, and C++20 benchmarks
- [ojrad13o/erdos-166-r4k-lower-bound-lean](https://github.com/ojrad13o/erdos-166-r4k-lower-bound-lean) ⭐0 — Lean 4 formalization of R(4,k) >= c k^3/(log k)^6 (Erdős Problem 166, Mattheus–Verstraëte)
- [OMUX-KUT/Multi-Attractor-KUT-E-C-G](https://github.com/OMUX-KUT/Multi-Attractor-KUT-E-C-G) ⭐0 — Production implementation of Multi-Attractor KUT (E=C=G) for non-contractible manifold routing and Pareto-optimal test-time search.
- [outside-context/tao-c71-verification](https://github.com/outside-context/tao-c71-verification) ⭐0 — Independent Lean 4 proof and dual-interval replay of the Fourier Entropy-Influence lower bound C_71 > 6.521851167347822397 ([Vat2026])
- [Pancakey8/flexbox](https://github.com/Pancakey8/flexbox) ⭐0 — Flexbox-like layout library in C
- [reutermj/cstyle-lean](https://github.com/reutermj/cstyle-lean) ⭐0 — C styled syntax for lean
- [robsimmons/ovenchar-2025-09-12](https://github.com/robsimmons/ovenchar-2025-09-12) ⭐0 — Jason and Rob's grand adventure in reducing the size of the C code Lean outputs for a toy example
- [shatianming5/gdbh](https://github.com/shatianming5/gdbh) ⭐0 — Lean 4/mathlib Binary Goldbach formalization worktree with Path C controller scoreboard
- [sntntHb/restarting-weak-monotonicity-lean4](https://github.com/sntntHb/restarting-weak-monotonicity-lean4) ⭐0 — Standalone pure Lean 4 (Init-only) proof of undecidability of weak c-monotonicity and weak monotonicity for RWW- and RRWW-automata (Otto ITAT 2020, FORM-21099)
- [SuperAudric/Converting-C-Graph-Theory-Program-to-Lean](https://github.com/SuperAudric/Converting-C-Graph-Theory-Program-to-Lean) ⭐0 — Converting an existing C# program on graph canonization into Lean so I can work with it more with proofs.
- [syoyo/nanoimage](https://github.com/syoyo/nanoimage) ⭐0 — Nanoscale image loader/writer in C
- [truth-mines/metacyclic-group-determinants](https://github.com/truth-mines/metacyclic-group-determinants) ⭐0 _[archived]_ — Lean 4.35.0 proof resolving the Section 8 open question of Panraksa (arXiv:2611.38870): uniform-p exclusion of +-p^(2p+3) from integer group determinants of C_{p^2} rtimes C_p for all primes p >= 5
- [V-Sekai-archive/interactor-taskweft-fbd-static](https://github.com/V-Sekai-archive/interactor-taskweft-fbd-static) ⭐0 _[archived]_ — Lean 4 static analyser for IEC 60848 GRAFCET, callable from Elixir via a C NIF. See RFD 2149.
- [Visio-Vanitas/goldbach-sieve-parity-toolkit](https://github.com/Visio-Vanitas/goldbach-sieve-parity-toolkit) ⭐0 — Lean 4.36.0 (6,608 standard-axiom theorems) & zero-dependency Python/C++20 toolkit: smooth-moving divisor Hecke-squaring records (107/189, 3092/5409, D+(7/12), 139/228), zero-z0 signed Chen sieve, single-H bilinear reflected Chowla below H/(log H)^2, Type-I clearance & parity capacity obstructions.
- [wi001/bend2-trials](https://github.com/wi001/bend2-trials) ⭐0 — Testing Bend 2's claims: BB(2) = 6 proven in Bend, and a pre-registered comparison of verified parallel set operations against Lean and C
- [xccElephant/davenport-c53-lean](https://github.com/xccElephant/davenport-c53-lean) ⭐0 — Sharpened Upper Bounds for the Davenport Constant C_53 of C_n^3: A Machine-Verified Proof of C_53 <= 56/17 in Lean 4.33.1 + Mathlib
- [ywatanabex/coefficientwise-rigidity-lean](https://github.com/ywatanabex/coefficientwise-rigidity-lean) ⭐0 — Lean 4 formalization of the main Theorems A-C of Coefficientwise Extremality and Rigidity for Independent Sets in Bipartite Graph Covers.
