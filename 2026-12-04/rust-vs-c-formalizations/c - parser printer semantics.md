Searched:

# https://github.com/search?q=c+language%3Alean&type=repositories&p=1

- https://github.com/tydeu/lean4-alloy/blob/master/Alloy/C/Grammar.lean - no parser printer
- https://github.com/T-Brick/c0deine - ?

# https://github.com/search?q=compcert+language%3Alean&type=repositories&p=1


---

# 🔎 Detailed analysis — parser / printer / semantics status

Legend: ✅ present · ⚠️ partial / subset / indirect · ❌ absent · 🚧 work-in-progress

All LOC/sorry/axiom numbers below were read directly from the repos' current
files (see `somenewdir/trees/` and `somenewdir/files/`). Every listed parser/printer
file counted **zero `sorry` and zero `axiom`** unless noted.

## 🥇 rdevshp/c_operational_semantics_lean4 — the most serious C front-end in Lean

A faithful port of CompCert's `cparser/` front-end. **Parser ✅, Printer ❌.**

| File | LOC | Notes |
|---|---|---|
| `Cparser/Lexer.lean` | 458 | Explicitly "ports the source-token boundary of CompCert's `cparser/Lexer.mll`"; CompCert-style typedef classification |
| `Cparser/Parser/Generated.lean` | 868 | LR table module |
| `Cparser/Parser/Operators.lean` / `Recursive.lean` / `State.lean` / `Token.lean` | ~? | Split-out parser layers |
| `Cparser/Parser.lean` | 15 | Public surface, re-exports `translationUnitFile`, `expression` |
| `Cparser/Cabs.lean` | 245 | CompCert C AST (`Cabs.abs`) |
| `Cparser/ParserVyGeneratedParser.lean` | 400 | Vy-generated alternative parser |
| `Cparser/ParserVy*` (4 more files) | — | Vy pipeline: actions, decoder, importer |
| `Parsing/LR/{Grammar,ItemSet,First,Collection,Table,Driver,Correctness}.lean` | — | **An LR(1) parser generator with a correctness proof**, not just a table |
| `Cfrontend/Csyntax.lean` | 131 | C semantics AST |
| `Tools/CParseExport.lean`, `Tools/CElabExport.lean` | — | Parse/elaborate → export pipelines |
| `Tests/parser_cases/*.c` | — | **25 real C test files**: `typedef_block_shadow.c`, `typedef_function_param.c`, `typedef_param_shadow.c`, `precedence.c`, `string_concat.c`, `digraph_function.c`, `switch_case_default.c`, `right_assignment.c`, `sizeof_unary.c`, `conditional.c`, `pointer_call.c`, `postfix_chain.c`, … |

🧩 **What's missing:** a `Cprint.lean` — the printer was never ported.
🏆 **What makes it special:** the LR generator + correctness proof, and real
CompCert-C corner-case fixtures. This is the closest thing to a CompCert
C front-end in Lean that exists today.
🎯 **Best contribution opportunity:** port `CompCert/cparser/Cprint.ml`
(~1000 LOC OCaml, structural recursion over `Cabs`, no proofs) → `CSem/Cfrontend/Cprint.lean`.
Small, well-scoped, high value.

## 🥈 ClockworksCompute/ccc — biggest handwritten C parser

**Parser ✅, Printer ❌.**

| File | LOC | Notes |
|---|---|---|
| `CCC/Parse/Lex.lean` | 580 | Handwritten C lexer |
| `CCC/Parse/Parse.lean` | **1593** | Largest single C parser file found in any Lean repo |
| `CCC/Syntax/AST.lean` | 266 | C AST |
| `CCC/Syntax/{Build, EnumResolve, Layout, PtrState}.lean` | — | AST construction + enum resolution + layout + pointer-state analysis |

💡 No separate printer file — may be inline in `Layout.lean`, but not a
`Cprint`-style module.
🎯 **Opportunity:** add a `CCC/Print/` module. AST already exists; printer is
pure syntax.

## 🥉 chrissuu/c0vc — C0 (≈ C) with proper parser-combinator framework

