Based on the actual tool definitions in both repos, here is what **`oOo0oOo/lean-lsp-mcp`** has that **`lean-beam-mcp`** does not—and an honest analysis of whether a PR to `leanprover/lean-beam` makes sense for each.

---

### 1. Features in `lean-lsp-mcp` missing from `lean-beam-mcp`

#### A. External & Local Theorem Search (`search.py`)
* `lean_leansearch` — natural-language semantic search via `leansearch.net`
* `lean_loogle` — type/pattern search via Loogle
* `lean_leanfinder` — context-aware semantic search via Lean Finder
* `lean_hammer_premise` — premise retrieval for Lean Hammer / `aesop` / `grind`
* `lean_local_search` — fast local regex/index search across project & dependency `.lean` files

*(Note: `lean-beam-mcp` only has `lean_workspace_symbols` via LSP, plus a separate `lean-beam-search` CLI helper.)*

#### B. Proof & Environment Analysis (`analysis.py`)
* `lean_verify` (`verify_theorem`) — checks `#print axioms` and scans for `sorryAx` / non-standard axioms.
* `lean_minimal_hypotheses` — automatically tests subsets of hypotheses to find unused ones.
* `lean_multi_attempt` — tests a list of tactic snippets in one tool call.
* `lean_run_code` — runs a standalone Lean snippet outside any project file.

#### C. Extra LSP / Editor Surfaces (`navigation.py`, `goals.py`, `widgets.py`, `build.py`)
* `lean_completions` — dot-notation / identifier autocomplete (`textDocument/completion`).
* `lean_term_goal` — term-mode expected type (`$/lean/plainTermGoal`), distinct from tactic `lean_goals`.
* `lean_build` — triggers a full `lake build` and restarts the LSP.
* `lean_get_widgets` / `lean_get_widget_source` — fetches Lean InfoView widget data/JS.

*(Conversely, `lean-beam-mcp` has major features `lean-lsp-mcp` lacks: MCTS branching handles `lean_run_at_handle`/`lean_run_with`/`lean_run_with_linear`, in-memory `.olean` checkpoints `lean_save`/`lean_close_save`, unified `lean_todo`, `lean_signature_help`, and `profile: true` on speculative probes.)*

---

### 2. Does a PR to `leanprover/lean-beam` make sense?

`lean-beam` is very opinionated (see `docs/MCP.md`: *"It is not a raw Lean LSP proxy and does not auto-expose editor-oriented LSP methods"*). Everything in `lean-beam-mcp` is written in Lean 4, heavily tested for determinism/cancellation/conformance, and avoids external network or opaque build side effects.

Here is how each feature stacks up for a PR:

| Feature | PR Worth It? | Why |
| :--- | :--- | :--- |
| **`lean_completions`** (dot-notation / symbol completion) | **Maybe (Medium)** | Standard LSP request, purely local, and genuinely useful for agents figuring out what `.foo` methods exist on a type without guessing. Worth opening an issue first since they curate LSP methods strictly. |
| **`lean_verify`** (axiom / `sorryAx` audit) | **Maybe (Medium)** | `docs/MCP.md` explicitly warns that `lean_save` / empty goals do *not* confirm a theorem and points to `trust-and-validation.md`. A clean, read-only axiom checker fits their trust story—though they might say *"just run `#print axioms` in `lean_run_at`"*. |
| **`lean_term_goal`** | **Low–Medium** | Nice for term-mode proofs (`exact ...`), small surface area, but `lean_goals` + `lean_hover` cover most cases. |
| **`lean_local_search`** (fast local text/decl search) | **Low–Medium** | `lean-beam` already has `lean_workspace_symbols` and `scripts/lean-beam-search`; if `lean-beam-search` isn't exposed as an MCP tool yet, exposing local search could be useful if it stays fast and dependency-free. |
| **`leansearch` / `loogle` / `leanfinder` / `hammer_premise`** | **No (Likely Rejected)** | `lean-beam-mcp` is a compiled Lean binary with strict offline/conformance guarantees. Calling third-party HTTP APIs (rate limits, API drift, network errors) doesn't fit `lean-beam-mcp`'s architecture. |
| **`lean_multi_attempt`** | **No (Not Needed)** | `lean-beam-mcp` solves this *better* by design: it supports parallel tool calls (`--max-unfinished-requests 32`), so the agent just fires multiple `lean_run_at` calls concurrently against the same in-memory snapshot. |
| **`lean_minimal_hypotheses`** | **No (Belongs in Skill/Client)** | It's an iterative heuristic loop that an agent can already run using `lean_run_at`, rather than a core server primitive. |
| **`lean_build`** | **No (Against Design)** | `lean-beam` deliberately uses `lean_save` checkpoints and explicitly keeps `lake build` outside MCP. |
| **`lean_get_widgets`** | **No** | Built for VS Code's visual InfoView, low value for text-only agents. |

---

### Practical Takeaway

If you want the best of both worlds right now without waiting on PRs:
* **Run `lean-beam-mcp` as your primary Lean server** (for fast speculative `lean_run_at` / MCTS handles, `lean_todo`, `lean_save` checkpoints, and profiling).
* **Optionally pair it with `lean-lsp-mcp` (or a tiny search-only MCP)** strictly for `loogle` / `leansearch` / `leanfinder` if your workflow relies heavily on searching Mathlib by type or natural language.

If you *do* want to contribute a PR to `lean-beam`, **`lean_completions`** (for dot-notation discovery) or **`lean_verify`** (for automated `#print axioms` trust checks) are the two most aligned with `lean-beam`'s design—just open a quick GitHub issue first to confirm they want it in the curated toolset.
