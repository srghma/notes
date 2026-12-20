Yes. I read through the diff from memory, without re-checking sources, and found several things that would mislead a learner. The first group matters most because it comes from the suggestion at the end of your summary.

## Don't add `strict` to the descriptive-complexity chain

`fodtc-weaker-fotc`, `fotc-weaker-folfp` and `folfp-weaker-fopfp` look like strict inclusions, but on ordered finite structures their strictness is equivalent to L ≠ NL, NL ≠ P and P ≠ PSPACE. Those are all open problems, so flagging them strict would be wrong. A note saying "strictness equivalent to an open separation" would be a good addition.

The K3/FDE chain is different. FDE ⊊ K3 ⊊ CPC and FDE ⊊ CPC are genuinely strict, so those are safe to flag.

## Citations that look wrong or fabricated

These are the weakest part of the diff. Several of them contradict the "literature-only needs a real citation" rule the validator is meant to enforce.

- **"Troelstra–van Dalen, _Proof Theory_ (1977)"** is used for zoo-0, 1, 18, 19 and 20, and I don't know of such a book. Likely real sources are Johansson 1937 (_Der Minimalkalkül_) for MPC ⊂ IPC, and Troelstra–van Dalen, _Constructivism in Mathematics_ (1988).
- **"Stabbing Planes… Beame–Helm–Lee (2004)"** looks wrong. Stabbing Planes is Beame, Fleming, Impagliazzo, Kolokolova, Pankratov, Pitassi and Robere, ITCS 2018.
- **Cook–Reckhow's title** is wrong. The paper is "The relative efficiency of propositional proof systems" (JSL, 1979).
- **"Reynolds, _Temporal Logic_ (1981)"** is used for BTL and doesn't match anything I know. Blackburn–de Rijke–Venema 2001 covers the standard translation, and Gabbay–Hodkinson–Reynolds (1994) covers temporal logic.
- **Kamp's title** is wrong. His 1968 thesis is _Tense Logic and the Theory of Linear Order_. The future-only LTL ≡ FO[<] result over ω-words is Gabbay–Pnueli–Shelah–Stavi (1980), not Kamp directly.
- **Gödel 1958** has the wrong title. The paper is "Über eine bisher noch nicht benützte Erweiterung des finiten Standpunktes", _Dialectica_ 12:280–287 (not 280–320).
- **Jónsson–Tarski** _Boolean Algebras with Operators_ is 1951/52, not 1950.

## Mathematical problems

- **Dialectica → IPC**: Dialectica interprets Heyting arithmetic into System T, not propositional logic. The target should be an arithmetic node, if you have one.
- **Z₂ and ACA₀ "formulated-in SOL (full semantics)"**: these are standardly two-sorted _first-order_ theories (Simpson). With full second-order semantics, Z₂ would be categorical, which is a different object.
- **`relevance-r-interpretation-sugihara`**: Sugihara matrices are complete for RM (R-mingle), not R→. For R→ they give soundness only, so the note overclaims.
- **Notes with wrong content**:
  - `modal-d-s4` says "seriality + transitivity", but S4 adds reflexivity + transitivity.
  - `modal-b-s5` says "symmetry + Euclidean", which is muddled.
  - `zoo-3` says "⊤ = tensor unit, 1 = with-unit", which is the reverse of Girard's standard convention (1 is the multiplicative unit, ⊤ the additive one). Even with the "may differ" hedge, a learner will be confused.
- **Interpretation edges to CLL**: I'd double-check the `okada-ill` claim (Okada's phase semantics is for classical LL). The edge IDs `star-autonomous-ill`, `girard-quantale-ill` and `coherence-space-ill` now point at CLL, so they should be renamed.
- **`follfp-captures-p`** credits only Immerman. Vardi (1982) proved it independently, and the "strictness: FO ⊊ P" text in the reference doesn't belong on a _captures_ edge.

## UI issue

The graph filter treats `partial` as part of the lean-verified toggle. That means definition-only claims (a translation `def` with no correctness theorem) appear alongside theorem-level edges. A learner would see these as machine-checked equivalents. I'd give `partial` its own toggle or group it with the literature tier.

Want me to fix these in one pass? I'd verify each citation by search first, since I'm going from memory.

I don't have your repo in this session, only the diff, so I can't edit files directly. I'll verify the citations by search first, then give you exact replacements to apply.

I can't edit your repo from here, so below are the exact replacements. I verified the citations by search. One of my earlier claims was wrong, and so was one claim in the summary you pasted.

