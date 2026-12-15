# An AI system in operation

These rules add to `SKILL.md` where the system is an AI system, as `software-life-cycle` defines
one, and extend its operation beyond that of a traditional system.

## Preparing for operation

Outcomes served: constraints identified, enabling systems available, services delivered,
performance monitored.

| Step | What the agent does |
|---|---|
| Updates provided | Provide in the operation strategy for updating the models in use - by retraining, or by knowledge engineering - and for monitoring continuously the metrics set for the use of the AI system |
| Computing resources | Take into account, in the operation strategy and in applying the resources, the computing power, the memory and the energy the AI system can consume, in training a machine learning model above all, and the specialised hardware it can need, such as graphics processors |
| Their cost | Where a decision is to be taken on how often a model is trained, on its algorithm or on using machine learning at all, name to it the cost and the carbon footprint of those resources |
| Running mode | Take into account, in the operation strategy and in monitoring, whether each model runs in batch mode or continuously, by whether the system needs the model working at all times, and that a model running continuously usually bears stricter requirements of performance efficiency |
| Operational data | You should consider, from the early stages of the life cycle, the Concept stage included, the operational data of the AI system: their availability, their fitness for the desired behaviour, the diversity of their features, and the consistency of the training, test and operational data, kept as independent sets where that is needed |
| Their use | You should carry these considerations, as each fits, into the functional and technical specifications, the user documentation, the user specifications or the metrics of the operational data |
| Separate deployment | Where a model is replaced more often than the rest of the system, such as after its retraining, identify its deployment apart from the rest of the system as an operation constraint |
| Runtime needs | Where the requirements of the runtime environment call for it, you may identify the deployment of a model apart from the rest of the system as an operation constraint |

## Performing operation

Outcomes served: services delivered, performance monitored.

| Step | What the agent does |
|---|---|
| Model run | Where the development environment of a model differs from its runtime environment, such as for an embedded system or a model developed in an emulator on a personal computer, take into account in operating and monitoring the system that the model run can differ from the model developed |
| Monitoring metrics | Assess how the performance of the AI system can be affected in operation, develop from the factors found the monitoring metrics, building on those already set for it, and pass them to the continuous validation process |
| Update factors | In developing the monitoring metrics, take into account the factors bearing on when a model is to be updated: the changes of the operational processes, the data changing over time, as data drift, the accuracy falling, as concept drift, and the time since the model was last updated or created |
| Monitoring attention | You should give the monitoring of its performance particular attention: in operation, the system can behave unexpectedly, such as with bias or on unexpected inputs, and its monitoring procedures can reach wider than those of a traditional system |
| Operational data passed | Pass the operational data - the data the system meets in operation and the outputs its models give on them - to the AI data engineering process, for collecting data and checking their consistency with the training and test data, and to the continuous validation process, for monitoring data drift and concept drift |
| Improvements | Where the AI system improves its performance over time, maintain the quality of those improvements as work of the quality management process; tracking the trends of the volume of its use, for example, helps keep its quality in use |
