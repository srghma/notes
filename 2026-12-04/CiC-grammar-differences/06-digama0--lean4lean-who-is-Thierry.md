### Who is Thierry?
**Thierry** refers to **Thierry Coquand**, a legendary computer scientist and one of the most influential figures in the history of type theory and proof assistants. He is:
- A co-inventor of the **Calculus of Constructions** (the foundational theory behind Coq).
- A key contributor to the development of **Coq**, **Agda**, and **Cubical Type Theory**.
- A professor at the University of Gothenburg, known for his deep work on the semantics and normalization of dependent type theories.

### What is the `Thierry.lean` file?
The file `Lean4Lean/Experimental/Thierry.lean` (and its successor `Thierry2.lean`) is an **experimental, partial formalization** of the semantic model from a specific paper co-authored by Thierry Coquand:

> **Paper:** *"An Adequacy Theorem for Dependent Type Theory"* by Thierry Coquand and Simon Huber (2018)
> **DOI:** [10.1007/s00224-018-9879-9](https://doi.org/10.1007/s00224-018-9879-9)

As the file's own docstring states:
> *"This might be useful for others, I just wanted to make sure I understood the monotonicity theorem right."*

#### What does the file do?
It is a **semantic sandbox** (not part of the main verified kernel) where the author (Mario Carneiro / `digama0`) worked through the domain-theoretic model from the paper to verify their own understanding. It contains:

1. **A Semantic Domain (`D`)**: A type equipped with a partial order (`≤`), a bottom element (`.bot`), and constructors for universes (`.U`), lambdas (`.lam`), and dependent products (`.pi`).
2. **A Simplified Syntax (`Expr`)**: A bare-bones term grammar (`bvar`, `lam`, `app`, `pi`, `U`) stripped of all Lean-specific elaboration details (no `fvar`, `mvar`, `let`, etc.).
3. **An Evaluation Function (`Expr.eval`)**: Maps syntactic `Expr` terms into the semantic domain `D` using a valuation environment (`ρ : Nat → D`).
4. **Logical Relations / Typing Judgments**: Inductive relations like `HasType` and `FinHasType` that relate syntactic terms to their semantic counterparts, aiming to prove properties like **monotonicity** (if a term is well-typed in a smaller environment, it remains well-typed in a larger one).

### Why is it in the `Experimental/` folder?
It is **not** used by the main `lean4lean` typechecker or its primary metatheory (`Theory/`). It exists purely as a scratchpad for exploring advanced metatheoretic ideas (like logical relations and adequacy proofs) that are much heavier than the core kernel verification. The author explicitly notes it was written to "make sure I understood the monotonicity theorem right."
