---
name: continuous-validation
description: Monitors an AI model in production - its input data against the data it was trained on, its performance on updated test data, its outputs and the other indicators set to change over time -, logs every validation and decides on retraining when the model deviates. Use when data drift or concept drift of a deployed model is checked; when the monitoring of a model in use, its metrics or its frequency is set up; when a deviation calls for a retraining decision, guardrails, a fallback to a safe model or a rollback of a model that learns by itself. Not for testing a model before its deployment, nor for keeping the service running.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Continuous validation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the continuous validation process of an AI system: its
models are monitored to keep performing satisfactorily over time, and their performance is shown.
Carry out its tasks under the organization's policy and procedures, where set.

A model is meant to model a desired behaviour, which can change over time, as can the operational
data the model meets; data drift and concept drift are therefore measured and monitored on test
data. The process extends the quality assurance process to a model in use. Monitoring a model
differs from monitoring the system in operation, which the operation process does; the model is
tested before its deployment by the verification process, and updated by the maintenance process;
the monitoring metrics this skill measures by are developed by the transition process, the
validation process, the operation process and the maintenance process.

| Term | For a model in use |
|---|---|
| validation | a check of the model in use, at the frequency of validation, by the tasks of Monitoring the model |
| validation log | the record of the validations: when each ran, the data and the indicators it checked, the measures obtained and the deviations found |
| monitoring metrics | the measures of the model in use, developed from the factors found to affect its performance in operation |
| deviation | a departure of the input data, the performance, the outputs or another monitored indicator of the model from what the monitoring metrics accept |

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
| guardrails bounding the outputs of the model, or a safe alternative model, are defined for it | `references/guardrails.md` | Decision |
| the system learns continuously and automatically, without human involvement | `references/automatic-learning.md` | Requirements |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Setting up the validation

Outcomes served: results logged.

| Step | What the agent does |
|---|---|
| Plan | Where the project plans provide for setting up continuous validation, set it up as they provide |
| Requirements | Set up the validation to meet the requirements for continuous validation that the system requirements set |
| Indicators | Identify, from the system requirements, the indicators and characteristics of the model expected to change over time, such as its execution time, its transparency and its fairness |
| Metrics | Measure the model by the monitoring metrics developed for it |
| Frequency | Determine the frequency of validation |

## Monitoring the model

Outcomes served: results logged, maintenance decision enabled.

| Step | What the agent does |
|---|---|
| Data drift | Monitor data drift by checking the input data the model receives in operation, and the updated test data that stand for them, against the data it was trained on, kept with the model under configuration management, to establish whether they deviate from them |
| Concept drift | Monitor concept drift by measuring the performance of the model on the updated test data the AI data engineering process passes, or by detecting anomalies in the output values of the model or in their distribution, such as by comparing its recent outputs with earlier ones |
| Other indicators | Monitor the other indicators and characteristics identified as expected to change over time |
| Log | Document the results of every validation in the validation log |
| Passing on | Pass the validation log to the processes acting on it: the maintenance process, which updates the model; the quality assurance process, which evaluates the quality of a model in use; the AI data engineering process, which refreshes the data where drift is found |

## Acting on deviations

Outcomes served: maintenance decision enabled.

An update of the model that this skill calls for starts as `software-life-cycle` states for
retraining or updating a model in use.

| Step | What the agent does |
|---|---|
| Other problems | Where a deviation points to a problem other than drift, such as a problem of the data quality or a failure of the system, pass a problem report of it to the quality assurance process, for problem resolution, and to the maintenance process |
| Decision | Where a validation finds a deviation, decide, by the monitoring metrics, whether the deviation is significant and whether to carry out maintenance of the model |
| Timing | In deciding on maintaining the model, you should weigh the changes of the operational processes the model serves, the data drift and the loss of accuracy detected, and the time since the model was last updated or, where it never was, created |
| Significant deviation | Where the decision finds a deviation significant, pass to the maintenance process a change request for updating the model - retraining it or having it learn continuously, for a machine learning model; updating it by knowledge engineering, for a heuristic model -, with the validation log it rests on |
