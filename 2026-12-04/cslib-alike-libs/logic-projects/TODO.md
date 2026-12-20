This looks consistent. The counts add up (79 + 24 + 83 + 30 = 216), and the one partial → lean-verified move matches the Sugihara change. I haven't seen the repo or the diff, so this is a review of your summary, not of the code. A few things are worth checking before you commit.

1. **"Verified sources" is stronger than what I checked.** I confirmed these by search: Cook–Reckhow 1979, Beame et al. 2018, Gödel 1958 (title and pages 280–287), Okada 1999 (title), Kamp 1968 and the GPSS result. I gave the following from memory: the Johansson title, Enderton 2001, Jónsson–Tarski 1951, and Gabbay–Hodkinson–Reynolds 1994. Please check those four against a library catalogue before they stay in as "verified." The Immerman 1986 article (*Relational queries computable in polynomial time*) and Vardi 1982 are also from memory.

2. **The Sugihara edge is a judgment call.** `Thm.sugihara_sound` is a real theorem, so dropping "definition-level only" is right. But `lean-verified` on an interpretation edge usually reads as "this semantics models this logic." Soundness alone is only half of that, and the matrix isn't complete for R→. I'd make sure the note says "soundness only; complete for RM, not R→", and that the UI shows it. If you'd rather keep tier meanings strict, `partial` with a theorem-level evidence line is also defensible.

3. **The `zoo-3` note.** The summary says it now records Unity's actual unit convention. Please re-read it once against `Translations.lean`. This is the one place a learner could still get Girard's 1/⊤ convention backwards.

4. **Edge IDs and `unverified` edges.** `sigma-three-qbf` is still sitting at `unverified` while its own note disputes it. A learner browsing the graph will see an edge the audit thinks is wrong. I'd delete it, or hide it behind the `unverified` toggle by default. The same applies to the `k3-algebra-*-eq` edges, whose "same logic" claims lack both a proof and a citation.

5. **Prettier.** Leaving it alone is fine, but add a note to the repo that the baseline already fails, so the next person doesn't "fix" it in an unrelated commit.

If you want another audit pass, the areas I'd look at next are the arithmetic `equivalent`/`weaker-than` edges (all cite single `Examples.lean` lines, so the line-drift check matters most there) and the `p-simulates` notes, which still quote line ranges like `:506-548` that the pointer fixes have made stale.
