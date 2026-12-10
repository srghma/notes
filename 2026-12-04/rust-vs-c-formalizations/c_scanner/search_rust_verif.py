#!/usr/bin/env python3
"""
Search GitHub for Rust verification tools (Lean / SMT / Coq / BMC backends).

Uses `gh search repos`. Results are cached as CSV in ./results/.
Existing rust_verif_*.csv files are kept; missing queries are added.

Added after discovering google/anneal and JaviMuller/MiniRust-to-Lean were
missed by the first pass — the old queries never mentioned "lean" together
with "rust" in the same query, and specific project names were missing.

Usage:
    python search_rust_verif.py            # use cache if present, else fetch
    python search_rust_verif.py --refresh  # force re-fetch
"""
import argparse
import csv
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
RESULTS = HERE / "results"
RESULTS.mkdir(exist_ok=True)

# (cache_name, gh query) — ordered roughly by signal strength
SEARCHES = [
    # --- Missing-from-round-1, specific project names ---
    ("named_anneal",       "anneal language:lean"),
    ("named_minirust",     "minirust language:lean"),
    ("named_minirust_alt", "minirust rust lean"),
    # --- Lean ↔ Rust in the same query (the fatal gap in round 1) ---
    ("lean_rust_explicit", "rust lean language:lean"),
    ("lean_rust_verif",    "rust verification lean language:lean"),
    ("lean_rust_formal",   "rust formal verification language:lean"),
    ("lean_rust_semantics","rust semantics language:lean"),
    ("lean_rust_mir",      "rust mir language:lean"),
    ("lean4_rust",         "lean4 rust"),
    ("lean4_rust_unsafe",  "lean4 rust unsafe"),
    ("rust_to_lean",       "rust to lean"),
    ("rust_proofs_lean",   "rust proofs lean language:lean"),
    ("rust_formal_lean",   "rust formal language:lean"),
    ("llbc_lean",          "llbc language:lean"),
    ("aeneas_lean",        "aeneas lean rust"),
    # --- SMT / other backends ---
    ("smt_rust",           "rust verification smt language:rust"),
    ("verus",              "verus language:rust"),
    ("creusot",            "creusot language:rust"),
    ("prusti",             "prusti language:rust"),
    ("kani",               "kani rust verifier"),
    ("miri",               "miri rust interpreter"),
    # --- Unsafe / low-level ---
    ("unsafe_rust_verif",  "unsafe rust verification language:rust"),
    ("refinedrust",        "refinedrust"),
    ("iris_rust",          "rust iris separation logic"),
    # --- General ---
    ("general_rust_verif", "rust formal verification language:rust"),
    ("rust_proof_assistant","rust proof assistant language:rust"),
]

LIMIT = 200  # gh caps at 1000; 200 is plenty for these niche queries
JSON_FIELDS = [
    "fullName", "url", "description", "stargazersCount", "forksCount",
    "language", "updatedAt", "pushedAt", "createdAt", "isArchived",
]
CSV_FIELDS = [
    "fullName", "url", "description", "stars", "forks",
    "language", "updatedAt", "pushedAt", "createdAt", "isArchived",
]


def run_gh_search(query: str) -> list[dict]:
    cmd = ["gh", "search", "repos", query,
           "--limit", str(LIMIT),
           "--json", ",".join(JSON_FIELDS)]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"gh search failed for {query!r}: {res.stderr.strip()}")
    return json.loads(res.stdout or "[]")


def write_csv(path: Path, data: list[dict]) -> None:
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(CSV_FIELDS)
        for it in data:
            w.writerow([
                it.get("fullName", ""), it.get("url", ""),
                (it.get("description") or "").replace("\n", " "),
                it.get("stargazersCount", 0), it.get("forksCount", 0),
                it.get("language") or "", it.get("updatedAt", ""),
                it.get("pushedAt", ""), it.get("createdAt", ""),
                it.get("isArchived", False),
            ])


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("only", nargs="*", help="only run these names")
    args = ap.parse_args()
    only = set(args.only) if args.only else None

    summary = []
    for name, query in SEARCHES:
        if only and name not in only:
            continue
        cache = RESULTS / f"rust_verif_{name}.csv"
        if cache.exists() and not args.refresh:
            print(f"[cache] {name}", file=sys.stderr)
            with cache.open(newline="", encoding="utf-8") as f:
                n = max(0, sum(1 for _ in csv.reader(f)) - 1)
        else:
            print(f"[fetch] {name}: {query!r}", file=sys.stderr)
            try:
                data = run_gh_search(query)
            except RuntimeError as e:
                print(f"  ERROR: {e}", file=sys.stderr)
                continue
            write_csv(cache, data)
            n = len(data)
            print(f"  saved {n} repos -> {cache.name}", file=sys.stderr)
        summary.append((name, n))

    print("\n=== summary ===")
    for name, n in summary:
        print(f"{name:25s} {n:4d}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
