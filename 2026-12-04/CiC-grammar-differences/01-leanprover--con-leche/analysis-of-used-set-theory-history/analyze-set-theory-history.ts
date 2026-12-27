#!/usr/bin/env bun

import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DEFAULT_REPO = "/home/srghma/projects/con-leche";
const INITIAL_PROMPT = "00aeaf2471fdf4535945908665f422e4cf5a6bed";
const MASTER_REF = "master";
const FIRST_ORDER_REF = "JoJoDeveloping/feat/first-order-set-theory";
const SET_THEORY_PATHSPEC = ":(glob)**/SetTheory/**";
const MAX_BUFFER = 128 * 1024 * 1024;

// These are implementation boundaries, not just file renames. The HTML
// summaries are checked against the declarations in each Core.lean.
const STAGE_COMMITS = [
  {
    id: "prompt",
    hash: INITIAL_PROMPT,
    title: "Initial prompt",
    summary: "Requested a set-theoretic model with extensional equality for a verified Lean checker.",
    why: "Establish the target for the consistency proof.",
  },
  {
    id: "minimal",
    hash: "ab16c06d175d01f8f7e6f153c81a866ee2d7e4df",
    title: "Minimal interface",
    summary: "Started with a small SetTheory interface and added operations only as needed.",
    why: "Keep the first consistent checker small.",
  },
  {
    id: "tg",
    hash: "8afdf9c17f3311a140f2e84797bb02216d5cadd8",
    title: "Minimal Tarski–Grothendieck core",
    summary: "Made the seven set axioms and nonemptiness explicit, with Lean-level replacement.",
    why: "Make the axiomatic target precise.",
  },
  {
    id: "minimal-core",
    hash: "a128e4e11c336c2d23750176b06cb210b5fdbe19",
    title: "One minimal SetTheory class",
    summary: "Retired the legacy interface and kept the minimal TG axioms as the sole core.",
    why: "Remove duplicate axiomatic interfaces.",
  },
  {
    id: "omega",
    hash: "44697d41ace34e0a225ac663eae2025c3c7da223",
    title: "ZF⁻ + an ω-chain",
    summary: "Replaced the single universe above every set with an ω-chain of Grothendieck universes.",
    why: "Match Lean's OmegaInaccessibles strength instead of assuming a proper class of universes.",
  },
  {
    id: "rename",
    hash: "2b12b91f123e0c42a864c80da3030e0303f4ca73",
    title: "Setlec → Lech → ConLeche",
    summary: "Renamed the project and paths without changing the axioms.",
    why: "Naming and organization only.",
  },
] as const;

type Snapshot = Map<string, string>;
type ChangeStatus = "A" | "M" | "D" | "R";

interface CommitInfo {
  hash: string;
  date: string;
  subject: string;
}

interface BranchSpec {
  ref: string;
  heading: string;
  range: string;
  tip: string;
  baseHash: string | null;
  isMaster: boolean;
}

interface FileChange {
  status: ChangeStatus;
  path: string;
  oldPath?: string;
  blob: string;
}

interface ManifestEntry {
  file: string;
  commit: string;
  path: string;
  blob: string;
}

interface CliOptions {
  repo: string;
  output: string;
  extraRefs: string[];
  snapshotUrlRoot: string | null;
}

interface TheoryInfo {
  kind: "minimal" | "tg" | "omega" | "first-order" | "unknown";
  text: string;
}

let repo = DEFAULT_REPO;
let outputDir = dirname(fileURLToPath(import.meta.url));
let leanFilesDir = join(outputDir, "lean-files");
let manifestPath = join(outputDir, ".snapshot-manifest.json");
let snapshotUrlRoot = "";

const snapshotCache = new Map<string, Snapshot>();
const theoryCache = new Map<string, TheoryInfo>();
const snapshotManifest = new Map<string, ManifestEntry>();

function usage(): string {
  return `Usage: bun analyze-set-theory-history.ts [options]

Options:
  --repo PATH       con-leche repository (default: ${DEFAULT_REPO})
  --output PATH     output directory (default: this script's directory)
  --ref REF         additional branch/ref to include (repeatable)
  --snapshot-url-root URL
                    base URL for HTML commit directories (default: output/lean-files as file://)
  --help            show this help

The default report covers master, ${FIRST_ORDER_REF}, and existing branches
with unique commits touching a SetTheory directory. No checkout or fetch is
performed.`;
}