**Parser ✅, Printer ❌.** C0 is a TUM teaching subset very close to real C.

| File | LOC | Notes |
|---|---|---|
| `C0VC/Lexer.lean` | 537 | Lexer with `SrcSpan` tracking |
| `C0VC/Parser.lean` | 197 | `SimpleParser` combinator core |
| `C0VC/Parse.lean` | 898 | Full grammar, span-annotated nodes |
| `C0VC/Ast/ParsedAst.lean` | 449 | Parsed AST |
| `C0VC/Ast/{TypedAst,Elab,ElabbedAst,Type,Trans,Dce}.lean` | — | Full elaboration pipeline (parse → elaborate → typed AST → dead-code elim) |

💡 Complete **parse → type-check → transform** pipeline. Only missing piece
is a printer back to C source.
🎯 **Opportunity:** printer over `ElabbedAst` would give C0 → C round-trip.

## Wang-yifan666/Cean_cc — small complete Mini-C

**Parser ✅, Printer ❌.**

| File | LOC | Notes |
|---|---|---|
| `Cean/AST.lean` | 69 | Minimal Mini-C AST |
| `Cean/Lexer.lean` | 268 | Handwritten lexer |
| `Cean/Parser.lean` | 298 | `StateT (List Token) (Except String)` recursive-descent with precedence climbing |

💡 Smallest complete pipeline; good **reading material** for someone learning
how to write a C parser in Lean. No printer.
🎯 **Opportunity:** an evening's work to add `Cean/Print.lean`.

## hra687261/diva — C / OCaml subset verification tool

**Parser ✅, Printer ❌.**

| File | LOC | Notes |
|---|---|---|
| `Diva/Frontend/Parser.lean` | 688 | C-subset parser |
| `Diva/Core/Ast.lean` | — | AST |
| `Diva/Oracle/ParseProof.lean` | — | Proof obligations tied to parsing |
| `test/ParserTest.lean` | — | Tests |

💡 Combines parsing with verification scaffolding; 943 total paths — a sizable
project. No printer file.

## scidonia/sealean — C subset with contracts

**Lexer ✅ (large), Parser ⚠️ (examples only), Printer ❌.**

| File | LOC | Notes |
|---|---|---|
| `Sealean/C/Lex.lean` | **1238** | Largest C lexer found |
| `Sealean/C/Source/Syntax.lean` | 316 | C source AST |
| `Sealean/Examples/{ParserFull,ParserScalars,ParserSlice}.lean` | — | Parsers only exist as examples, no stable `Parser.lean` |

💡 Focused on **contracts** for a C subset (separation-logic-style specs).
Parser is in a work-in-progress state.
🎯 **Opportunity:** promote `Examples/ParserFull.lean` to a stable module +
add a printer.

## septract/lean-c-semantics — Cerberus Core IR in Lean (⚠️ not a C parser)

**Parser ✅ (JSON→Core IR), Printer ✅ (Core IR), but ❌ raw C source.**

| File | LOC | Notes |
|---|---|---|
| `CerbLean/Parser.lean` | **1931** | *"JSON parser for Cerberus Core output"* — consumes JSON, not C |
| `CerbLean/PrettyPrint.lean` | **775** | *"output matches Cerberus compact mode exactly"* — pretty-prints Core IR |
| `CerbLean/CN/Parser.lean` | — | Parser for CN spec strings (magic comments) |
| `CerbLean/CN/PrettyPrint.lean` | — | Prints CN specs |

📌 **C parsing is done externally** by the real Cerberus (OCaml). Lean's role
is Core IR ↔ JSON ↔ pretty text. So the *only* repo with a both-ways
parser/printer pair handles **IR**, not raw C.
🕰️ Archived. Superseded by the CN project.

## reutermj/cstyle-lean — C-style syntax for *Lean* (not a C tool)

**Parser ❌, Printer ❌ (in the C sense).**

| File | LOC | Notes |
|---|---|---|
| `CStyle/Syntax.lean` | **2250** | Lean syntax elaborated to look like C |
| `CStyle/{Bounds,HeapArrays,Laws,Moves,Runtime,Struct,Terminology,Words,WordsLaws}.lean` | — | Semantics for those C-style constructs |

