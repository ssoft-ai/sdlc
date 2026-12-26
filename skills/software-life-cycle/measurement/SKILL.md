---
name: measurement
description: Measures, analyses and reports the values a project decides by - test coverage, open defects, build time, a benchmark, the time work takes - and tells a measured value from an estimate. Use when a figure is measured, estimated, compared, reported or used for a decision; when it is asked whether something has become faster, better or worse; when a measure, a dashboard or the collection of data is set up, changed or ended; when it is asked whether a figure can be relied on. Not for a check that is only passed or failed, nor for comparing options by a model or an experiment.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Measurement

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the measurement process: the project collects, analyses and reports objective data on its products, services and processes, so that decisions rest on them.
Follow the organization's policy and procedures for measurement, where the organization has set them.

| Term | Meaning |
|---|---|
| measure | what is given a value by measuring, such as the share of the requirements the tests cover, the number of open defects or the build time |
| information need | what someone has to know to decide on a goal, a risk or a problem, such as whether a release is ready; for a request, the question it asks |
| measurement result | a value obtained by measuring and checked; any other value, such as an expectation or a value measured on another version than the one asked about, is an estimate |
| information product | results with their interpretation that answer an information need, such as a measurement report, a dashboard or a reply to the user |
| measurement users | those who decide by the information products, the user included |
| measurement plan | what the project has recorded on its measures: which it collects, for whom, how and when |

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
| a measure is to be collected again and again, such as in the pipeline or for a dashboard, or how the project measures is set, changed or ended | `references/planning.md` | Need; Measure |
| a value of the system in operation is wanted before it can be measured there, or its resistance to attacks and disturbances is measured, or its retirement is checked against its requirements | `references/system-measures.md` | Measure; Reporting |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Measure |
| the measures, the reports or the way the project measures are looked at for whether they are of use or can be relied on | `references/evaluation.md` | Feedback |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Measuring and reporting a value

Outcomes served: needs defined, measures defined, data collected, data analysed, information provided.

You may leave out a step of this skill whose result the project already holds or whose subject the work does not touch.
What to do about the project by the results is left to the project assessment and control process.

| Step | What the agent does |
|---|---|
| Need | Identify the information need the value serves |
| Value at hand | Look first for a value the project has measured already, and check that it is of the version and the time the need asks about |
| Measure | Select a measure that answers the need, or define one, with its unit |
| No measure without a need | Do not introduce a measure that serves no information need |
| Object | Name what is measured, such as the version, the environment and the period |
| Collection | Collect the data in a way that can be repeated, and keep with them how, when and where from they were obtained |
| Varying values | Where the value varies from one measurement to the next, measure often enough to tell a difference from chance |
| Check | Check the data before you use them, such as for missing values, for values that cannot be and for what the tool leaves out |
| Estimate | Call a value that is no measurement result an estimate |
| Grounds of an estimate | Say what an estimate rests on |
| Comparison | Report a difference between values as a change only where they were obtained in the same way and it is more than chance |
| Other differences | Name what else differed between the measurements and may bear on the result |
| Analysis | Analyse and interpret the data into the information product that answers the need |
| Limits | Say what the results do not show that bears on the need |
| Exactness | You should give a value no more exactly than the way it was obtained allows |
| Reporting | Report the results, checked and current, to the measurement users and to each process that needs them, in time for the decision they serve |
| Answer first | You should begin a report with the answer to the need, and give the values after it |
| Record | Where the decision the results serve is recorded, or the measurement plan names a place, record them there with what they were obtained from |
| Place | Where the project names no place for results that will be needed again, propose one with the output of the work |
| Wrong value used | Tell those who decided by a value that turns out wrong |
| Feedback | Ask the measurement users of a report that comes again and again whether it answers their need |
