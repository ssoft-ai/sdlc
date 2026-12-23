---
name: measurement
description: Measures, analyses and reports the values a project decides on - test coverage, open defects, build time, a benchmark - naming an unmeasured one an estimate. Use when a figure is measured, estimated, reported or used for a decision rather than a check passed or failed; when a measure, a dashboard or data collection in the pipeline or tracker is set up or changed.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Measurement

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the measurement process: the project collects, analyses
and reports objective data and information on its products, services and processes, to support
effective management and to demonstrate their quality. Follow the organization's
policy and procedures for measurement, where the organization has set them.

| Term | For a value measured and reported in the work |
|---|---|
| measure | a variable measurement assigns a value to: the share of the requirements the tests cover, the number of open defects, the build time |
| information need | the information needed to manage a goal, a risk or a problem, such as whether a release is ready; for a request, the question it asks |
| information product | indicators with their interpretation that answer an information need: a report, a display of indicators, a summary in a reply to the user |
| measurement user | whoever takes decisions by the information products, takes part in technical and management reviews, or improves products and processes: the user, the maintainers, the processes that decide on the results |
| measurement result | a value obtained by measurement under a measure and checked; a value obtained otherwise - an expectation, a value measured on another state of the object than the one the need asks about - is an estimate |
| measurement strategy | what the project has recorded - the measures it collects, how and when, such as in its enabling systems |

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
| measurement is planned or set up - needs, measures, resources, collection by the enabling systems -, or the project has recorded no measurement strategy | `references/planning.md` | Need; Measure |
| the system's capabilities, effectiveness or resilience are measured or forecast, or its retirement is checked against its requirements and constraints | `references/system-measures.md` | Measure; Reporting |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Need; Measure |
| the information products or the measurement activities are evaluated, or an improvement to measurement is found | `references/evaluation.md` | Feedback |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Measuring and reporting a value

Outcomes served: needs defined, measures defined, data collected, data analysed, information
provided.

The common situation is a value measured and reported in the work - "what is the test coverage of
this change?".

| Step | What the agent does |
|---|---|
| Need | Identify the information need a measurement serves |
| Measure | Select a measure that satisfies the need, or develop one, and record it with its unit and the information need it serves wherever the results are recorded |
| No measure without a need | Do not introduce a measure that serves no information need |
| Collection | Collect, store and check the data with the context needed to check, understand and evaluate them - when, where from and how each value was obtained |
| Estimate | Call a value not obtained by measurement under a measure, or not checked, an estimate |
| Grounds of an estimate | Say what an estimate rests on |
| Analysis | Analyse and interpret the data and develop the information product that answers the need |
| Reporting | Record the results and communicate them to the measurement users, a reply to the user included |
| Place of the record | You should propose a place for the results where the project names none |
| Availability | Make accurate and current information products available to the decision-making and communication processes that need them |
| Timing and form | You should communicate the results in time and in a form fit for the decision - corrective actions, risk management, improvements |
| Feedback | Gather feedback on the suitability of the information products for their intended use; for a reply, the user's answer to it is that feedback |

The recommendations for the project that follow from the results are left to project assessment and
control.