function parseCli(argv: string[]): CliOptions {
  let repoArg = DEFAULT_REPO;
  let outputArg = dirname(fileURLToPath(import.meta.url));
  const extraRefs: string[] = [];
  let snapshotUrlRootArg: string | null = null;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      console.log(usage());
      process.exit(0);
    }
    if (arg === "--repo" || arg === "--output" || arg === "--ref" || arg === "--snapshot-url-root") {
      const value = argv[i + 1];
      if (!value) throw new Error(`${arg} requires a value`);
      i++;
      if (arg === "--repo") repoArg = value;
      else if (arg === "--output") outputArg = value;
      else if (arg === "--snapshot-url-root") snapshotUrlRootArg = value;
      else extraRefs.push(value);
      continue;
    }
    throw new Error(`Unknown argument: ${arg}\n\n${usage()}`);
  }

  return { repo: repoArg, output: outputArg, extraRefs, snapshotUrlRoot: snapshotUrlRootArg };
}

function runGit(args: string[], text: boolean): string | Buffer {
  try {
    return execFileSync("git", args, {
      cwd: repo,
      encoding: text ? "utf8" : "buffer",
      maxBuffer: MAX_BUFFER,
      stdio: ["ignore", "pipe", "pipe"],
    }) as string | Buffer;
  } catch (error) {
    const detail = error as { stderr?: Buffer | string; message?: string };
    const stderr = detail.stderr?.toString().trim();
    throw new Error(
      `git ${args.join(" ")} failed${stderr ? `: ${stderr}` : `: ${detail.message ?? error}`}`,
    );
  }
}

function gitText(args: string[]): string {
  return runGit(args, true) as string;
}

function gitBuffer(args: string[]): Buffer {
  return runGit(args, false) as Buffer;
}

function resolveCommit(ref: string): string {
  return gitText(["rev-parse", "--verify", `${ref}^{commit}`]).trim();
}

function parseCommitLine(line: string): CommitInfo {
  const parts = line.split("\x1f");
  if (parts.length < 3 || !parts[0]) {
    throw new Error(`Could not parse git commit line: ${JSON.stringify(line)}`);
  }
  return {
    hash: parts[0],
    date: parts[1],
    subject: parts.slice(2).join("\x1f"),
  };
}

function commitInfo(hash: string): CommitInfo {
  return parseCommitLine(
    gitText(["show", "-s", "--date=short", "--format=%H%x1f%ad%x1f%s", hash]).trim(),
  );
}

function commitsInRange(range: string): CommitInfo[] {
  const raw = gitText([
    "log",
    "--reverse",
    "--topo-order",
    "--date=short",
    "--format=%H%x1f%ad%x1f%s",
    range,
  ]);
  return raw
    .split("\n")
    .filter((line) => line.length > 0)
    .map(parseCommitLine);
}

function tryMergeBase(ref: string): string | null {
  try {
    return gitText(["merge-base", MASTER_REF, ref]).trim() || null;
  } catch {
    // An unrelated branch has no merge-base; its unique commits are still
    // useful to report, so leave the base empty rather than hiding the branch.
    return null;
  }
}

