## Recommended plan

**Fix provenance and relation semantics first, then split/correct the content, and only afterward adjust the UI.** Splitting nodes immediately would preserve the current incorrect repository assignments and unsupported edges.

No files were changed during this planning pass. The existing graph work is staged; preserve it as a checkpoint before migrating it.

### Current structural problems

| Problem                                                                                                             | Evidence                                                                                 |
| ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Scanner targets omit parts of the repos, including `Foundation/Zoo` and most unity files                            | `scripts/scan-trees.ts:35-107`                                                           |
| The declaration scanner is a limited line regex and does not track namespaces                                       | `scripts/scan-trees.ts:110-151`                                                          |
| The generator rewrites a supposedly generated but hand-curated metadata file                                        | `scripts/scan-trees.ts:225-303`                                                          |
| Graph nodes inherit repositories from coarse `logicInfoId` rows                                                     | `scripts/logic-zoo-builder.ts:1124-1179`                                                 |
| Manual edges have no Lean evidence or verification status                                                           | `scripts/logic-zoo-builder.ts:598-990`                                                   |
| Validation requires every family row to have a node, but does not validate edge evidence or node/edge compatibility | `scripts/logic-zoo-builder.ts:1000-1122`                                                 |
| Strength direction is interpreted differently by the inspector and layout                                           | `src/lib/components/LogicZooGraph.svelte:139-177`; `src/lib/utils/zoo-layout.ts:313-326` |
| Grammar links can use a moving branch instead of the scanned commit                                                 | `src/lib/utils/links.ts:42-48`                                                           |

## 1. Establish a curated catalog and an explicit ontology

Create a hand-maintained source such as:

- `scripts/logic-catalog.ts` — curated logical nodes, implementations, families, and relations.
- `src/lib/data/types.ts` — extend the payload types.
- `scripts/validate-logic-catalog.ts` — reusable validation, also callable from the generator.

Move the existing curated content out of `projects-with-logics-dirs-and-files-info.ts`; that file should become generated output only.

Use three distinct concepts:

```text
Node
  ├── logical identity: CPC, IΣ₁, GL, WordMSO, …
  ├── kind: logic | theory | calculus | proof-system |
  │         semantics | framework | pedagogical | tool
  └── implementations: repository-specific formalizations

Implementation
  ├── repo
  ├── file + declaration + line
  ├── status: verified | partial | unverified | pedagogical
  └── reuse/import information

Relation
  ├── kind and endpoints
  ├── evidence references
  ├── status: verified | unverified | rejected
  └── hypotheses and notes
```

**Do not create one node per Lean file indiscriminately.** Alternative formalizations of the same logical system should remain implementation references. Split a node when the logical object or its proved properties differ—for example, ILLᵉ with `ρ` versus `ι`, or separate fixed-point operators.

For strength relations, prefer explicit fields:

```text
weaker / stronger
```

Use `from / to` only for directed non-strength relations such as translations. Equivalence relations should have unordered endpoints. This removes the current ambiguity between the arithmetic JSON convention and the UI convention.

Add relation kinds instead of overloading `sub`, `ssub`, and `translation`:

- `equivalent`
- `weaker-than`
- `strictly-weaker-than`
- `translation`
- `conservative-extension`
- `interpretation`
- `formulated-in`
- `specialization`
- `fragment-of`
- `proof-calculus-for`
- `p-simulates`
- `separates`
- `provability-logic-of`
- `assertion-language`

Strength edges should be allowed only between compatible node kinds and language classes. A theory must not be related to SOL or another logic with `ssub` merely because it can be formalized there.

Replace the generic `goedelIncompleteness` boolean with scoped, evidence-backed properties where needed. A theory interpreting Robinson arithmetic is not the same property as a logic being non-axiomatizable or undecidable.

## 2. Make scanning complete and provenance-safe

Modify `scripts/scan-trees.ts`:

1. **Scan all first-party Lean files by default.**
   Keep logic targets as optional display filters, not as the boundary of the repository index. Exclude `.git`, `.lake`, dependencies, and generated outputs.

2. **Curate zoo membership separately from scanning.**
   The scanner should index everything; the catalog should decide which systems belong in the matrix or graph. Otherwise unrelated computability, cryptography, and algorithm files will become spurious logic nodes.

3. **Include documentation explicitly if desired.**
   CSwL Verso/Markdown material and Foundation Typst files should be marked `pedagogical` or `documentation`, not counted as compiled Lean implementations.

4. **Improve declaration indexing.**
   Strip comments and docstrings, recognize the required declaration forms, track namespaces, and store qualified names. Validate references by `(repo, file, qualified declaration)`, not by an unqualified name alone.

5. **Fail on broken evidence.**
   A missing file or declaration attached to a `verified` implementation or relation must be an error. Silent fallback to another same-named declaration is not acceptable. Optional unverified references can produce a visible audit warning instead.

6. **Derive repository presence from implementations.**
   `present: true` must not mean merely that a directory exists. Repository badges should be derived from the node’s implementation references.

