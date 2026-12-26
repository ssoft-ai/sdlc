# Work products of continuous validation

The outcomes are those `references/process.md` names.

## Inputs

| Work product | Outcomes it serves | Source |
|---|---|---|
| the system requirements specification: the requirements for continuous validation, the indicators and characteristics of the model expected to change over time, the response to unexpected behaviour, such as guardrails or a safe alternative model, where defined | results logged, maintenance decision enabled | the system/software requirements definition process |
| the project plan: the setting up of continuous validation | results logged | the project planning process |
| the monitoring metrics: the measures of the model in use, developed from the factors found to affect its performance in operation | results logged, maintenance decision enabled | the transition process; the validation process; the operation process; the maintenance process |
| the operational data: the input data the model receives and the outputs it gives in operation | results logged | the operation process |
| the configuration item: the model, its earlier versions and the data it was trained on | results logged | the configuration management process |
| the test data: the new and updated test data | results logged | the AI data engineering process |
| the AI model description | results logged | the implementation process, for the results of the test and the known limits |
| the measurement plan: what is watched of a model in use, how often and by which limits | results logged, maintenance decision enabled | this process, for what it has settled |
| the validation log | results logged, maintenance decision enabled | this process, for the validations before |

## Outputs

| Work product | Outcomes it serves | Receiver |
|---|---|---|
| the measurement plan: what is watched of a model in use, how often and by which limits | results logged | the measurement process; this process |
| the validation log | results logged, maintenance decision enabled | the maintenance process, for updating the model; the quality assurance process, for evaluating the quality of a model in use; the AI data engineering process, for refreshing the data where drift is found |
| the change request: an update of the model decided because of a significant deviation | maintenance decision enabled | the maintenance process |
| the problem report: a problem other than drift that a deviation points to, such as of the data quality or a failure of the system | maintenance decision enabled | the quality assurance process, for problem resolution; the maintenance process |
