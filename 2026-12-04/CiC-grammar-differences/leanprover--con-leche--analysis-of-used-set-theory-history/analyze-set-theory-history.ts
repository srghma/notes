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
import { fileURLToPath } from "node:url";

const DEFAULT_REPO = "/home/srghma/projects/con-leche";
const INITIAL_PROMPT = "00aeaf2471fdf4535945908665f422e4cf5a6bed";
const MASTER_REF = "master";
const FIRST_ORDER_REF = "JoJoDeveloping/feat/first-order-set-theory";
const SET_THEORY_PATHSPEC = ":(glob)**/SetTheory/**";
const MAX_BUFFER = 128 * 1024 * 1024;

// These are implementation boundaries, not just file renames. The labels in
// the Mermaid output are checked against the declarations in each Core.lean.
const STAGE_COMMITS = [
  {
    id: "prompt",
    hash: INITIAL_PROMPT,
    label: "Initial prompt<br/>Tarski–Grothendieck requested",
  },
  {
    id: "minimal",
    hash: "ab16c06d175d01f8f7e6f153c81a866ee2d7e4df",
    label: "Minimal SetTheory interface",
  },
  {
    id: "tg",
    hash: "8afdf9c17f3311a140f2e84797bb02216d5cadd8",
    label: "Tarski–Grothendieck core",
  },
  {
    id: "omega",
    hash: "44697d41ace34e0a225ac663eae2025c3c7da223",
    label: "ZF⁻ + ω-chain of Grothendieck universes",
  },
  {
    id: "rename",
    hash: "2b12b91f123e0c42a864c80da3030e0303f4ca73",
    label: "Setlec → Lech → ConLeche<br/>paths and names only",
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
}

interface TheoryInfo {
  kind: "minimal" | "tg" | "omega" | "first-order" | "unknown";
  text: string;
}

let repo = DEFAULT_REPO;
let outputDir = dirname(fileURLToPath(import.meta.url));
let leanFilesDir = join(outputDir, "lean-files");
let manifestPath = join(outputDir, ".snapshot-manifest.json");

const snapshotCache = new Map<string, Snapshot>();
const theoryCache = new Map<string, TheoryInfo>();
const snapshotManifest = new Map<string, ManifestEntry>();

function usage(): string {
  return `Usage: bun analyze-set-theory-history.ts [options]

Options:
  --repo PATH       con-leche repository (default: ${DEFAULT_REPO})
  --output PATH     output directory (default: this script's directory)
  --ref REF         additional branch/ref to include (repeatable)
  --help            show this help

The default report covers master, ${FIRST_ORDER_REF}, and existing branches
with unique commits touching a SetTheory directory. No checkout or fetch is
performed.`;
}

function parseCli(argv: string[]): CliOptions {
  let repoArg = DEFAULT_REPO;
  let outputArg = dirname(fileURLToPath(import.meta.url));
  const extraRefs: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      console.log(usage());
      process.exit(0);
    }
    if (arg === "--repo" || arg === "--output" || arg === "--ref") {
      const value = argv[i + 1];
      if (!value) throw new Error(`${arg} requires a value`);
      i++;
      if (arg === "--repo") repoArg = value;
      else if (arg === "--output") outputArg = value;
      else extraRefs.push(value);
      continue;
    }
    throw new Error(`Unknown argument: ${arg}\n\n${usage()}`);
  }

  return { repo: repoArg, output: outputArg, extraRefs };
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
  // Core files live directly in SetTheory/; Derive/ and other nested
  // implementation files are intentionally not scraped into lean-files.
  return path.endsWith(".lean") && /(^|\/)SetTheory\/[^/]+\.lean$/.test(path);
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
    lines.push(`- \`${range}\` — no changes to core SetTheory Lean files`);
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

