Here is the complete view with **everything preserved** plus companion LaTeX blocks for **`Rocq4All` (`IZFU`)** and the **non-ZFC / non-consistency projects**:

### 1. Main Set-Theory Consistency Ladder

```math
\underbrace{\text{ZF}_1}_{\substack{\textbf{FOL target} \\ \textbf{ConZF } \text{(Lean: proved!)} \\ \text{(uses } \texttt{Type 1} \text{ + EM only)}}} \;\equiv_{\text{Con}}\; \underbrace{\text{ZFC}_1}_{\textbf{FOL}} \;<\; \underbrace{\text{ZFC}_1 + 1\text{ inacc.}}_{\textbf{FOL}} \;<\; \underbrace{\text{ZFC}_1 + \omega\text{ inaccessibles}}_{\substack{\textbf{FOL} \\ \textbf{con-leche PR \#26} \\ \text{(JoJoDeveloping)}}} \;<\; \underbrace{\text{ZFC}_2 + \omega\text{ inaccessibles}}_{\substack{\textbf{SOL / HOL} \\ \textbf{con-leche master } \text{(SOL)} \\ \textbf{Metalean } \text{(HOL)} \\ \textbf{lean4lean-model } \text{(HOL, target, sorry)}}} \;<\; \underbrace{\text{TG}_1}_{\substack{\textbf{FOL} \\ \text{proper class} \\ \text{of inacc.}}} \;<\; \underbrace{\text{TG}_2}_{\substack{\textbf{SOL} \\ \textbf{con-leche old} \\ \text{(8afdf9c1 / a128e4e1)} \\ \text{proper class of inacc.}}}
```

