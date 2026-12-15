# An AI system verified

These rules add to `SKILL.md` where the system is an AI system, as `software-life-cycle` defines
one, and extend its verification beyond that of a traditional system. The rows on a model apply
where a machine learning model or a heuristic model of the system is verified; the rows on code
apply to every AI system.

## Preparing for verification

Outcomes served: approach defined.

| Step | What the agent does |
|---|---|
| Behaviour | Where a model is verified, you should verify it by its behaviour, by statistical methods: a model is built to approximate the desired behaviour rather than to follow it exactly, and its results are probabilistic |
| Data sets | Where a model is verified, you should verify it on verification data sets - its inputs with their desired results -, with a statistical evaluation of the correctness desired of it and of its robustness to change |
| Data source | Where a model is verified, you may take a verification data set from the training data of the same source, kept out of the training, or from another source; a set from another source tests better the ability of the model to generalise |
| Analysis | Where source code is verified, you should verify by code analysis the source code written for the AI system, the knowledge encoded in the code of a heuristic model included |
| Limits of analysis | Where a model is verified, you should verify by its behaviour rather than by code analysis the source code of a machine learning algorithm that is part of an existing library or platform, which cannot be analysed, and the parameters that set the behaviour of a machine learning model, whose correctness is hard to evaluate even where they are readable |
| Code quality | For an AI system, you should have its source code covered, as the code without AI is, by the regular checks of code quality - maintainability, testability, reuse -, such as reviews of the training scripts and unit tests of the data preparation code |

## Performing verification

Outcomes served: element verified, evidence provided.

| Step | What the agent does |
|---|---|
| Validation and test data | Where a model is verified, you should choose the best model among the candidate models on the validation data, and establish on the test data whether the chosen model works adequately and generalises |
