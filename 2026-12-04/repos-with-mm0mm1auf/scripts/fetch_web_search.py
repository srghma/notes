#!/usr/bin/env python3
"""Fetch GitHub code search results for .mm0, .mm1, and .auf files.

Usage:
  # Exact web UI results (requires browser Cookie header from github.com):
  GITHUB_COOKIE='user_session=...; ...' python3 fetch_web_search.py --mode web --exts mm0 mm1 auf --max-pages 100

  # Or pass a file containing the Cookie header:
  python3 fetch_web_search.py --mode web --cookie-file ~/.config/gh-cookie.txt --exts mm0 mm1 auf

  # Fallback via `gh api search/code` (no cookie needed, limited to keyword queries & 10 req/min):
  python3 fetch_web_search.py --mode api --exts mm0 mm1 auf --pages 5
"""

from __future__ import annotations

import argparse
import html as html_lib
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
OUT_DIR = BASE_DIR / "web-search-results"
CACHE_DIR = BASE_DIR / "cache"

API_TERMS: dict[str, list[str]] = {
    "mm0": [
        "axiom", "theorem", "sort", "term", "def", "import",
        "delimiter", "prefix", "infixl", "infixr", "provable", "strict",
        "mm0", "proof", "verifier", "nat", "wff", "set",
    ],
    "mm1": [
        "axiom", "theorem", "def", "term", "sort", "import",
        "pub", "local", "mmc", "do", "focus", "have", "proc",
        "mm1", "proof", "peano", "x86",
    ],
    "auf": [
        "axiom", "theorem", "def", "term", "sort", "import",
        "auf", "aufbau", "lib", "spec", "proof", "nat", "wff",
    ],
}

EMBEDDED_DATA_RE = re.compile(
    r'<script[^>]*data-target="react-app\.embeddedData"[^>]*>(.*?)</script>',
    re.DOTALL,
)


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--mode", choices=["web", "api"], default="web")
    p.add_argument("--exts", nargs="+", default=["mm0", "mm1", "auf"])
    p.add_argument("--max-pages", type=int, default=100)
    p.add_argument("--start-page", type=int, default=1)
    p.add_argument("--sleep", type=float, default=2.5, help="Delay between web requests (seconds)")
    p.add_argument("--cookie-file", type=Path, default=None)
    p.add_argument("--api-pages", type=int, default=5, help="Pages per keyword in --mode api")
    p.add_argument("--api-sleep", type=float, default=7.0, help="Delay between gh api calls (seconds)")
    return p.parse_args()


def load_cookie(cookie_file: Path | None) -> str:
    env_cookie = os.environ.get("GITHUB_COOKIE", "").strip()
    if env_cookie:
        return env_cookie
    if cookie_file and cookie_file.is_file():
        return cookie_file.read_text(encoding="utf-8").strip()
    raise SystemExit(
        "Missing GitHub browser cookie.\n"
        "Set GITHUB_COOKIE env var or pass --cookie-file <path>.\n"
        "Get it from Browser DevTools -> Network -> github.com/search -> Request Headers -> Cookie."
    )


def extract_web_payload(raw_text: str, content_type: str) -> dict:
    if "application/json" in content_type or raw_text.lstrip().startswith("{"):
        return json.loads(raw_text)
    m = EMBEDDED_DATA_RE.search(raw_text)
    if not m:
        raise ValueError("Response was neither JSON nor HTML with react-app.embeddedData")
    return json.loads(html_lib.unescape(m.group(1)))


def extract_results_list(data: dict) -> tuple[list[dict], int | None, int | None]:
    """Handle both direct JSON and react-app.embeddedData shapes."""
    payload = data.get("payload", data)
    results = payload.get("results", [])
    result_count = payload.get("result_count")
    page_count = payload.get("page_count")
    return results, result_count, page_count


