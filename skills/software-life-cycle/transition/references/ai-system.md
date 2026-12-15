# An AI system brought into operation

These rules add to `SKILL.md` where the system is an AI system, as `software-life-cycle` defines
one, and refine its tasks for that system.

## Preparing for transition

Outcomes served: installed and capable, ready for operation.

| Step | What the agent does |
|---|---|
| Deployment format | You should take into account, in the transition strategy and the installation, that the operational requirements can have a model deployed in a format other than the one it was developed in |
| Updates provided | Provide in the transition strategy, and in the installation and servicing plan, for updating the models in use - by retraining, or by knowledge engineering - and for monitoring continuously the metrics set for the use of the AI system |

## Performing transition

Outcomes served: installed and capable, ready for operation.

| Step | What the agent does |
|---|---|
| System and model | You should take into account, in delivering, installing and tracing the system, that the AI system using a model often differs from the model itself, a configuration or a set of parameters such as the weights of a neural network |
| Monitoring metrics | Before the AI system is commissioned, assess how its performance can be affected once it is in operation, develop from the factors found the monitoring metrics, and pass them to the continuous validation process |
| Monitoring attention | You should give the monitoring of its performance particular attention: once deployed, the system can behave unexpectedly, such as with bias or on unexpected inputs, and its monitoring procedures can reach wider than those of a traditional system |
| Update factors | You should count among the factors bearing on when a model is to be updated the changes of the operational processes, the data changing over time, as data drift, the accuracy falling, as concept drift, and the time since the model was last updated or created |
| Improvements | Where the AI system improves its performance over time, maintain the quality of those improvements as work of the quality management process; tracking the trends of the volume of its use, for example, helps keep its quality in use |