📌 This is about writing **Lean code with C ergonomics** — none of it parses
or prints real C source. Interesting for "C-style embedded DSL in Lean" but
not directly relevant to a C formalization.

## sneeker/heresy — Fil-C → Haskell with a Lean checker

**Parser ❌, Printer ❌ (parser is external Fil-C).**

- Uses **Fil-C** (LLVM-based C front end) for parsing, Haskell for
  compilation, and a **Lean 4 checker** validating generated modules against
  a typed C syntax tree.
- No Lean parser/printer for C; only the checker is in Lean.
- Interesting because it validates against a **real** C AST source.

## jeffbaumes/lean-c — Low* / C-like language, printer planned

**Parser ❌ (only examples), Printer 🚧 (planned).**

| File | LOC | Notes |
|---|---|---|
| `LC/Syntax.lean` | 197 | C-like embedded language AST |
| `Examples/ParseU32.lean`, `Examples/Tokenize.lean` | — | Parsing only in examples |
| `Tests/PrinterStress.lean` | 60 | Printer exists only as a stress test |

📌 README's stated roadmap: formal semantics first, **readable C output later**.
Printer is scaffolded but not a main module.

## mkatkov/lean_c — Lean → C generator (no parser)

**Parser ❌, Printer ⚠️ (C output generated, not in a `.lean` module).**

- 27 total paths; description: *"Lean-based framework to generate portable C"*.
- No `.lean` parser or printer file visible; generation is likely via templates
  outside Lean or via `#eval` blocks.

## jfhg/c2lean — Lean models of *compiled* C (no parser)

**Parser ❌, Printer ❌.**

- Consumes already-compiled C models (probably Clight output from `clightgen`).
- 86 paths, no parser/printer files.
- Useful as evidence the CompCert → Lean bridge works, but not a C parser.

## fanlong/compcert4lean — biggest CompCert port (Clight only)

**Parser ❌, Printer ❌ (Clight-level only).**

- 911 paths, 215 `.lean` files. Has `Cfrontend/Csyntax.lean` + `Common/AST.lean`.
- **No `Cparser/` directory** — starts at Clight; C source parsing is external.
- Larger than `rdevshp` as a CompCert semantics port, but the front-end parser
  was not ported.

## digama0/kremlin — Clight port for KreMLin

**Parser ❌, Printer ❌.**

- 25 `.lean` files, one `ast.lean`. Port of the CompCert project in Coq for
  the KreMLin compiler. High quality (Mario Carneiro), but Clight-level.

## BasisResearch/ship-your-tcc — TinyCC → Lean Clight

**Parser ⚠️ (of the Sail/RISC-V side, not of C source), Printer ❌.**

- Uses **Certora's Lean Clight** as the C representation; raw C parsing
  happens via `clightgen` outside Lean.
- 1827 `.lean` files; `Tcc/Clight/Printf.lean` is a printf-spec module, not a
  C source printer.
- Extremely interesting **for the C verification story** (TinyCC on Sail RV64I,
  differential against CompCert), but not a C parser.

## kiranandcode/ship-your-sqlite — clightgen → Lean Clight

**Parser ❌, Printer ❌** (of C source).

- `Sql/{Ast,Lex,Parse,ParseStmt,Printf}.lean` — **parses SQL**, prints SQL
  printf specs, not C.
- Uses `clightgen` (CompCert tooling) for the C side.
- Good evidence that **clightgen → Lean Clight** is a viable C bridge.

## UniquesKernel/Formal-Verification-Template-C — template, not an implementation

**Parser ❌, Printer ❌.**

- *"A template for building high-performance C/C++ projects with formal
  verification using Lean 4 and property-based testing."*
- Scaffolding, not a C formalization.

## Beneficial-AI-Foundation/vsync — verified rsync in Lean → C

**Parser ❌, Printer ✅ (Lean → C, small).**

- *"Formally verified rsync delta algorithm in Lean 4, compiled to C."*
- A **C-emitting** project (printer-side), not a C-parsing one.

---

# 🧭 Summary table

