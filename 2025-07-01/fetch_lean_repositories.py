#!/usr/bin/env python3
"""Fetch GitHub repositories matching language:lean using the authenticated gh CLI.

Outputs are written next to this script:
  page-001.json, page-002.json, ...  Raw GitHub Search API responses
  repositories.json                  Deduplicated repository objects
  fetch-summary.json                 Query and fetch metadata

GitHub Search API permits at most 1,000 results per query.
"""

from __future__ import annotations

import argparse
import json
import math
import shutil
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_QUERY = "language:lean"


def log(message: str) -> None:
    print(message, flush=True)


def run_gh_page(page: int, query: str, per_page: int, retries: int) -> dict[str, Any]:
    command = [
        "gh", "api", "search/repositories",
        "-f", f"q={query}",
        "-F", f"per_page={per_page}",
        "-F", f"page={page}",
    ]

    for attempt in range(retries + 1):
        result = subprocess.run(command, text=True, capture_output=True)
        if result.returncode == 0:
            try:
                payload = json.loads(result.stdout)
            except json.JSONDecodeError as exc:
                raise RuntimeError(f"gh returned invalid JSON for page {page}: {exc}") from exc

            if not isinstance(payload, dict) or not isinstance(payload.get("items"), list):
                raise RuntimeError(f"Unexpected GitHub API response on page {page}")
            return payload

        message = (result.stderr or result.stdout).strip()
        if attempt == retries:
            raise RuntimeError(f"GitHub request for page {page} failed after {retries + 1} attempts:\n{message}")

        wait_seconds = min(30, 2 ** attempt)
        log(f"  Request failed: {message}")
        log(f"  Retrying in {wait_seconds}s...")
        time.sleep(wait_seconds)

    raise AssertionError("unreachable")


def write_json(path: Path, value: Any) -> None:
    temporary_path = path.with_suffix(path.suffix + ".tmp")
    temporary_path.write_text(
        json.dumps(value, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    temporary_path.replace(path)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--query", default=DEFAULT_QUERY, help="GitHub repository search query (default: language:lean)")
    parser.add_argument("--per-page", type=int, default=100, choices=range(1, 101), metavar="1..100")
    parser.add_argument("--pages", type=int, default=10, help="Maximum pages to fetch; GitHub caps search at 1,000 results (default: 10)")
    parser.add_argument("--delay", type=float, default=2.0, help="Seconds to pause between page requests (default: 2)")
    parser.add_argument("--retries", type=int, default=3, help="Retries per failed request (default: 3)")
    args = parser.parse_args()

    if args.pages < 1:
        parser.error("--pages must be at least 1")
    if args.delay < 0:
        parser.error("--delay cannot be negative")
    if args.retries < 0:
        parser.error("--retries cannot be negative")

    if shutil.which("gh") is None:
        log("ERROR: gh CLI was not found in PATH.")
        return 2

    auth = subprocess.run(["gh", "auth", "status"], text=True, capture_output=True)
    if auth.returncode != 0:
        log("ERROR: gh is not authenticated. Run: gh auth login")
        if auth.stderr.strip():
            log(auth.stderr.strip())
        return 2

    log(f"Output directory: {SCRIPT_DIR}")
    log(f"Search query: {args.query}")
    log(f"Page size: {args.per_page}; maximum pages: {args.pages}; delay: {args.delay}s")

    repositories_by_id: dict[int, dict[str, Any]] = {}
    total_count: int | None = None
    incomplete_results = False
    pages_fetched = 0

    for page in range(1, args.pages + 1):
        if page > 1 and args.delay:
            log(f"Pausing {args.delay}s before page {page}...")
            time.sleep(args.delay)

        log(f"Fetching page {page}/{args.pages}...")
        payload = run_gh_page(page, args.query, args.per_page, args.retries)
        write_json(SCRIPT_DIR / f"page-{page:03d}.json", payload)
        pages_fetched += 1

        if total_count is None:
            total_count = int(payload.get("total_count", 0))
            incomplete_results = bool(payload.get("incomplete_results", False))
            available_pages = min(10, math.ceil(total_count / args.per_page))
            page_limit = min(args.pages, max(1, available_pages))
            log(f"GitHub reports {total_count} matching repositories; fetching up to {page_limit} page(s).")
        else:
            incomplete_results = incomplete_results or bool(payload.get("incomplete_results", False))
            page_limit = min(args.pages, max(1, math.ceil(total_count / args.per_page)))

        items = payload["items"]
        for repository in items:
            repository_id = repository.get("id")
            if repository_id is not None:
                repositories_by_id[int(repository_id)] = repository

        log(f"  Received {len(items)} repositories; unique total so far: {len(repositories_by_id)}")

        if not items or page >= page_limit:
            break

    repositories = list(repositories_by_id.values())
    repositories.sort(key=lambda repo: (repo.get("full_name") or "").casefold())

    write_json(SCRIPT_DIR / "repositories.json", repositories)
    summary = {
        "query": args.query,
        "fetched_at_utc": datetime.now(timezone.utc).isoformat(),
        "reported_total_count": total_count,
        "unique_repositories_saved": len(repositories),
        "pages_fetched": pages_fetched,
        "per_page": args.per_page,
        "incomplete_results": incomplete_results,
        "search_api_limit": 1000,
        "warning": "GitHub Search API returns at most 1,000 results per query." if (total_count or 0) > 1000 else None,
    }
    write_json(SCRIPT_DIR / "fetch-summary.json", summary)

    log("")
    log("Finished.")
    log(f"Saved repositories: {len(repositories)}")
    log(f"Combined data: {SCRIPT_DIR / 'repositories.json'}")
    log(f"Summary: {SCRIPT_DIR / 'fetch-summary.json'}")
    if (total_count or 0) > 1000:
        log("WARNING: More than 1,000 results exist; split the query to retrieve the rest.")
    if incomplete_results:
        log("WARNING: GitHub marked the search results as incomplete.")

    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        log("Interrupted. Already-fetched page JSON files are preserved.")
        raise SystemExit(130)
    except Exception as exc:
        log(f"ERROR: {exc}")
        raise SystemExit(1)
