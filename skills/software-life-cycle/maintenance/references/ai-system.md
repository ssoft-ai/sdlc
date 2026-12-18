# An AI system in maintenance

These rules add to `SKILL.md` where the system is an AI system, as `software-life-cycle` defines
one, and extend its maintenance to the continuous learning of its models. Monitoring the system is
part of maintenance; monitoring its models, which differs much from it, is the work of the
continuous validation process.

## Preparing for maintenance

Outcomes served: elements available, needs reported.

| Step | What the agent does |
|---|---|
| Model updates | Provide in the maintenance strategy for updating each model in use, so that it keeps the performance the continuous validation process tracks: by retraining, for a machine learning model, or by knowledge engineering, for a heuristic model |
| Continuous learning | Where a model in use is to keep adapting to the desired behaviour as it changes with the inputs and the outputs, have the model learn continuously from the operational data, as work of this process. This rule governs the rule of `SKILL.md` that makes a change of a system element only as work of the process of what it changes |
| Its forms | You may carry out the continuous learning by retraining the model automatically at regular intervals - at the period the decision putting the model into use sets, or, where it sets none, at a period you propose for a decision -, or, where its algorithm supports it, by incremental learning, rather than by retraining it now and then |
| Monitoring metrics | Assess how the performance of the AI system can be affected once it is in use, develop from the factors found the monitoring metrics, building on those already set for it, and pass them to the continuous validation process |
| Update factors | In developing the monitoring metrics, take into account the factors bearing on when a model is to be updated: the changes of the operational processes, the data changing over time, as data drift, the accuracy falling, as concept drift, and the time since the model was last updated or created |
| Monitoring attention | You should give the monitoring of the performance of the AI system in use particular attention, and provide for it in the maintenance procedures: once deployed, the system can behave unexpectedly, such as with bias or on unexpected inputs, and its procedures can reach wider than those of a traditional system |

## Performing maintenance

Outcomes served: elements available, needs reported, data recorded.

| Step | What the agent does |
|---|---|
| Deviations | Where a change request or a problem report rests on a validation log of the continuous validation process, base its analysis on the deviations the log records |
| Behaviour | You should not rest the analysis of a problem or the confirmation of a modification on the engineering documentation or on the versions of the configuration items alone: the behaviour of an AI system can be unstable and is not always explainable by them, and those versions do not always show it |
| Reverting | Where a model in use performs below its best because the operational data have changed or a bias has been found, you may revert it to a better earlier version, correct it, or make it more robust and resilient, and you may use an automated reverting for a quick resolution |
| Model update | Where a machine learning model is to be retrained, have it retrained on the training data the AI data engineering process passes for it |
| Retrained model | Where a machine learning model has been retrained, have it tested on the test data the AI data engineering process passes |
| Heuristic model | Where a heuristic model is to be updated, have it updated by the knowledge the knowledge acquisition process passes |
| Data changes | Where a change of the environment or of the requirements calls for new training data or a changed data preparation, pass a change request for them to the AI data engineering process |
| Improvements | Where the AI system improves its performance over time, maintain the quality of those improvements as work of the quality management process; tracking the trends of the volume of its use, for example, helps keep its quality in use |