def fetch_web_page(query: str, page: int, cookie: str) -> tuple[dict, str]:
    qs = urllib.parse.urlencode({"q": query, "type": "code", "p": page})
    url = f"https://github.com/search?{qs}"
    req = urllib.request.Request(
        url,
        headers={
            "Accept": "application/json",
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
            "Cookie": cookie,
            "X-Requested-With": "XMLHttpRequest",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        ctype = resp.headers.get("Content-Type", "")
        raw = resp.read().decode("utf-8", errors="replace")
    return extract_web_payload(raw, ctype), raw


def run_web_mode(args: argparse.Namespace) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    cookie = load_cookie(args.cookie_file)

    repo_files: dict[str, set[str]] = defaultdict(set)
    repo_exts: dict[str, set[str]] = defaultdict(set)

    for ext in args.exts:
        query = f"path:**/*.{ext}"
        print(f"\n=== Web search: {query} ===", flush=True)

        for page in range(args.start_page, args.max_pages + 1):
            out_file = OUT_DIR / f"{ext}_p{page:03d}.json"
            if out_file.is_file() and out_file.stat().st_size > 0:
                data = json.loads(out_file.read_text(encoding="utf-8"))
                results, total, page_count = extract_results_list(data)
                print(f"  [cache] p{page}: {len(results)} results (total={total}, pages={page_count})", flush=True)
            else:
                if page > args.start_page:
                    time.sleep(args.sleep)
                try:
                    data, _raw = fetch_web_page(query, page, cookie)
                except urllib.error.HTTPError as e:
                    print(f"  [HTTP {e.code}] p{page}: {e.reason}", file=sys.stderr, flush=True)
                    if e.code in (401, 403, 429):
                        print("  Stopping this extension (auth/rate-limit). Re-run later to resume.", file=sys.stderr)
                        break
                    continue
                except Exception as e:
                    print(f"  [ERR] p{page}: {e}", file=sys.stderr, flush=True)
                    break

                out_file.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
                results, total, page_count = extract_results_list(data)
                print(f"  [fetch] p{page}: {len(results)} results (total={total}, pages={page_count})", flush=True)

            if not results:
                break

            for item in results:
                repo = (
                    item.get("repo_nwo")
                    or (item.get("repository", {}) or {}).get("full_name")
                    or ""
                )
                path = item.get("path", "")
                if repo:
                    repo_exts[repo].add(ext)
                    if path:
                        repo_files[repo].add(path)

            if page_count is not None and page >= page_count:
                break

    write_summary(repo_files, repo_exts)


def gh_api_cached(endpoint: str, sleep_sec: float) -> dict:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    key = re.sub(r"[^A-Za-z0-9._-]+", "_", endpoint)
    cache_file = CACHE_DIR / f"{key}.json"
    if cache_file.is_file() and cache_file.stat().st_size > 0:
        return json.loads(cache_file.read_text(encoding="utf-8"))

    time.sleep(sleep_sec)
    proc = subprocess.run(
        ["gh", "api", endpoint],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"gh api failed ({proc.returncode}): {proc.stderr.strip()}")
    cache_file.write_text(proc.stdout, encoding="utf-8")
    return json.loads(proc.stdout)


def run_api_mode(args: argparse.Namespace) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    repo_files: dict[str, set[str]] = defaultdict(set)
    repo_exts: dict[str, set[str]] = defaultdict(set)

    for ext in args.exts:
        terms = API_TERMS.get(ext, ["theorem", "axiom", "def", "term", "sort"])
        print(f"\n=== gh api search: extension:{ext} ({len(terms)} terms) ===", flush=True)
        for term in terms:
            for page in range(1, args.api_pages + 1):
                endpoint = f"search/code?q={term}+extension:{ext}&per_page=100&page={page}"
                try:
                    data = gh_api_cached(endpoint, args.api_sleep)
                except RuntimeError as e:
                    print(f"  [ERR] {term} p{page}: {e}", file=sys.stderr, flush=True)
                    break

                items = data.get("items", [])
                total = data.get("total_count", 0)
                print(f"  {term:10s} p{page}: {len(items):3d} items (total={total})", flush=True)
                if not items:
                    break
                for it in items:
                    repo = (it.get("repository") or {}).get("full_name", "")
                    path = it.get("path", "")
                    if repo:
                        repo_exts[repo].add(ext)
                        if path:
                            repo_files[repo].add(path)
                if len(items) < 100:
                    break

    write_summary(repo_files, repo_exts)


def write_summary(repo_files: dict[str, set[str]], repo_exts: dict[str, set[str]]) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    repos = sorted(repo_exts.keys(), key=str.lower)

    list_file = OUT_DIR / "repos-list.txt"
    list_file.write_text("\n".join(repos) + ("\n" if repos else ""), encoding="utf-8")

    tsv_file = OUT_DIR / "repos-summary.tsv"
    lines = ["repo\texts\tmatched_files\tsample_paths"]
    for repo in repos:
        exts = ",".join(sorted(repo_exts[repo]))
        files = sorted(repo_files[repo])
        samples = "; ".join(files[:5])
        lines.append(f"{repo}\t{exts}\t{len(files)}\t{samples}")
    tsv_file.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(f"\nSaved {len(repos)} unique repos to:", flush=True)
    print(f"  - {list_file}", flush=True)
    print(f"  - {tsv_file}", flush=True)


def main() -> None:
    args = parse_args()
    if args.mode == "web":
        run_web_mode(args)
    else:
        run_api_mode(args)


if __name__ == "__main__":
    main()