## Corrections first

- **Okada.** The summary you pasted said the title was "verified" as _Phase Semantics for Higher Order Completeness, Cut-Elimination and Normalization Proofs_, TCS 227:333–396. That is wrong. That title is the 1996 ENTCS extended abstract. The TCS 227 (1999) paper is **"Phase semantic cut-elimination and normalization proofs of first- and higher-order linear logic"**, doi 10.1016/s0304-3975(99)00058-4.
- **My doubt about `okada-ill` was also wrong.** The abstract says the work covers both classical and intuitionistic higher-order linear logic, so `okada → ill` is fine. Keep the edge and only fix the title.

## Citation fixes (verified by search)

| Edge(s)                              | Replace with                                                                                                                                                                                                                                                                                 |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `extended-frege-proof-calculus-cpc`  | Cook–Reckhow, _The relative efficiency of propositional proof systems_ (1979), JSL 44(1):36–50. Confirmed. It introduces extended Frege in §4.                                                                                                                                               |
| `stabbing-planes-proof-calculus-cpc` | Beame et al., _Stabbing Planes_ (2018), ITCS 2018 (LIPIcs 10). Confirmed; the 2004 date and author list were wrong.                                                                                                                                                                          |
| `dialectica-interpretation-ipc`      | Gödel, _Über eine bisher noch nicht benützte **Erweiterung des finiten Standpunktes**_ (1958), Dialectica 12:**280–287**. Confirmed.                                                                                                                                                         |
| `zoo-0` (MPC⊂IPC)                    | Johansson 1937, _Der Minimalkalkül, ein reduzierter intuitionistischer Formalismus_, Compositio Math. SEP confirms he introduced minimal logic in 1937 in that journal. I'm giving the title from memory.                                                                                    |
| `zoo-1`, `zoo-18`, `zoo-20`          | Troelstra–van Dalen, _Constructivism in Mathematics_ (1988). SEP cites this book. A 1977 _Proof Theory_ by them was not found, so it is likely fabricated.                                                                                                                                   |
| `zoo-19` (CPC⊂FOL)                   | Use a standard textbook such as Enderton, _A Mathematical Introduction to Logic_ (2001). I didn't search this one.                                                                                                                                                                           |
| `zoo-38`, `ltl-translation-s1s`      | Kamp, _Tense Logic and the Theory of Linear Order_, PhD thesis, UCLA (1968), plus Gabbay–Pnueli–Shelah–Stavi, _On the temporal analysis of fairness_, POPL 1980. Kamp proved the result with Since/Until over Dedekind-complete orders, and GPSS proved it for the future-only logic over ℕ. |
| `okada-ill`                          | Okada, _Phase semantic cut-elimination and normalization proofs of first- and higher-order linear logic_ (1999), TCS 227:333–396.                                                                                                                                                            |
| `relation-algebra-modal`             | Jónsson–Tarski, _Boolean Algebras with Operators_ Part I (1951), AJM 73:891–939. From memory, not searched.                                                                                                                                                                                  |
| `zoo-36`, `btl-strict-fol`           | Reynolds 1981 could not be matched to any source. Use Blackburn–de Rijke–Venema, _Modal Logic_ (2001) for the standard translation. Use Gabbay–Hodkinson–Reynolds, _Temporal Logic_ vol. 1 (1994) for expressiveness. The latter appears in a search-result reference list.                  |
| `follfp-captures-p`, `zoo-22b`       | Cite Immerman 1986 (_Relational queries computable in polynomial time_) and Vardi 1982 (_The complexity of relational query languages_). Remove "strictness: FO ⊊ P" from `follfp-captures-p`, since it doesn't belong on a captures edge.                                                   |

**Validator tip:** your `citation-structure` check requires the reference string to contain the last token of `author` and the year. For multi-author works use `author: 'Beame et al.'` and put "Beame et al." in the reference. For two-citation edges, keep the primary one in `citation`.

## Math and notes fixes

