---
name: ai-data-engineering
description: Makes data usable for building and testing an AI model - collecting or selecting, labelling, exploring, checking the quality of, cleaning and transforming them into training, validation and test data sets, with their provenance and lineage recorded. Use when a data set to train, tune or test a machine learning model is collected, labelled, cleaned, augmented, split or refreshed; when features are engineered or encoded; when data are checked for gaps, errors, bias or poisoning; when personal or sensitive data enter the data or data are to be deleted. Not for eliciting the expertise of a domain, nor for training or tuning the model itself.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# AI data engineering

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the AI data engineering process of an AI system: data
are made usable for building and verifying its models. Carry out its tasks under the
organization's policy and procedures, where set.

Data are central to building a machine learning model, which is trained on them; for a heuristic
model they play a more secondary role in building it, supporting knowledge engineering. The
knowledge of the domain and of the problem is acquired by the knowledge acquisition process; the
implementation process trains, tunes and tests the model on the data this skill prepares, and the
verification process verifies it; data the project does not hold and would have collected
or ordered for it are acquired by the acquisition process.

| Term | For the data of an AI model |
|---|---|
| data set | a collection of data prepared for a use: training, validating or testing a model, or analysis |
| training data | the data a machine learning model is trained on |
| validation data | the data on which the hyperparameters of a machine learning model are tuned and the best of the candidate models is chosen |
| test data | the data that establish whether the chosen model works and generalises beyond its training data |
| feature | a variable, derived from the data, that the model takes as an input |
| data preparation | the operations on the data that give the result the model needs: extraction, merging, cleaning, filtering, correction, augmentation, transformation, encoding, the handling of missing values |
| data lineage | the metadata of where the data came from, what happened to them later and how they moved over time |
| data provenance | the metadata of the factors that influenced the data - persons and organizations, systems and processes -, keeping a documented history of the data and of their original origin |
| data poisoning | an attacker changing, deleting or adding data to influence the behaviour of the model undesirably |

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| desired output values are assigned to samples of the data, usually by people, or with a tool | `references/labelling.md` | Collection |
| the data include personal data or other sensitive data | `references/sensitive-data.md` | Collection; Filtering; Deletion |
| what the data represent changes over time - the relation between the inputs and the outputs of the model, the environment of the system or its requirements -, or a model in use is tested on new data | `references/changing-data.md` | Collection; Deletion |
| the model is a heuristic model | `references/heuristic-model.md` | Exploration |
| the data combine modalities, such as speech, images and sensor data | `references/multimodal-data.md` | any step |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Acquiring and selecting the data

Outcomes served: data identified, training data prepared, test data prepared.

| Step | What the agent does |
|---|---|
| Data required | Identify the data and the data sets the model requires, taking into account the requirements of the model and of its data, the protection of the data among them |
| Operational data | You should consider, from the start of this process, the operational data the system will meet: their availability, their fitness for the desired behaviour, the diversity of their features, and their consistency with the training and test data |
| Samples | Analyse samples of the data required before arranging their acquisition |
| Collection | Collect or select the data so that they form the combinations of inputs and outputs the model is to produce its outputs from, in the forms its inputs take: structured data, text, sound, images, sensor data or another form |
| Ways of collecting | You may collect the data from an existing data store, by recording a running process, or by recording a process staged to create examples of the events the model is to handle |
| Acquisition | Arrange the acquisition of the data required: collect them within the project, or pass the data the project does not hold to the acquisition process |
| Test data source | You should take the test data from a source or a process other than that of the training data, so that the tests show whether the model generalises beyond its training data rather than relying on a feature particular to their common source |

## Exploring the data

Outcomes served: data identified, data prepared for analysis.

| Step | What the agent does |
|---|---|
| Preparing for analysis | Prepare data for manual analysis, so that it gives a deeper understanding of the data in support of this process and of the building of the model |
| Exploration | Analyse and explore the data to understand the domain, the problem and the questions the data raise |
| New needs | Take into the work of this process the other data and the other processing that the exploration shows a machine learning model needs |
| Analysis results | Record the data analysis results and pass them to the implementation process, which builds the model, and pass them, with the data sets they analyse, to the knowledge acquisition process, which can draw on them in collecting and refining knowledge |

## Analysing the quality of the data

Outcomes served: data identified, training data prepared, test data prepared.

