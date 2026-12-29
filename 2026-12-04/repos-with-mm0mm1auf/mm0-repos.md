# MM0 (Metamath Zero) Repositories on GitHub

Refined list of repositories containing `.mm0` files, found via GitHub code search API
(`search/code?q=<term>+extension:mm0`, multiple search terms × pagination).

- **Search terms used:** `mm0`, `verifier`, `proof`, `theorem`, `axiom`, `sort` (each with `extension:mm0`)
- **Cache:** all raw API responses in `./cache/` (27 files), repo metadata in `./cache/repos_*.json`
- **Result:** 21 unique repositories, all non-forks, none archived
- **Note:** GitHub code search returns relevance-ordered results capped at ~1000 per query;
deep pagination yielded no new repos beyond page 2. Counts like `total_count=3152` include
matches in vendored/copied files and are not a reliable repo count.

## Core / Official

| Repo | ★ | Lang | Description |
|---|---|---|---|
| [digama0/mm0](https://github.com/digama0/mm0) | 448 | Lean | **Metamath Zero specification language** — the main project: spec, verifiers (`mm0-c`, `mm0-rs`, `mm0-hs`), examples. |

## Verifiers & Compilers

| Repo | ★ | Lang | Description |
|---|---|---|---|
| [gleachkr/Aufbau](https://github.com/gleachkr/Aufbau) | 8 | Zig | A Metamath Zero verifier and compiler. |
| [gleachkr/Lean0](https://github.com/gleachkr/Lean0) | 6 | Rust | Verifying Lean proofs using Metamath Zero. |
| [ammkrn/second_opinion](https://github.com/ammkrn/second_opinion) | 6 | Rust | (no description) — MM0-related Rust project. |
| [the-omega-institute/omega64mm0](https://github.com/the-omega-institute/omega64mm0) | 0 | Rust | Independent MM0 verifier and native 64-bit Octarcon kernel. |
| [the-omega-institute/omegamm0](https://github.com/the-omega-institute/omegamm0) | 0 | Rust | (no description) — Omega Institute MM0 tooling. |
| [jimwhite/antt-mm0](https://github.com/jimwhite/antt-mm0) | 0 | Rust | MetaMath0 checker for Rattle's AnTT. |

## Tooling / IDE / Syntax

| Repo | ★ | Lang | Description |
|---|---|---|---|
| [gleachkr/aufbau-syntax](https://github.com/gleachkr/aufbau-syntax) | 1 | TypeScript | Syntax elaboration for MM0. |
| [gleachkr/Vienna](https://github.com/gleachkr/Vienna) | 0 | TypeScript | A browser-based IDE for Metamath Zero, powered by Aufbau. |
| [gleachkr/Eggbau](https://github.com/gleachkr/Eggbau) | 4 | Rust | An Egglog proof search engine for Aufbau. |
| [gleachkr/Carnap-Server-Next](https://github.com/gleachkr/Carnap-Server-Next) | 1 | TypeScript | (no description) — server component in the Aufbau/MM0 ecosystem. |
| [gleachkr/RiscBau](https://github.com/gleachkr/RiscBau) | 0 | Python | Formal verification of RISC-V programs using Aufbau and Metamath Zero. |

## Adjacent Metamath Ecosystem (not MM0-specific)

Surfaced by `gh search repos metamath`, included for context:

- [metamath/metamath-exe](https://github.com/metamath/metamath-exe) (114★, C) — the Metamath program
- [metamath/set.mm](https://github.com/metamath/set.mm) (343★) — set theory database
- [metamath/metamath-knife](https://github.com/metamath/metamath-knife) (47★, Rust) — fast verifier
- [digama0/mm-lean4](https://github.com/digama0/mm-lean4) (24★, Lean) — Lean 4 Metamath verifier
- [digama0/mmj2](https://github.com/digama0/mmj2) (81★, Java) — GUI proof assistant
- [google/metamath.js](https://github.com/google/metamath.js) (14★, JS) — parser/verifier/renderer
- [tirix/rumm](https://github.com/tirix/rumm) (7★, Rust) — tactics-based Metamath proof language
- [sorear/smetamath-rs](https://github.com/sorear/smetamath-rs) (26★, Rust) — Metamath system engine
- [giomasce/mmpp](https://github.com/giomasce/mmpp) (15★, C++) — Metamath in C++

## Method / Debugging Notes

- `gh search code --filename *.mm0` → empty (code search CLI limitations).
- `gh api search/code -f q='...'` → **404**: `-f` sends a POST body; the code-search endpoint
needs GET with a query string. Use `gh api 'search/code?q=...'` instead.
- `path:**/*.mm0` wildcard syntax works only in the GitHub web UI, **not** the REST API.
- API code search requires **at least one search term** plus a qualifier (`extension:mm0` alone is invalid).
- Rate limit: **10 requests/min** for authenticated code search; we hit 403 and had to throttle
(sleep 7s between calls).
- Pagination beyond page 2 returned no new repositories (relevance-ordered results).

## Files

- `mm0-repos-list.txt` — plain list of the 21 repos
- `mm0-repos-meta.tsv` — full metadata (fork, archived, stars, dates, language, description, url)
- `cache/` — raw `gh api` JSON responses (code search + repo metadata)
- `ghcache.sh` — caching wrapper for `gh api` calls