- **Descriptive-complexity chain:** do not add `strict`. Append to the notes: "strictness is equivalent to an open separation (L≠NL, NL≠P, P≠PSPACE on ordered finite structures)". Also, `zoo-22b` is strict only over arbitrary structures, which I haven't checked.
- **FDE⊂K3, K3⊂CPC, FDE⊂CPC:** safe to add `strict: true`. These are genuine proper inclusions.
- **Dialectica:** it interprets Heyting arithmetic into System T. Retarget the edge to an arithmetic node, or keep `ipc` only with a note saying "via Heyting arithmetic".
- **`z2-formulated-sol` and `aca0-formulated-sol`:** retarget to `fol-classical` with the note "two-sorted first-order theory (Simpson)". Under full second-order semantics Z₂ would be categorical, which is a different object. If you want a many-sorted FOL node, use that.
- **`relevance-r-interpretation-sugihara`:** Sugihara matrices characterise RM (R-mingle). For R→ they give soundness only, so reword the note to "soundness only; complete for RM". This is from memory; check Dunn–Meyer 1971.
- **`modal-d-s4` note:** "S4 = K + T + 4; T implies D".
- **`modal-b-s5` note:** "S5 = B + 4 (equivalently T + 5)".
- **`zoo-3` note:** in Girard's convention, 1 is the multiplicative unit and ⊤ the additive one. Drop the hedge. Open `Translations.lean` and state exactly which unit the unity repo's `ILLᵉ_ι` uses, plus the mapping to Girard's. I couldn't check that file.
- **Rename edge IDs** for consistency with their new CLL targets: `star-autonomous-ill` → `star-autonomous-cll`, `girard-quantale-ill` → `girard-quantale-cll`, `coherence-space-ill` → `coherence-space-cll`. Grep `tests/` for the old IDs first.

## UI

In `LogicZooGraphVis.svelte`, give `partial` its own toggle, defaulting to the literature tier's visibility, instead of folding it into `showLeanVerified`. Otherwise definition-only edges look machine-checked.

If you paste the current `logic-catalog.ts` or give me the repo, I can produce the actual patch and run the validator.

I can't run the validator or write to your repo from here. I read the catalog you pasted and wrote the exact edits below against its current text. Each block replaces the listed fields on the relation with that `id`. Run `validate-logic-catalog.ts` and the tests afterward, since I couldn't.

## Two corrections to my earlier advice

- **`zoo-22b` is strict on finite ordered structures.** FO = uniform AC⁰ there, and parity is in P but not in AC⁰, so the strictness is unconditional. Keep `strict: true`. I earlier said I hadn't checked this.
- **Keep `dialectica → ipc`, and keep `z2`/`aca0 → sol-foundation`.** The `dialectica` node's Lean code is the _propositional_ Dialectica (`Foundation/Propositional/Dialectica`), and Z₂/ACA₀ live in Foundation's `SecondOrder/` library. Retargeting would break the link to the formalizations. Fix the notes instead (below).

## Citations

```ts
// extended-frege-proof-calculus-cpc
reference: 'Cook–Reckhow, The relative efficiency of propositional proof systems (1979)',
citation: { author: 'Cook–Reckhow', work: 'The relative efficiency of propositional proof systems', year: 1979 },
note: 'Extended Frege is a proof calculus for CPC (Cook–Reckhow 1979, JSL 44:36–50). Not proved in Lean.'

// stabbing-planes-proof-calculus-cpc
reference: 'Beame et al., Stabbing Planes (2018)',
citation: { author: 'Beame et al.', work: 'Stabbing Planes', year: 2018 },
note: 'Stabbing Planes is a proof calculus for CPC unsatisfiability (Beame et al., ITCS 2018). Not proved in Lean.'

// dialectica-interpretation-ipc
reference: 'Gödel, Über eine bisher noch nicht benützte Erweiterung des finiten Standpunktes (1958)',
citation: { author: 'Gödel', work: 'Über eine bisher noch nicht benützte Erweiterung des finiten Standpunktes', year: 1958 },
note: 'Gödel’s Dialectica interpretation (Dialectica 12:280–287) was devised for Heyting arithmetic; the Foundation node formalizes the propositional version (Propositional/Dialectica). Not proved in Lean as an edge.'

// okada-ill
reference: 'Okada, Phase semantic cut-elimination and normalization proofs of first- and higher-order linear logic (1999)',
citation: { author: 'Okada', work: 'Phase semantic cut-elimination and normalization proofs of first- and higher-order linear logic', year: 1999 },
// note unchanged (TCS 227:333-396 is correct)

// zoo-0
reference: 'Johansson, Der Minimalkalkül, ein reduzierter intuitionistischer Formalismus (1937)',
citation: { author: 'Johansson', work: 'Der Minimalkalkül, ein reduzierter intuitionistischer Formalismus', year: 1937 },
note: '…textbook: Johansson 1937.'   // replace "Troelstra–van Dalen 1977" in the note

// zoo-1, zoo-18, zoo-20
reference: 'Troelstra–van Dalen, Constructivism in Mathematics (1988)',
citation: { author: 'Troelstra–van Dalen', work: 'Constructivism in Mathematics', year: 1988 },
// zoo-1 note: replace "Troelstra–van Dalen 1977" with "Troelstra–van Dalen 1988"

// zoo-19
reference: 'Enderton, A Mathematical Introduction to Logic (2001)',
citation: { author: 'Enderton', work: 'A Mathematical Introduction to Logic', year: 2001 },

// zoo-38
reference: 'Kamp, Tense Logic and the Theory of Linear Order (1968); Gabbay–Pnueli–Shelah–Stavi, On the temporal analysis of fairness (1980)',
citation: { author: 'Kamp', work: 'Tense Logic and the Theory of Linear Order', year: 1968 },
note: 'Over ω-traces, LTL (future-only) has the expressive power of FO[<]: Kamp 1968 for Since/Until over Dedekind-complete orders, Gabbay–Pnueli–Shelah–Stavi 1980 for future-only LTL over ℕ.'

// ltl-translation-s1s
reference: 'Kamp, Tense Logic and the Theory of Linear Order (1968)',
citation: { author: 'Kamp', work: 'Tense Logic and the Theory of Linear Order', year: 1968 },

// zoo-36 and btl-strict-fol
reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
// notes: replace "(Reynolds 1981)" with "(Blackburn–de Rijke–Venema 2001; cf. Gabbay–Hodkinson–Reynolds 1994)"

// relation-algebra-modal
reference: 'Jónsson–Tarski, Boolean Algebras with Operators (1951)',
citation: { author: 'Jónsson–Tarski', work: 'Boolean Algebras with Operators', year: 1951 },

// follfp-captures-p
reference: 'Immerman, Descriptive Complexity (1999); Vardi, The complexity of relational query languages (1982)',
// citation unchanged. Strictness text removed here.

// zoo-22b
reference: 'Immerman, Descriptive Complexity (1999)',
note: 'FO ⊂ FO(LFP). Strict on finite ordered structures because FO = uniform AC⁰ ∌ parity, while FO(LFP) = P ∋ parity.'
```