function listRefs(): string[] {
  return gitText([
    "for-each-ref",
    "--format=%(refname:short)",
    "refs/remotes",
    "refs/heads",
  ])
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function hasUniqueSetTheoryChanges(ref: string): boolean {
  const range = `${MASTER_REF}..${ref}`;
  const count = gitText(["rev-list", "--count", range]).trim();
  if (count === "0") return false;
  const changes = gitText([
    "log",
    "--full-history",
    "--format=%H",
    range,
    "--",
    SET_THEORY_PATHSPEC,
  ]).trim();
  return changes.length > 0;
}

function makeBranch(ref: string): BranchSpec {
  const isMaster = ref === MASTER_REF;
  return {
    ref,
    // Keep the spelling used in the requested report for the pulled PR branch.
    heading: ref === FIRST_ORDER_REF
      ? "JoJoDeveloping:feat/first-order-set-theory"
      : ref,
    range: isMaster ? MASTER_REF : `${MASTER_REF}..${ref}`,
    tip: resolveCommit(ref),
    baseHash: isMaster ? null : tryMergeBase(ref),
    isMaster,
  };
}

function selectBranches(extraRefs: string[]): BranchSpec[] {
  const branches: BranchSpec[] = [makeBranch(MASTER_REF)];
  const seen = new Set([MASTER_REF, "origin/master", "origin/HEAD"]);

  for (const ref of [FIRST_ORDER_REF, ...extraRefs]) {
    if (seen.has(ref)) continue;
    branches.push(makeBranch(ref));
    seen.add(ref);
  }

  const automatic = listRefs()
    .filter((ref) => !seen.has(ref))
    .sort((a, b) => a.localeCompare(b));

  for (const ref of automatic) {
    if (!hasUniqueSetTheoryChanges(ref)) continue;
    branches.push(makeBranch(ref));
    seen.add(ref);
  }

  return branches;
}

function isTrackedSetTheoryLean(path: string): boolean {
  // Track every Lean file below SetTheory/, including Derive/ and other
  // nested implementation files. The output layout preserves those paths.
  return path.endsWith(".lean") && /(^|\/)SetTheory\//.test(path);
}

function getSnapshot(commit: string): Snapshot {
  const cached = snapshotCache.get(commit);
  if (cached) return cached;

  // ls-tree does not accept Git's glob pathspec magic. Listing the tree and
  // filtering here handles Setlec, Lech, ConLeche, and any future directory
  // name without relying on rename detection or history simplification.
  const raw = gitText(["ls-tree", "-r", "-z", commit]);
  const snapshot: Snapshot = new Map();
  for (const record of raw.split("\0")) {
    if (!record) continue;
    const tab = record.indexOf("\t");
    if (tab < 0) continue;
    const metadata = record.slice(0, tab);
    const path = record.slice(tab + 1);
    const match = /^\d+ blob ([0-9a-f]+)$/.exec(metadata);
    if (match && isTrackedSetTheoryLean(path)) {
      snapshot.set(path, match[1]);
    }
  }
  snapshotCache.set(commit, snapshot);
  return snapshot;
}

function sameSnapshot(a: Snapshot, b: Snapshot): boolean {
  if (a.size !== b.size) return false;
  for (const [path, blob] of a) {
    if (b.get(path) !== blob) return false;
  }
  return true;
}

function diffSnapshots(before: Snapshot, after: Snapshot): FileChange[] {
  const added = [...after.keys()].filter((path) => !before.has(path)).sort();
  const deleted = [...before.keys()].filter((path) => !after.has(path)).sort();
  const changes: FileChange[] = [];
  const renamedOld = new Set<string>();
  const renamedNew = new Set<string>();

  // Pair equal blobs first so a pure rename is not reported as an unrelated
  // deletion and addition. Modified renames remain A/D pairs, which is safe.
  for (const oldPath of deleted) {
    const blob = before.get(oldPath)!;
    const newPath = added.find(
      (path) => !renamedNew.has(path) && after.get(path) === blob,
    );
    if (newPath) {
      renamedOld.add(oldPath);
      renamedNew.add(newPath);
      changes.push({ status: "R", oldPath, path: newPath, blob });
    }
  }

  for (const path of deleted) {
    if (!renamedOld.has(path)) {
      changes.push({ status: "D", path, blob: before.get(path)! });
    }
  }
  for (const path of added) {
    if (!renamedNew.has(path)) {
      changes.push({ status: "A", path, blob: after.get(path)! });
    }
  }
  for (const path of [...after.keys()].sort()) {
    if (before.has(path) && before.get(path) !== after.get(path)) {
      changes.push({ status: "M", path, blob: after.get(path)! });
    }
  }

  return changes.sort((a, b) => {
    const left = `${a.oldPath ?? ""}\0${a.path}`;
    const right = `${b.oldPath ?? ""}\0${b.path}`;
    return left.localeCompare(right);
  });
}

function destinationFor(relativePath: string): string {
  const destination = join(leanFilesDir, ...relativePath.split("/"));
  if (!destination.startsWith(`${leanFilesDir}/`)) {
    throw new Error(`Unsafe snapshot path: ${relativePath}`);
  }
  return destination;
}

function snapshotRelativePath(branch: BranchSpec, commit: string, path: string): string {
  // Keep the branch ref, commit, and complete source path as real directories.
  return [branch.ref, commit, path].join("/");
}

function writeSnapshot(branch: BranchSpec, commit: string, path: string, blob: string): void {
  const relativePath = snapshotRelativePath(branch, commit, path);
  const previous = snapshotManifest.get(relativePath);
  if (previous) {
    if (previous.commit !== commit || previous.path !== path || previous.blob !== blob) {
      throw new Error(`Snapshot path collision at ${relativePath}`);
    }
    return;
  }

  const destination = destinationFor(relativePath);
  mkdirSync(dirname(destination), { recursive: true });
  const content = gitBuffer(["cat-file", "blob", blob]);
  // Repair both missing files and files modified outside the generator.
  if (!existsSync(destination) || !readFileSync(destination).equals(content)) {
    writeFileSync(destination, content);
  }
  snapshotManifest.set(relativePath, { file: relativePath, commit, path, blob });
}

function formatChange(change: FileChange): string {
  if (change.status === "R") {
    return `R \`${change.oldPath}\` -> \`${change.path}\``;
  }
  return `${change.status} \`${change.path}\``;
}

function formatChangedCommit(info: CommitInfo, changes: FileChange[]): string {
  return `- \`${info.hash}\` — ${changes.map(formatChange).join("; ")} — ${info.date} — ${info.subject}`;
}

function readOldManifest(): ManifestEntry[] {
  try {
    const parsed = JSON.parse(readFileSync(manifestPath, "utf8")) as {
      entries?: ManifestEntry[];
    };
    if (!Array.isArray(parsed.entries)) return [];
    return parsed.entries.filter(
      (entry): entry is ManifestEntry =>
        entry && typeof entry.file === "string",
    );
  } catch {
    return [];
  }
}

function removeStaleSnapshots(oldEntries: ManifestEntry[]): void {
  const current = new Set(snapshotManifest.keys());
  for (const entry of oldEntries) {
    if (current.has(entry.file)) continue;
    const destination = destinationFor(entry.file);
    if (existsSync(destination)) {
      unlinkSync(destination);
    }
  }
}

function processBranch(branch: BranchSpec): {
  lines: string[];
  commitCount: number;
  changedCommits: number;
} {
  const commits = commitsInRange(branch.range);
  if (branch.isMaster && commits[0]?.hash !== INITIAL_PROMPT) {
    throw new Error(
      `Expected ${INITIAL_PROMPT} to be the first master commit; got ${commits[0]?.hash ?? "none"}`,
    );
  }

  const lines: string[] = [];
  if (!branch.isMaster) {
    if (branch.baseHash) {
      const base = commitInfo(branch.baseHash);
      lines.push(
        `Base: \`${base.hash}\` — ${base.date} — ${base.subject} (already covered under \`master\`).`,
      );
    } else {
      lines.push("Base: no merge-base with `master`; listing all unique commits.");
    }
    lines.push("");
  }

  let previous: Snapshot = branch.isMaster || !branch.baseHash
    ? new Map()
    : getSnapshot(branch.baseHash);
  let pendingUnchanged: CommitInfo[] = [];
  let changedCommits = 0;

  const flushUnchanged = () => {
    if (pendingUnchanged.length === 0) return;
    const first = pendingUnchanged[0].hash;
    const last = pendingUnchanged[pendingUnchanged.length - 1].hash;
    const range = pendingUnchanged.length === 1 ? first : `${first}...${last}`;
    lines.push(`- \`${range}\` — no changes to SetTheory Lean files`);
    pendingUnchanged = [];
  };

  for (let i = 0; i < commits.length; i++) {
    const info = commits[i];
    const current = getSnapshot(info.hash);

    if (branch.isMaster && info.hash === INITIAL_PROMPT) {
      flushUnchanged();
      lines.push(
        `- \`${info.hash}\` — initial prompt: requested Tarski–Grothendieck set theory; no SetTheory Lean files yet — ${info.date} — ${info.subject}`,
      );
      previous = current;
      continue;
    }

    if (sameSnapshot(previous, current)) {
      pendingUnchanged.push(info);
    } else {
      flushUnchanged();
      const changes = diffSnapshots(previous, current);
      lines.push(formatChangedCommit(info, changes));
      for (const change of changes) {
        if (change.status !== "D") {
          writeSnapshot(branch, info.hash, change.path, change.blob);
        }
      }
      changedCommits++;
      previous = current;
    }

    if ((i + 1) % 250 === 0) {
      console.error(`  [${branch.ref}] ${i + 1}/${commits.length} commits`);
    }
  }
  flushUnchanged();

  return { lines, commitCount: commits.length, changedCommits };
}

function getTheoryInfo(commit: string): TheoryInfo {
  const cached = theoryCache.get(commit);
  if (cached) return cached;

  const snapshot = getSnapshot(commit);
  const paths = [...snapshot.keys()];
  const corePath = paths.find((path) => /(^|\/)SetTheory\/Core\.lean$/.test(path));
  const hasFormula = paths.some((path) => /(^|\/)SetTheory\/Formula\.lean$/.test(path));
  const text = corePath
    ? gitText(["cat-file", "blob", snapshot.get(corePath)!])
    : "";

  let kind: TheoryInfo["kind"] = "unknown";
  if (hasFormula || /φ\s*:\s*Formula/.test(text)) {
    kind = "first-order";
  } else if (/^\s*tarski\s*:/m.test(text)) {
    kind = "tg";
  } else if (/^\s*univChain\s*:/m.test(text)) {
    kind = "omega";
  } else if (!corePath) {
    kind = "minimal";
  }

  const info = { kind, text };
  theoryCache.set(commit, info);
  return info;
}

function theoryDescription(commit: string): string {
  const { kind, text } = getTheoryInfo(commit);
  switch (kind) {
    case "first-order":
      return "first-order ZFC⁻ + ω-chain<br/>Formula replacement + internal choice";
    case "omega":
      if (/Deliberate deviations from a first-order presentation|Lean-level replacement/.test(text)) {
        return "ZF⁻ + ω-chain<br/>Lean-level replacement; choice derived";
      }
      return "ω-chain of Grothendieck universes";
    case "tg":
      return "Tarski–Grothendieck<br/>single universe; Lean-level replacement";
    case "minimal":
      return "minimal SetTheory interface";
    default:
      return "unclassified SetTheory core";
  }
}

function shortHash(hash: string): string {
  return hash.slice(0, 12);
}

interface HtmlCard {
  title: string;
  hash: string;
  summary: string;
  why: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function theoryHtml(commit: string): string {
  return theoryDescription(commit).replace(/<br\/>/g, "<br>");
}

function normalizeSnapshotUrlRoot(value: string): string {
  const url = /^[a-z][a-z0-9+.-]*:/i.test(value)
    ? value
    : pathToFileURL(resolve(value)).href;
  return url.endsWith("/") ? url : `${url}/`;
}

function encodeUrlPath(value: string): string {
  return value.split("/").map((part) => encodeURIComponent(part)).join("/");
}

function commitDirectoryUrl(branchRef: string, commit: string): string {
  return `${snapshotUrlRoot}${encodeUrlPath(branchRef)}/${commit}/`;
}

function ensureCommitDirectory(branchRef: string, commit: string): void {
  // Some commits (notably the initial prompt) have no snapshot files. Keep
  // their directory anyway so every commit link has a meaningful target.
  mkdirSync(destinationFor([branchRef, commit].join("/")), { recursive: true });
}

function commitLink(branchRef: string, commit: string): string {
  const url = commitDirectoryUrl(branchRef, commit);
  ensureCommitDirectory(branchRef, commit);
  return `<a class="font-mono text-cyan-300 underline decoration-cyan-700 underline-offset-4 hover:text-cyan-100" href="${escapeHtml(url)}" title="${escapeHtml(url)}">${escapeHtml(shortHash(commit))}</a>`;
}

function htmlCard(card: HtmlCard, branchRef: string): string {
  const theory = card.hash === INITIAL_PROMPT
    ? ""
    : `<p class="mt-3 text-sm leading-6 text-slate-400">${theoryHtml(card.hash)}</p>`;
  return `<article class="rounded-xl border border-slate-700 bg-slate-900/70 p-5 shadow-lg">
  <div class="flex flex-wrap items-baseline justify-between gap-2">
    <h3 class="text-lg font-semibold text-slate-100">${escapeHtml(card.title)}</h3>
    ${commitLink(branchRef, card.hash)}
  </div>
  <p class="mt-3 leading-7 text-slate-300">${escapeHtml(card.summary)}</p>
  <p class="mt-2 text-sm leading-6 text-slate-400"><strong class="text-slate-300">Why:</strong> ${escapeHtml(card.why)}</p>
  ${theory}
</article>`;
}

function writeAnalysisHtml(branches: BranchSpec[]): void {
  const stages = STAGE_COMMITS.map((stage) => ({
    ...stage,
    hash: resolveCommit(stage.hash),
  }));
  const firstOrderBranch = branches.find((branch) => branch.ref === FIRST_ORDER_REF);
  if (!firstOrderBranch) throw new Error(`Missing required ref ${FIRST_ORDER_REF}`);
  const firstOrderBase = firstOrderBranch.baseHash;
  if (!firstOrderBase) throw new Error(`${FIRST_ORDER_REF} has no merge-base with master`);
  const masterTip = resolveCommit(MASTER_REF);

  const cards = stages.map((stage) => htmlCard(stage, MASTER_REF)).join("\n");
  const masterCard = htmlCard({
    title: "Current master",
    hash: masterTip,
    summary: "Keep ZF⁻ plus an ω-chain of Grothendieck universes, with replacement and choice derived through Lean's meta-logic.",
    why: "Keep the denotation and replacement proofs comparatively direct.",
  }, MASTER_REF);
  const firstOrderCard = htmlCard({
    title: "First-order alternative (PR #26)",
    hash: firstOrderBranch.tip,
    summary: `Branch from ${shortHash(firstOrderBase)}: use formula replacement, internal choice, and first-order Grothendieck universes.`,
    why: "Make the object-language axioms strictly first-order, at the cost of definability witnesses.",
  }, FIRST_ORDER_REF);

  const extraBranches = branches.filter(
    (branch) => !branch.isMaster && branch.ref !== FIRST_ORDER_REF,
  );
  const branchRows = extraBranches.map((branch) => `<tr class="border-t border-slate-800">
  <td class="py-3 pr-4 align-top text-slate-300">${escapeHtml(branch.ref)}</td>
  <td class="py-3 pr-4 align-top">${commitLink(branch.ref, branch.tip)}</td>
  <td class="py-3 align-top text-slate-400">${theoryHtml(branch.tip)}</td>
</tr>`).join("\n");
  const branchSection = extraBranches.length > 0 ? `
<section class="mt-10">
  <details class="rounded-xl border border-slate-700 bg-slate-900/70">
    <summary class="cursor-pointer p-5 text-lg font-semibold text-slate-100">Other selected branch tips</summary>
    <div class="overflow-x-auto px-5 pb-5">
      <table class="w-full text-left text-sm">
        <thead class="text-slate-400"><tr><th class="pb-3 pr-4">Branch</th><th class="pb-3 pr-4">Tip</th><th class="pb-3">Theory</th></tr></thead>
        <tbody>${branchRows}</tbody>
      </table>
    </div>
  </details>
</section>` : "";

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>con-leche: set-theory history</title>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <style>
    html { color-scheme: dark; }
    body { background: #020617; color: #e2e8f0; font-family: ui-sans-serif, system-ui, sans-serif; }
    article { border: 1px solid #334155; border-radius: 0.75rem; }
    @media print { body { background: white; color: black; } }
  </style>
</head>
<body class="bg-slate-950 text-slate-200 antialiased">
<main class="mx-auto max-w-6xl px-6 py-10">
  <header>
    <p class="text-sm font-semibold uppercase tracking-widest text-cyan-300">Verified Lean checker</p>
    <h1 class="mt-2 text-4xl font-bold tracking-tight text-slate-50">con-leche: set-theory history</h1>
    <p class="mt-4 max-w-3xl leading-7 text-slate-300">The checker proves consistency by interpreting accepted Lean declarations in a set-theoretic model. The major design question is whether replacement and choice come from Lean's meta-logic or are written inside the model.</p>
    <p class="mt-3 max-w-3xl text-sm leading-6 text-slate-400">This page summarizes axiomatic transitions, not every snapshot file. Adding derived files to the archive does not change these theory stages.</p>
  </header>

  <section class="mt-10">
    <h2 class="text-2xl font-semibold text-slate-50">Theory timeline</h2>
    <div class="mt-5 grid gap-4 md:grid-cols-2">
${cards}
${masterCard}
${firstOrderCard}
    </div>
  </section>

  <section class="mt-10 rounded-xl border border-slate-700 bg-slate-900/70 p-5">
    <h2 class="text-2xl font-semibold text-slate-50">Why the migration matters</h2>
    <div class="mt-4 grid gap-4 leading-7 text-slate-300 md:grid-cols-3">
      <p><strong class="text-slate-100">Meta-level formulation:</strong> simpler to prove that Lean functions and lambdas are representable, but replacement and choice rely on ambient Lean logic.</p>
      <p><strong class="text-slate-100">First-order formulation:</strong> replacement and choice live inside the model; this needs definability witnesses and makes denotation proofs more involved.</p>
      <p><strong class="text-slate-100">ω-chain:</strong> calibrates the model to Lean's OmegaInaccessibles instead of assuming full Tarski–Grothendieck set theory.</p>
    </div>
  </section>
${branchSection}
  <footer class="mt-10 border-t border-slate-800 pt-5 text-sm leading-6 text-slate-400">
    <p>Commit links open snapshot directories under <code class="text-cyan-300">${escapeHtml(snapshotUrlRoot)}</code>.</p>
    <p>Change the base with <code>--snapshot-url-root</code>; relocate generated files with <code>--output</code>. Native details/summary is used, so Alpine.js is not required.</p>
  </footer>
</main>
</body>
</html>
`;
  writeFileSync(join(outputDir, "analysis.html"), html);
}

function main(): void {
  const options = parseCli(process.argv.slice(2));
  repo = resolve(options.repo);
  outputDir = resolve(options.output);
  leanFilesDir = join(outputDir, "lean-files");
  manifestPath = join(outputDir, ".snapshot-manifest.json");
  snapshotUrlRoot = normalizeSnapshotUrlRoot(
    options.snapshotUrlRoot ?? pathToFileURL(leanFilesDir).href,
  );
  mkdirSync(outputDir, { recursive: true });
  mkdirSync(leanFilesDir, { recursive: true });

  const oldManifest = readOldManifest();
  const branches = selectBranches(options.extraRefs);
  const reportLines: string[] = [
    "<!-- Snapshot layout: lean-files/<branch-ref>/<commit>/<original-path>. All Lean files under SetTheory/ are tracked. -->",
  ];
  let totalCommits = 0;
  let totalChangedCommits = 0;

  for (const branch of branches) {
    console.error(`\n[${branch.ref}] reading ${branch.range}`);
    const result = processBranch(branch);
    reportLines.push(`# ${branch.heading} branch`, ...result.lines, "");
    totalCommits += result.commitCount;
    totalChangedCommits += result.changedCommits;
  }

  writeFileSync(
    join(outputDir, "branches-and-its-commits.md"),
    `${reportLines.join("\n").trimEnd()}\n`,
  );
  writeAnalysisHtml(branches);
  const oldMermaidPath = join(outputDir, "analysis.mermaid");
  if (existsSync(oldMermaidPath)) unlinkSync(oldMermaidPath);
  removeStaleSnapshots(oldManifest);

  const entries = [...snapshotManifest.values()].sort((a, b) =>
    a.file.localeCompare(b.file),
  );
  writeFileSync(
    manifestPath,
    `${JSON.stringify({ repo, entries }, null, 2)}\n`,
  );

  console.log(`\nWrote ${join(outputDir, "branches-and-its-commits.md")}`);
  console.log(`Wrote ${join(outputDir, "analysis.html")}`);
  console.log(`Wrote ${snapshotManifest.size} Lean snapshots in ${leanFilesDir}`);
  console.log(
    `Branches: ${branches.length}; branch-commit entries: ${totalCommits}; changed commits: ${totalChangedCommits}`,
  );
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