7. **Make file counts consistent.**
   Compute `totalLeanFiles` and `logicFileCount` from the same repository-wide index so counts cannot contradict each other.

8. **Use stable evidence links.**
   Link to the recorded commit, or provide both branch and commit, so a line reference does not silently change after upstream commits.

Also record verified repository relationships and imports—for example, whether `alc` or `manyvalued` reuses cslib definitions—rather than inferring reuse from directory names.

## 3. Replace the hard-coded graph builder with catalog-driven generation

Refactor `scripts/logic-zoo-builder.ts` so it no longer owns the logical content through `ARITHMETIC_META` and `MANUAL_EDGES`.

It should:

- Read `Foundation/Zoo/arithmetic.json`.
- Read `Foundation/Zoo/provability_logic.json` as well; currently only the arithmetic JSON path is configured at `scripts/scan-trees.ts:26`.
- Use `arithmetic.typ` and `provability_logic.typ` for curated labels/omissions, not as relation sources.
- Convert raw zoo relations into the new normalized relation model.
- Generate nodes and edges from the curated catalog.
- Emit separate active, unverified, and rejected collections.
- Validate references, evidence, compatibility, duplicates, self-loops, and cycles by relation kind.

The existing `validateZooGraph` requirement that every `LogicFamilyInfo` row have a node should be removed. Family rows should be optional groupings with references to nodes, not a constraint that forces merged graph nodes.

## 4. Migrate and correct the content in small batches

Use the T1–T4 audit as the content backlog, but recheck every carried-forward Lean citation before marking it verified. Unverified claims should remain visibly unverified rather than being guessed into the graph.

Recommended batches:

1. **Safety batch:** quarantine clearly wrong or unsupported manual relations and normalize direction. Keep them in an audit view rather than silently deleting their history.
2. **Arithmetic batch:** validate the raw arithmetic relations and attach declaration-level evidence. Correct repository assignments per theory instead of inheriting them from broad arithmetic family rows.
3. **Provability/modal batch:** split GL, GLα, GLβ, GL+□⊥, Grz, S, D, A, and relative provability logics; add the appropriate K4/S4 nodes before adding GMT or modal-cube relations.
4. **FO/SO batch:** split LFP, IFP, PFP, TC, DTC, FOᵏ/Cᵏ, ESO and its fragments, SO-LFP, S1S, finite-word FO[<], star-free, TreeMSO, and S2S as appropriate.
5. **Linear/unity batch:** separate repository implementations and the distinct unity calculi; preserve only the translations and conservativity statements supported by their exact declarations.
6. **Many-valued/program-logic batch:** separate K3, LP, FDE and matrix semantics; separate Hoare, WP, CostHoare, and Program WP; correct VPV and real-arithmetic nodes.
7. **Missing-system batch:** add set theories, second-order arithmetic, coherence spaces/GoI, unity relevance and semantics, proof systems, and other systems from the inventory only after their entry declarations are verified.

The default graph should show only verified strength relations. Non-strength relations and unverified claims should have separate toggles.

## 5. Update the matrix and UI from the same catalog

Update:

- `src/routes/+page.svelte`
- `src/lib/components/LogicMatrixTable.svelte`
- `src/lib/components/LogicDetailDrawer.svelte`
- `src/lib/components/LogicZooGraph.svelte`
- `src/lib/utils/zoo-layout.ts`
- `src/lib/utils/links.ts`

UI requirements:

- Matrix rows may be families, but must be expandable to their constituent nodes.
- Graph node badges come from node-specific implementations, not the family row.
- The inspector shows relation kind, direction, hypotheses, verification status, and clickable `file:line` evidence.
- Add filters for node kind, language, repository, cluster, and verification status.
- Show an “unverified/rejected” audit mode without mixing those edges into the default strength DAG.
- Use only strength relations for strength ranking; translations must not determine ranks.
- Give isolated nodes an explicit unranked lane.
- Keep ranks comparable only within a cluster or provide separate cluster views.
- Make matrix overlap counts derive from implementations rather than stale `present` flags.

## 6. Add validation and rollout checks

Add an `audit` script and Bun-based tests; `package.json:10-18` currently has only development, check, lint, and formatting commands.

Validation should cover:

- Unique node and relation ids.
- Valid endpoint and implementation references.
- Existing files and matching declarations at recorded lines.
- Evidence on every active relation.
- Correct direction and node-kind compatibility.
- No strict relation without strictness evidence.
- No cycles within each strength relation after equivalence contraction.
- No generated file differing unexpectedly after a second run.
- Consistent repository and file counts.

Final verification:

```bash
bun run audit
bun run check
bun run lint
bun run build
```

Run the generator twice and inspect the diff for determinism, then smoke-test matrix → graph → evidence links in both GitHub and local-link modes.

**First implementation milestone:** introduce the catalog/schema and a read-only validator that reports the current repository, missing-evidence, direction, and compatibility problems. Do not regenerate a supposedly corrected graph until that report has been reviewed.