Items I could not verify by search: the Johansson title, the Enderton title and year, Jónsson–Tarski 1951, and Gabbay–Hodkinson–Reynolds 1994. Please spot-check them.

## Strictness flags

- Add `strict: true` to `fde-weaker-cpc`, `fde-weaker-k3` and `k3-weaker-cpc`. These are proper inclusions.
- **Don't** add it to `fodtc-weaker-fotc`, `fotc-weaker-folfp` or `folfp-weaker-fopfp`. Append to each note: `' Strictness on ordered finite structures is equivalent to an open separation (L≠NL / NL≠P / P≠PSPACE).'`

## Notes and math

```ts
// modal-d-s4
note: 'D ⊂ S4: S4 = K + T + 4, and T implies D';
// modal-b-s5
note: 'B ⊂ S5: S5 = B + 4 (equivalently T + 5)';
// zoo-3
note: 'ILLᵉ_ι extends ILL with ?, ⅋, ⊥, 1, 0. TODO: check unit naming in Translations.lean against Girard (1 = multiplicative unit, ⊤ = additive unit).';
// relevance-r-interpretation-sugihara
note: 'Sugihara matrices give soundness for R→; they are complete for RM (R-mingle), not R→. Definition-level evidence only.';
// z2-formulated-sol and aca0-formulated-sol (keep `to: 'sol-foundation'`)
note: 'Formalized in Foundation’s SecondOrder library. Mathematically a two-sorted first-order theory (Simpson 1999); under full second-order semantics Z₂ would be categorical, a different object.';
```

## Renamed edge IDs

Rename `star-autonomous-ill` to `star-autonomous-cll`, `girard-quantale-ill` to `girard-quantale-cll`, and `coherence-space-ill` to `coherence-space-cll`. Nothing in `logic-catalog.test.ts` references them.

## UI (`LogicZooGraphVis.svelte`)

Add `let showPartial = $state(true)`, a matching toggle next to the others, and change the filter lines to:

```ts
(e.status === 'lean-verified' ? showLeanVerified : true) &&
(e.status === 'partial' ? showPartial : true) &&
```

The existing `lean-verified || partial` clause is what needs removing.

## Possible tests

The pasted test file doesn't check that `strict: true` relations with a `lean-verified` status carry a `strictStatus`. The validator warns about this, but a test would make it a hard failure. I can write that test and one asserting no `Troelstra–van Dalen` citation has year 1977, if you want them.
