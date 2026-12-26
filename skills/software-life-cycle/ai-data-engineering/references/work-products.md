# Work products of AI data engineering

The outcomes are those `references/process.md` names.
The holders of the source data, such as the owner of a data store or of a process that is recorded, stand outside the life cycle and are no processes.

## Inputs

| Work product | Outcomes it serves | Source |
|---|---|---|
| the system requirements specification: the requirements of the model and of its data, the protection of the data among them | data identified, personal data compliant | the system/software requirements definition process |
| the acquired knowledge | data identified, training data prepared, test data prepared | the knowledge acquisition process, for selecting and preparing the data of a machine learning model |
| the data set: the data acquired from a supplier, accepted | data identified | the acquisition process |
| the operational data: the data the system meets in operation | data identified, test data prepared | the operation process |
| the change request: new training data or a changed data preparation that a change of the environment or of the requirements calls for | training data prepared, test data prepared | the maintenance process |
| the validation log: the drift found in the model in use | training data prepared, test data prepared | the continuous validation process, for refreshing the data |
| the data set, the data set description | data identified, artifacts prepared, data deleted | this process, for those in force |
| the source data: the data of an existing data store, the data recorded from a running or a staged process | data identified, data prepared for analysis | the holders of the source data |

## Outputs

| Work product | Outcomes it serves | Receiver |
|---|---|---|
| the data requirements | data identified | the acquisition process, for acquiring the data the project does not hold |
| the data set: the data acquired and prepared, with their metadata | data identified, artifacts prepared | the knowledge acquisition process, for extracting knowledge from it; the information management process, for keeping the data sets for training and testing and the results of preparing them as managed information |
| the analysis report: what the analysis of the data shows | data prepared for analysis | the implementation process, for understanding the data in building the model; the knowledge acquisition process, for collecting and refining knowledge |
| the data set description | artifacts prepared | every process that uses or keeps the data set |
| the training data | training data prepared | the implementation process, for training the model; the maintenance process, for retraining it |
| the validation data | training data prepared | the implementation process, for tuning the hyperparameters of the model; the verification process, for choosing among the candidate models |
| the test data | test data prepared | the implementation process, for testing the model; the verification process, for establishing that the chosen model works and generalises; the validation process, for validating the system the model is part of; the maintenance process, for testing a retrained model; the continuous validation process, for monitoring data drift and concept drift |
| the configuration item: the data sets, their descriptions and the data preparation scripts | artifacts prepared | the configuration management process |
| the reusable object: a data set, a data preparation script | artifacts prepared | the knowledge management process, as a knowledge asset |
| the quality record: the results of the analysis of the data quality | data identified, training data prepared, test data prepared | the quality assurance process, which evaluates the data as products |
| the risk record: the risks the data raise, such as bias, data poisoning, security and personal data | data identified, personal data compliant | the risk management process |
