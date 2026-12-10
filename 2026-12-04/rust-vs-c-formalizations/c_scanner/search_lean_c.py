#!/usr/bin/env python3
"""
Search GitHub for Lean repositories matching keywords related to C/C++/CompCert.

Uses `gh search repos` (GitHub CLI). Results are cached as CSV files in
`./results/` (one file per query). Delete a CSV to refresh.

Usage:
    python search_lean_c.py            # use cache if present, else fetch
    python search_lean_c.py --refresh  # force re-fetch
    python search_lean_c.py --refresh c99 c11   # refresh only named queries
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

# (cache_name, gh query)
# The bare `c` query returns 1000 results (gh's cap) and is dominated by
# irrelevant full-text matches, so we keep it for reference but rely on
# the narrower variants below for signal.
SEARCHES = [
    # Broad (kept for reference, already fetched):
    ("c",         "c language:lean"),
    ("cpp",       "cpp language:lean"),
    ("compcert",  "compcert language:lean"),
    ("cplusplus", "c++ language:lean"),
    # Narrower C-focused queries:
    ("c_language_quoted",   '"c language" language:lean'),
    ("c_semantics",         '"c semantics" language:lean'),
    ("c_parser",            '"c parser" language:lean'),
    ("c_compiler",          '"c compiler" language:lean'),
    ("c_interpreter",       '"c interpreter" language:lean'),
    ("c99",                 "c99 language:lean"),
    ("c11",                 "c11 language:lean"),
    ("c17",                 "c17 language:lean"),
    ("c23",                 "c23 language:lean"),
    ("topic_c",             "topic:c language:lean"),
    ("topic_c_language",    "topic:c-language language:lean"),
    ("topic_cpp",           "topic:cpp language:lean"),
    ("topic_compcert",      "topic:compcert language:lean"),
    ("topic_formal_verification_c",
        '"formal verification" c language:lean'),
    ("chlipala_style",      "chlipala language:lean"),
    ("clang",               "clang language:lean"),
    ("llvm",                "llvm language:lean"),
]

LIMIT = 1000  # gh search repos max

# Fields supported by this gh version (see `gh search repos --json` help)
JSON_FIELDS = [
    "fullName", "url", "description", "stargazersCount", "forksCount",
    "language", "homepage", "updatedAt", "pushedAt", "createdAt",
    "isFork", "isArchived", "isDisabled", "isPrivate",
    "openIssuesCount", "watchersCount", "size", "defaultBranch", "license",
]

CSV_FIELDS = [
    "fullName", "url", "description", "stars", "forks",
    "language", "homepage", "updatedAt", "pushedAt", "createdAt",
    "isFork", "isArchived", "isDisabled", "isPrivate",
    "openIssues", "watchers", "sizeKB", "defaultBranch", "license",
]


def run_gh_search(query: str) -> list[dict]:
    cmd = [
        "gh", "search", "repos",
        query,
        "--limit", str(LIMIT),
        "--json", ",".join(JSON_FIELDS),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(
            f"gh search failed for {query!r}: {res.stderr.strip()}"
        )
    try:
        return json.loads(res.stdout or "[]")
    except json.JSONDecodeError as e:
        raise RuntimeError(f"bad JSON from gh for {query!r}: {e}")


def _license(it: dict) -> str:
    lic = it.get("license") or {}
    if isinstance(lic, dict):
        return lic.get("spdxId") or lic.get("name") or ""
    return str(lic)


def write_csv(path: Path, data: list[dict]) -> None:
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(CSV_FIELDS)
        for it in data:
            w.writerow([
                it.get("fullName", ""),
                it.get("url", ""),
                (it.get("description") or "").replace("\n", " "),
                it.get("stargazersCount", 0),
                it.get("forksCount", 0),
                it.get("language") or "",
                it.get("homepage") or "",
                it.get("updatedAt", ""),
                it.get("pushedAt", ""),
                it.get("createdAt", ""),
                it.get("isFork", False),
                it.get("isArchived", False),
                it.get("isDisabled", False),
                it.get("isPrivate", False),
                it.get("openIssuesCount", 0),
                it.get("watchersCount", 0),
                it.get("size", 0),
                it.get("defaultBranch", ""),
                _license(it),
            ])


def read_csv_count(path: Path) -> int:
    with path.open(newline="", encoding="utf-8") as f:
        return max(0, sum(1 for _ in csv.reader(f)) - 1)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--refresh", action="store_true", help="ignore cache, re-fetch")
    ap.add_argument("only", nargs="*", help="only run these query names")
    args = ap.parse_args()

    only = set(args.only) if args.only else None

    summary = []
    for name, query in SEARCHES:
        if only is not None and name not in only:
            continue
        cache = RESULTS / f"results_{name}.csv"
        if cache.exists() and not args.refresh:
            print(f"[cache] {name}: {cache.name}", file=sys.stderr)
            n = read_csv_count(cache)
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
        print(f"{name:35s} {n:4d} repos")
    return 0


if __name__ == "__main__":
    sys.exit(main())
