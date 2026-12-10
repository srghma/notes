#!/usr/bin/env python3
"""
Generate c.md from cached CSV search results in ./results/.

Reads all results_*.csv, filters to Lean-language repos, de-dupes by
fullName, and writes a markdown file grouped by query.

Broad queries (c, cpp, cplusplus, topic_*) are aggressively filtered:
  - language must be Lean
  - name or description must contain a C-family signal keyword
  - section is capped (default 60) after sorting by stars

Usage:
    python gen_md.py                # write ../c.md
    python gen_md.py -o other.md    # write elsewhere
    python gen_md.py --cap 100      # bigger cap for broad sections
"""
import argparse
import csv
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
RESULTS = HERE / "results"
DEFAULT_OUT = HERE.parent / "c.md"

ORDER = [
    ("compcert",            "compcert"),
    ("topic_compcert",      "topic:compcert"),
    ("c_compiler",          "compiler"),
    ("c_interpreter",       "interpreter"),
    ("c_parser",            "parser"),
    ("c_semantics",         "semantics"),
    ("c_language_quoted",   "language (quoted)"),
    ("c99",                 "C99"),
    ("c11",                 "C11"),
    ("c17",                 "C17"),
    ("c23",                 "C23"),
    ("llvm",                "LLVM"),
    ("clang",               "Clang"),
    ("chlipala_style",      "Chlipala-style"),
    ("topic_formal_verification_c", "formal verification + c"),
    ("c",                   "c (broad, top 1000)"),
    ("cpp",                 "cpp"),
    ("cplusplus",           "c++ (broad)"),
    ("topic_c",             "topic:c (noisy)"),
    ("topic_c_language",    "topic:c-language (noisy)"),
    ("topic_cpp",           "topic:cpp (noisy)"),
]

# Queries that need aggressive noise filtering + section cap
BROAD = {"c", "cpp", "cplusplus", "topic_c", "topic_c_language", "topic_cpp"}

# Signals that a repo actually deals with C / C++ (in name or desc).
# Kept deliberately broad but not "any letter c".
C_SIGNAL = re.compile(
    r"""(?ix)
    \b
    (
        c\+\+
      | cpp
      | compcert
      | clight
      | c-?like
      | c-?family
      | c-?lang(uage)?
      | c-?compiler
      | c-?parser
      | c-?semantics
      | c-?interpreter
      | c-?front-?end
      | c-?backend
      | c\d{2}               # c99, c11, c17, c23, ...
      | c-?program
      | c-?code
      | c-?source
      | c-?shim
      | c-?ffi
      | c-?binding
      | c-?verify
      | c-?verif
      | verif.{0,10} c
      | formali.{0,20} c
      | (^|[\s/_\-])c($|[\s/_\-])  # standalone 'c' token
    )
    \b
    """
)

# Additional name/desc signals we tolerate for LLVM/Clang queries
SIGNAL_OVERRIDE = {
    "llvm":   re.compile(r"(?i)\b(llvm|clang|mlir)\b"),
    "clang":  re.compile(r"(?i)\b(llvm|clang|mlir)\b"),
}


def read_csv(path: Path) -> tuple[list[str], list[dict]]:
    with path.open(newline="", encoding="utf-8") as f:
        rd = csv.reader(f)
        hdr = next(rd)
        return hdr, [dict(zip(hdr, row)) for row in rd]


def is_lean(repo: dict) -> bool:
    return (repo.get("language") or "").lower() == "lean"


def is_archived(repo: dict) -> bool:
    return (repo.get("isArchived") or "").lower() == "true"


def has_c_signal(repo: dict, name: str) -> bool:
    text = f"{repo.get('fullName','')} {repo.get('description','')}"
    if name in SIGNAL_OVERRIDE and SIGNAL_OVERRIDE[name].search(text):
        return True
    return bool(C_SIGNAL.search(text))


def fmt_repo(repo: dict) -> str:
    nm = repo.get("fullName", "")
    url = repo.get("url", "")
    desc = (repo.get("description") or "").strip()
    stars = repo.get("stars", "0")
    flags = []
    if is_archived(repo):
        flags.append("archived")
    if (repo.get("isFork") or "").lower() == "true":
        flags.append("fork")
    flagstr = f" _[{', '.join(flags)}]_" if flags else ""
    desc_str = f" — {desc}" if desc else ""
    return f"- [{nm}]({url}) ⭐{stars}{flagstr}{desc_str}"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("-o", "--output", default=str(DEFAULT_OUT))
    ap.add_argument("--cap", type=int, default=60,
                    help="max repos per broad section (default 60)")
    ap.add_argument("--include-non-lean", action="store_true")
    args = ap.parse_args()
    out_path = Path(args.output)

    per_query: dict[str, list[dict]] = {}
    for name, _ in ORDER:
        f = RESULTS / f"results_{name}.csv"
        if f.exists():
            _, rows = read_csv(f)
            per_query[name] = rows

    seen_global: set[str] = set()
    lines: list[str] = [
        "# Formalizations of C / C++ in Lean",
        "",
        "Auto-generated from GitHub search via `gh search repos`.",
        "",
        "Query source: `somenewdir/search_lean_c.py` → CSVs in "
        "`somenewdir/results/` → this file via `somenewdir/gen_md.py`.",
        "",
        "Legend: ⭐ = stars · _[archived]_ · _[fork]_",
        "",
        "Broad queries (`c`, `cpp`, `c++`, `topic:*`) are filtered: "
        "language = Lean AND name/description contains a C-family signal "
        f"(compiler/parser/semantics/C99/…); each broad section capped at "
        f"{args.cap}."
        "",
        "---",
        "",
    ]

    for name, label in ORDER:
        rows = per_query.get(name)
        if not rows:
            continue

        keep = rows
        if not args.include_non_lean:
            keep = [r for r in keep if is_lean(r)]

        if name in BROAD:
            # noise filter: must look like an actual C/C++ repo
            keep = [r for r in keep if has_c_signal(r, name)]
            # de-dupe against everything already shown
            keep = [r for r in keep if r.get("fullName") not in seen_global]
            keep.sort(key=lambda r: (
                -int(r.get("stars") or 0),
                (r.get("fullName") or "").lower(),
            ))
            total_before_cap = len(keep)
            keep = keep[: args.cap]
            extra = (f" (showing top {len(keep)} of "
                     f"{total_before_cap} that matched C-family signals)"
                     if total_before_cap > len(keep) else "")
        else:
            keep = [r for r in keep if r.get("fullName") not in seen_global]
            keep.sort(key=lambda r: (
                -int(r.get("stars") or 0),
                (r.get("fullName") or "").lower(),
            ))
            extra = ""

        if not keep:
            continue

        lines.append(f"## {label}  —  `{name}`  ({len(keep)} repos){extra}")
        lines.append("")
        for repo in keep:
            lines.append(fmt_repo(repo))
            seen_global.add(repo.get("fullName", ""))
        lines.append("")

    out_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"wrote {out_path}  ({out_path.stat().st_size} bytes, "
          f"{sum(1 for l in lines if l.startswith('- ['))} repos)",
          file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