*(Subscript **`1`** = First-Order Logic / formula replacement; subscript **`2`** = Second-Order / Lean-level replacement. **$\equiv_{\text{Con}}$** = equiconsistent via Gödel's constructible universe $L$.)*

### 2. Intuitionistic Set-Model Branch (`Rocq4All`)

```math
\underbrace{\text{IZFU}}_{\substack{\textbf{Rocq4All} \\ \text{(relative, } \texttt{Module Type}\text{)}}} \;\le\; \underbrace{\text{IZFU + EM}}_{\texttt{IZFU\_EM}\text{ variant}} \;\le\; \underbrace{\text{IZFU + EM + AC}}_{\texttt{IZFU\_AC}\text{ variant}}
```

### 3. Non-ZFC / Non-Consistency Projects *(outside the `<` strength ladder)*

```math
\begin{aligned}
\textbf{lean4lean} &: \text{Syntactic metatheory } (\texttt{VExpr} \text{ / } \texttt{VEnv}) && \text{[no set model, no consistency]} \\
\textbf{domain-semantics-lean} &: \text{Kripke observation model } (\texttt{Token} \text{ ideals}) && \text{[choice-free: } \texttt{propext, Quot.sound}\text{; } Y + \texttt{Type : Type}\text{, no consistency]} \\
\textbf{lean-inductive-models} &: \text{Inductives} \longrightarrow \{\texttt{Eq},\,\texttt{PSigma'},\,\texttt{Nat},\,\texttt{PUnit},\,\texttt{Quot}\} && \text{[translation validation, no generator proof / no consistency]} \\
\textbf{rzk-lean-core} &: \text{Directed HoTT / Rzk } (\text{Presentation} / \text{Eval}) && \text{[conditional soundness only, no global consistency]}
\end{aligned}
```

---

### Full ecosystem comparison

| Project / Stage | Set Theory & Strength | Logic | Status |
| :--- | :--- | :--- | :--- |
| **`con-leche` old** (`8afdf9c1` → `a128e4e1`) | **$\text{TG}_2$** *(universe above every set + Lean-level replacement)* | **SOL / Meta-level** | Superseded |
| **`con-leche` `master`** (`44697d41` → `ee811aef`) | **$\text{ZFC}_2^- + \omega\text{ inaccessibles}$** *(Lean-level replacement; choice derived)* | **SOL / Meta-level** | Current `master` |
| **`Metalean`** | **$\text{ZFC}_2 + \omega\text{ inaccessibles}$** *(Mathlib `ZFSet` + `axiom exists_inaccessibles`)* | **HOL / Meta-level** | Proves consistency (relative to `exists_inaccessibles`) |
| **`lean4lean-model`** (`27fb3b6`) | **$\text{ZFC}_2 + \omega\text{ inaccessibles}$** *(Mathlib `Cardinal` + `OmegaInaccessibles.{u}` **hypothesis**)* | **HOL / Meta-level** | **Target only (`sorry`)** — imports `VExpr`/`VEnv` from `lean4lean` |
| **`con-leche` PR #26** (`f591d710`, `JoJoDeveloping`) | **$\text{ZFC}_1^- + \omega\text{ inaccessibles}$** *(formula replacement + internal choice + FO universes)* | **FOL** | Lowest / strictest ZFC+$\omega$ target |
| **`Rocq4All`** (`e63fe9e33`, MetaRocq fork) | **`IZFU`** *(Intuitionistic ZF with universes; variants `IZFU_EM`, `IZFU_AC`)* | **Module Type interface** *(relative consistency in Rocq)* | **Proved** relative to `IZFU`; safe-checkers conditional on 3 assumed metatheory properties |
| **`ConZF`** (`4221547`, `digama0`) | **Target: $\text{ZF}_1$** *(no Choice, no universes; `PSet.{0} : Type 1` + explicit `em` only)* | **FOL object language** *(proved in predicative Lean `Type 1` + `em`)* | **Lean: PROVED** (zero axioms, no `choice`/`propext`/`Quot.sound`); **Rocq: WIP** (72 `Admitted`, `Parameter Con`) |
| **`lean4lean`** (`d0d21c1`) | **None in `Theory/`** *(no semantic model or consistency proof)* | Syntactic metatheory | Metatheory target; `Experimental/Thierry*.lean` explores domain-theoretic adequacy (Coquand–Huber), not ZFC |
| **`domain-semantics-lean`** (`eb0da65`, `digama0`) | **None** *(Kripke observation model: `Token` / ideals)* | Choice-free Lean (`[propext, Quot.sound]`) | **No consistency** (`Y` + `Type : Type`); proves injectivity, 15 no-confusion laws, subject reduction, progress, `0 ≠ 1`, `¬UIP` |
| **`lean-inductive-models`** (`86caadd`, `nomeata`) | **None** *(reduces inductives to basis `Eq`, `PSigma'`, `Nat`, `PUnit`, `Quot`)* | Lean tool (output uses standard axioms) | Translation validation only; no generator-correctness theorem (unverified structural checker + Lean kernel) |
| **`rzk-lean-core`** (`b017fae`) | **None** *(abstract comprehension-category / shape-tope semantics)* | Lean (`propext`, `Classical.choice`, `Quot.sound`) | Conditional soundness only; no global consistency proof or concrete Reedy model |

### Key takeaways from the new additions
* **`ConZF`** is the only project here that proves the consistency of **plain $\text{ZF}_1$** itself—and does so with remarkably minimal assumptions (`PSet.{0} : Type 1` + explicit `em`, zero `Classical.choice`/`propext`/`Quot.sound`). *(Its Rocq port is still WIP.)*
* **`Rocq4All`** is the only other completed set-model consistency proof in the list, parameterized over **`IZFU`** (intuitionistic ZF with universes, plus `EM`/`AC` variants) as a Rocq `Module Type` so nothing is postulated globally.
* **`domain-semantics-lean`**, **`lean-inductive-models`**, and **`rzk-lean-core`** are **not** ZFC-style consistency proofs: they tackle inversion/operational metatheory, inductive translation validation, and directed HoTT/Rzk checking respectively.