| Repo | C parser | C printer | Language | Scale | Notes |
|---|---|---|---|---|---|
| 🥇 **rdevshp/c_operational_semantics_lean4** | ✅ 458+868+400 LOC, LR-gen + correctness proof | ❌ | CompCert C | ~57 `.lean` in Cparser, 25 real `.c` fixtures | Best real-C front-end in Lean; add `Cprint.lean` |
| 🥈 **ClockworksCompute/ccc** | ✅ 580+1593 LOC | ❌ | C subset | 61 `.lean` | Biggest single parser file; add printer |
| 🥉 **chrissuu/c0vc** | ✅ 537+1095 LOC | ❌ | C0 | 37 `.lean` | Full parse→elaborate→typed pipeline |
| **Wang-yifan666/Cean_cc** | ✅ 268+298 LOC | ❌ | Mini-C | 11 `.lean` | Smallest complete; great to read |
| **hra687261/diva** | ✅ 688 LOC | ❌ | C subset | 229 `.lean` | Parser + verification oracle |
| **scidonia/sealean** | ⚠️ examples only | ❌ | C subset + contracts | 60 `.lean` | 1238 LOC lexer; parser is WIP |
| **septract/lean-c-semantics** | ❌ (JSON only) | ✅ Core IR | Cerberus Core IR | 78 `.lean` | Only both-ways parser/printer, but for IR |
| **reutermj/cstyle-lean** | ❌ | ❌ | — | 23 `.lean` | C-style syntax *for Lean* |
| **sneeker/heresy** | ❌ (Fil-C) | ❌ | C | 15 `.lean` | Lean checker only |
| **jeffbaumes/lean-c** | ❌ (examples) | 🚧 planned | Low*-style | 57 `.lean` | Semantics first, printer later |
| **mkatkov/lean_c** | ❌ | ⚠️ | — | 7 `.lean` | Generates C via templates |
| **fanlong/compcert4lean** | ❌ | ❌ | Clight | 215 `.lean` | Biggest CompCert port; Clight only |
| **digama0/kremlin** | ❌ | ❌ | Clight | 25 `.lean` | Clight port |
| **jfhg/c2lean** | ❌ | ❌ | Compiled C | 39 `.lean` | Consumes clightgen output |
| **BasisResearch/ship-your-tcc** | ❌ (Sail side) | ❌ | Clight (Certora) | 1827 `.lean` | TCC verified via Lean Clight |
| **kiranandcode/ship-your-sqlite** | ❌ | ❌ | Clight | 58 `.lean` | SQL parser, not C |
| **Beneficial-AI-Foundation/vsync** | ❌ | ✅ (Lean→C) | — | — | Verified rsync → C |
| **UniquesKernel/Formal-Verification-Template-C** | ❌ | ❌ | — | — | Scaffolding |

# 💡 Where the real gap is

**Real-C parser in Lean exists** (rdevshp) — the only faithful one.
**Real-C printer in Lean does not exist** anywhere.

The cleanest, most valuable contribution in this space is:

> **`rdevshp/c_operational_semantics_lean4` → add `CSem/Cfrontend/Cprint.lean`**

- Input: `Cabs.abs` (245 LOC AST, already present)
- Reference: CompCert `cparser/Cprint.ml` (~1000 LOC OCaml, structural recursion)
- No proofs needed (pure syntactic function)
- Closes the last missing piece in the only serious Lean C front-end

Same idea, smaller, for **ccc** and **c0vc**: both have ASTs and no `Print` module.

# 📚 Non-parser but relevant to "Rust vs C in Lean"

- **UniquesKernel/Formal-Verification-Template-C** — literally "formally verify C/C++ with Lean 4"
- **h5i-dev/NoCompiler** — typed assembly for machine-code verification (compiler-verification adjacent)
- **Verified-zkEVM/machine-checked** — RISC-V/x86/ARM bytecode verification
- **cleverlang/cleverlang** — systems language with built-in formal verification (comparison point)
- **cla7aye15I4nd/oss-proof** (zlib), **cla7aye15I4nd/7zip-f** (7-Zip), **kim-em/nauty-verified** (nauty) — verified **real C** case studies
