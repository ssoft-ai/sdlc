---
name: continuous-validation
description: Checks whether an AI model in use still works as it should - whether its inputs have drifted from the data it was made with, whether its answers get worse - and has something done where it does not. Use when it is asked whether a deployed model, a model behind an API included, is still good; when drift, falling accuracy or strange answers are met in use; when the monitoring of a model, its limits or its frequency is set up; when it is asked whether to retrain it; when guardrails, a switch to a safe model or an automatic rollback is considered. Not for testing a model before it is put into use, for retraining it, nor for keeping the service it runs in going.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Continuous validation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the continuous validation process of an AI system: its models are watched in use, so that they keep working as they should although the data they meet and the behaviour wanted of them change.
Follow the organization's policy and procedures for this process, where the organization has set them.
You may leave out a step of this skill whose result the project already holds or whose subject the work does not touch.

| Term | Meaning |
|---|---|
| model in use | a model that serves its users, one of another provider that the system calls included |
| validation | a check of the model in use, one made for a single request included |
| monitoring metric | a measure of the model in use, chosen by what can make the model worse |
| deviation | a departure of what is watched from what it is compared with or from what the project requires of it |
| validation log | what the project has recorded on its validations |

Leave these to another process:

| Act | Process |
|---|---|
| a model is tested before it is put into use | verification; validation |
| the service a model runs in is watched and kept going | operation |
| a model is retrained, corrected or set back to an earlier version | maintenance |
| test data are brought up to date | AI data engineering |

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
| the model learns in use by itself, such as by retraining every night, with nobody deciding on each change | `references/automatic-learning.md` | Response |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Setting up the validation

Outcomes served: results logged.

| Step | What the agent does |
|---|---|
| Requirements | Where the project has requirements or plans for the validation, set it up by them |
| What is watched | Settle what is watched: the inputs of the model, its performance or its outputs, and whatever else can be expected to change over time, such as its execution time, its transparency or its fairness |
| Metrics | Settle the monitoring metrics, beginning with those the project has developed for the model already |
| Limits | Settle for each metric from which value on a deviation is significant |
| Compared with | Where the data the model was trained on are not at hand, such as for the model of another provider, keep inputs and outputs from a time when it worked well to compare with |
| Frequency | Settle how often the model is validated, by how fast its surroundings change and what a wrong answer costs |
| Response | Where the project has not defined what is done at a deviation, propose it, such as guardrails that bound the outputs or a safe model to switch to |
| Record | Record what is settled in the measurement plan |

## Validating the model

Outcomes served: results logged.

| Step | What the agent does |
|---|---|
| Data drift | Check whether the inputs the model receives deviate from the data it was trained on or, where these are not at hand, from the inputs kept to compare with |
| Concept drift | Measure the performance of the model on updated test data, or look for anomalies in its outputs or in their distribution, such as by comparing recent outputs with earlier ones |
| Other values | Check whatever else is watched |
| Validation log | Record each validation in the validation log, one without a deviation included |
| Its content | State in it when the validation ran, the version of the model, the data and the metrics checked, the values obtained and the deviations found |
| Passing on | Pass the log to the maintenance and the quality assurance processes and, where the data have drifted, to the AI data engineering process |

## Acting on a deviation

Outcomes served: results logged, maintenance decision enabled.

| Step | What the agent does |
|---|---|
| Significance | Judge by the monitoring metrics whether the deviation is significant |
| Guardrails | Where it is significant and guardrails are defined for the model, have them applied |
| Safe model | Where it is significant and no guardrails are defined, have the system switched to the safe model defined for the case |
| Neither | Where it is significant and neither is defined, present to the user what can be done until the model is right again |
| Cause | Find out whether the deviation comes from drift or from something else, such as faulty data or a failure of the system |
| Other problem | Where it comes from something else, pass a problem report to the quality assurance and the maintenance processes |
| Proposal | Where a significant deviation comes from drift, propose to update the model, such as by retraining it, by having it learn continuously or by new knowledge for its rules |
| What to weigh | You should weigh in the proposal how the work the model serves has changed, how far the data have drifted, how much accuracy is lost and how long ago the model was made or last updated |
| Decision | Where the update is not decided already, such as by a criterion set when the model was put into use, present the values the proposal rests on, or those that make an update needless, to the user, or to whoever decides on the model, for the decision |
| Change request | Where the update is decided, pass a change request for it, with the validation log, to the maintenance process |
| Outcome | Record in the validation log what was done and decided about the deviation |
