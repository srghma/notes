Good — this refines the picture. The full scan pulled in some noise (`FedeDP/Clight` is a webcam daemon, `AHMADALIPARR/hermetic-array` is a compiler for a different language, etc.). Let me answer cleanly.

## How many CompCert ports to Lean?

**Exactly 3 real Lean ports.** Everything else in that scan is either the original CompCert (in Coq), a *user* of CompCert tooling, or noise.

### The 3 ports

| # | Repo | ⭐ | Files | Status | Covers |
|---|---|---|---|---|---|
| 1 | **rdevshp/c_operational_semantics_lean4** | 6 | **57** `.lean` | Active, faithful | **Front-end**: lexer + LR parser (with correctness proof) + Cabs + Csyntax + partial C semantics |
| 2 | **fanlong/compcert4lean** | 18 | **215** `.lean` | Active, biggest | **Back-end**: Csyntax → Cstrategy → SimplExpr → Csharpminor → Cminor → RTL → … (**no Cparser**) |
| 3 | **digama0/kremlin** | 3 | **25** `.lean` | Small, focused | **Clight AST only** (single `ast.lean`), targeting KreMLin |

**Total ported code: ~297 `.lean` files across the 3.**
**Zero overlap** — rdevshp = front end, fanlong = back end, digama0 = Clight AST.
**Missing across all 3: `Cprint`** (the C pretty-printer).

### Users of Lean Clight (not ports)

- **BasisResearch/ship-your-tcc** — verifies TinyCC using **Certora's** Lean Clight
- **kiranandcode/ship-your-sqlite** — verifies SQL against SQLite's C via **`clightgen → Lean Clight`**

These *consume* a Lean Clight representation but don't contribute a new port.

### Reverse direction (not a port)

- **gersh/leancompcert** — *Lean → CompCert*, going the wrong way

### Adjacent (mentions CompCert but isn't a Lean port of it)

- **BasisResearch/ship-your-interpreter** — CompCert-*style* proof technique, not a port
- **SurmountSystems/systems-lean** — *emits* to CompCert C (uses it as a backend)

### Noise (matched the pattern, not relevant)

- `AbsInt/CompCert` — **the original CompCert** (in Coq, not Lean)
- `FedeDP/Clight` — webcam daemon named "Clight"
- `manugarg/pacparser` — PAC file parser
- `CertiGraph/CertiGraph`, `appliedfm/docker-coq-vst`, `georgiabasa/project_security` — Coq/VST tooling
- `symbiogenesis/HoldFast` — elaborates to Rocq/CompCert Clight (Coq target, not Lean)
- `AHMADALIPARR/hermetic-array` — compiles *with* CompCert, not a port

## One-liner

> **3 real CompCert→Lean ports** (rdevshp front-end · fanlong back-end · digama0 Clight-AST), **+2 consumers** of Lean Clight, **+1 reverse-direction project**. No `Cprint` exists in any of them — that's the remaining gap.