| Step | What the agent does |
|---|---|
| Assessment | Assess the quality problems of the data, to guide their selection, cleaning and correction |
| Quantity and error | Use data in a quantity sufficient for the model, with an error within acceptable limits |
| Completeness | Use data complete enough - heterogeneous and diverse - to represent adequately the operational data the model is expected to meet |
| Distribution | You should give the training data the balance - the distribution - the model is expected to meet in operation |
| Edge cases | Take into account in the training data the specific edge cases the model is expected to meet |
| Bias | Control the bias of the data, from subjective decisions among other causes, by checking that the desired behaviour is balanced with respect to the social attributes on which the requirements prohibit discrimination, such as sex and ethnicity |
| Equivalent elements | Do not take the removal of those attributes from the data as controlling the bias, since the inputs can still carry elements effectively equivalent to them |
| Poisoning | Include in the analysis of the data quality the risk of data poisoning |
| Ongoing analysis | You should keep analysing the quality of the data over their life, since new quality problems can arise over time |
| Automated checks | You should automate the checks and the verification of the data quality, so that the automation also documents the checks the data need |
| Quality record | You should pass the results of the analysis of the data quality to the quality assurance process, which evaluates the data as products |
| Risks | You should pass the risks the data raise - bias, data poisoning, security and personal data - to the risk management process |

## Preparing the data

Outcomes served: training data prepared, test data prepared, automated processes identified.

| Step | What the agent does |
|---|---|
| Preparation | Prepare the data by the operations of data preparation the model needs, so as to create the features it takes as inputs |
| Feature engineering | Select, describe and optimise the features for use in the model, by domain knowledge, by data analysis or by experiments with sets of features |
| Selection by the model | Where the type of the model includes the optimisation of feature selection, you may leave the selection of features to the model |
| Fewer features | You should keep the features as few as the model allows, since fewer features make training easier, lower the risks from errors in the data and reduce the effort of this process |
| Filtering | Remove by filtering the data useless for building or verifying the model, such as outliers where they mislead it; the data excessive in volume, where a sample of them suffices; and the harmful data, which introduce an undesired bias or discrimination |
| Augmentation | You may augment the data - derive further samples by transforming existing ones - to increase their volume for a better model or for more tests |
| Conversion | Convert the data and encode the features to meet the criteria the model sets for its inputs, such as a variable admitting only a fixed set of values |
| Generated metadata | You may adapt generative AI methods to create the metadata supporting the model automatically, by finding patterns in the operational data |
| Repeatable preparation | You should build the data preparation as a reusable automated process rather than as manual steps and ad hoc code, which are hard to repeat |
| Testing the preparation | You should test the data preparation, automatically where it is automated, given its complexity and its exploratory nature |
| Automated processes | Where automated processes extract, transform or load the data, identify those processes |
| Passing on | Make the training data and, where the model needs them, the validation data available to a machine learning model in the format it takes, and pass them and the test data to the processes building and verifying the model: the training, validation and test data to the implementation process; the validation and test data to the verification process; the test data to the validation process |

## Recording the provenance and the history of the data

Outcomes served: artifacts prepared.

| Step | What the agent does |
|---|---|
| Artifacts | Prepare the artifacts, metadata among them, that trace, document and support the data and the automated processes, their configuration management included |
| Provenance | Record the provenance of the data: their origin, their owner, the grounds for creating and collecting them, and the factors that influenced them, so that a problem with the data or a need to update them can be traced to it |
| Lineage | Record the lineage of the data: how they were processed and stored, what happened to them later and how they moved over time, so that a change of the data through processing can be followed and the root cause of an error in the data analysis, or in a version of the product, traced to the source data |
| Configuration | Pass the data sets, the data preparation scripts and their metadata to the configuration management process as configuration items |
| Managed information | You should keep the data sets for training and testing, and the results of preparing them, as information the information management process manages |
| Knowledge assets | You may offer the data sets and the data preparation scripts to the knowledge management process as knowledge assets |

## Deleting the data

Outcomes served: data deleted.

| Step | What the agent does |
|---|---|
| Deletion | Delete the data in time: once neither a use of the project - keeping them to revert to an earlier version of the model among such uses - nor a rule binding them requires keeping them, and no later than the date a rule binding them sets for their deletion |