function mermaidLabel(label: string): string {
  return label.replace(/"/g, "&quot;").replace(/\r?\n/g, "<br/>");
}

function mermaidNode(id: string, label: string): string {
  return `${id}["${mermaidLabel(label)}"]`;
}

function writeMermaid(branches: BranchSpec[]): void {
  const lines = [
    "%% Generated by analyze-set-theory-history.ts; do not edit by hand.",
    "flowchart LR",
  ];

  const stages = STAGE_COMMITS.map((stage) => ({
    ...stage,
    hash: resolveCommit(stage.hash),
  }));
  for (const stage of stages) {
    const description = stage.id === "prompt"
      ? ""
      : `<br/>${theoryDescription(stage.hash)}`;
    lines.push(
      `  ${mermaidNode(stage.id, `${stage.label}<br/>${shortHash(stage.hash)}${description}`)}`,
    );
  }

  const firstOrderBranch = branches.find((branch) => branch.ref === FIRST_ORDER_REF);
  if (!firstOrderBranch) throw new Error(`Missing required ref ${FIRST_ORDER_REF}`);
  const firstOrderBase = firstOrderBranch.baseHash;
  if (!firstOrderBase) throw new Error(`${FIRST_ORDER_REF} has no merge-base with master`);
  const masterTip = resolveCommit(MASTER_REF);

  lines.push(
    `  ${mermaidNode("foBase", `JoJo branch point<br/>${shortHash(firstOrderBase)}<br/>${theoryDescription(firstOrderBase)}`)}`,
    `  ${mermaidNode("master", `master tip<br/>${shortHash(masterTip)}<br/>${theoryDescription(masterTip)}`)}`,
    `  ${mermaidNode("fo", `JoJo first-order branch<br/>${shortHash(firstOrderBranch.tip)}<br/>${theoryDescription(firstOrderBranch.tip)}`)}`,
  );

  lines.push(
    "  prompt --> minimal",
    "  minimal --> tg",
    "  tg --> omega",
    "  omega --> rename",
    "  rename --> foBase",
    "  foBase --> master",
    "  %% Dotted edge: alternative first-order migration (PR #26).",
    "  foBase -.-> fo",
  );

  const extraBranches = branches.filter(
    (branch) => !branch.isMaster && branch.ref !== FIRST_ORDER_REF,
  );
  if (extraBranches.length > 0) {
    lines.push('  subgraph BranchTips["Selected branch tips - see branches-and-its-commits.md"]');
    extraBranches.forEach((branch, index) => {
      lines.push(
        `    ${mermaidNode(`branch${index}`, `${branch.ref}<br/>${shortHash(branch.tip)}<br/>${theoryDescription(branch.tip)}`)}`,
      );
    });
    lines.push("  end");
  }

  writeFileSync(join(outputDir, "analysis.mermaid"), `${lines.join("\n")}\n`);
}

function main(): void {
  const options = parseCli(process.argv.slice(2));
  repo = resolve(options.repo);
  outputDir = resolve(options.output);
  leanFilesDir = join(outputDir, "lean-files");
  manifestPath = join(outputDir, ".snapshot-manifest.json");
  mkdirSync(outputDir, { recursive: true });
  mkdirSync(leanFilesDir, { recursive: true });

  const oldManifest = readOldManifest();
  const branches = selectBranches(options.extraRefs);
  const reportLines: string[] = [
    "<!-- Snapshot layout: lean-files/<branch-ref>/<commit>/<original-path>. Only direct SetTheory/*.lean files are tracked. -->",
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
  writeMermaid(branches);
  removeStaleSnapshots(oldManifest);

  const entries = [...snapshotManifest.values()].sort((a, b) =>
    a.file.localeCompare(b.file),
  );
  writeFileSync(
    manifestPath,
    `${JSON.stringify({ repo, entries }, null, 2)}\n`,
  );

  console.log(`\nWrote ${join(outputDir, "branches-and-its-commits.md")}`);
  console.log(`Wrote ${join(outputDir, "analysis.mermaid")}`);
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
