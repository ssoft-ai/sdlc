---
name: process-control-plan
description: Forms and keeps the process control plan - which processes are steered by their figures, what is charted, within which limits a value moves by chance only, what is done at a signal, and how a value is forecast from others -, such as control limits or a control chart for review time, build time, defect rate or delivery time, a baseline of how a process usually performs or a model that predicts defects or duration from past data, what it holds, its states, how it is checked, and an example. Use when a process is to be kept steady or under control by its figures; when it is asked whether a value is an outlier or ordinary, whether a way of working is stable or has changed, or what to expect from past data; when control limits are set, reset or passed; when processes are chosen for statistical control. Not for listing what a project measures, for the alarms of a running service, for reporting values, or for improving a process that is stable.
metadata:
  sdlc-refines: measurement
  sdlc-level: work-product
---

# Process control plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `measurement` for its work product, the process control plan - "the plan" below: how it is told from the values of a process whether it runs as it usually does, and what is done where it does not.
It takes the form the project keeps such rules in, such as a page beside a chart or a chapter of the measurement plan.
The process control limits, the quantitative analysis method, the process performance model and the list of the processes selected for it are parts of it.
The measurement plan, the measurement report, the process description and the improvement plan are other work products.
The terms and the tasks of `measurement` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `measurement` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan keeps a team from hunting a cause where there is only chance, and from taking for chance what has a cause.
It serves the outcomes measures defined, data collected and data analysed.
It is read by those who carry the process out, by whoever answers for it, and by those who plan by what it can do.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where a single process is watched, a page is enough.
In the answer to a question about a value, hold the measure, the data, the limits and what they say about it.
An element recorded elsewhere, such as the definition of a measure in the measurement plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the processes covered, the version of the plan or its date, its state, and who decides on it |
| Purpose | always | which question or goal the plan serves, and who decides what by it |
| Selection | always | by what it is told which processes and questions are worth steering by figures; the processes that came into question, those chosen, and why; and what improvement steering them can bring |
| Weight | always | how much the goal moves when the value of the process moves, and what this is known from |
| Measure | always | what is charted, with its unit, what a single value stands for, what is counted and what is left out, so that different people arrive at the same value; and where the values come from |
| Method | always | the chart or the other technique, why it suits the measure, the amount of data and the purpose, and what it takes for granted |
| Data | always | the values the limits rest on, their period and their number, and those left out, each with the reason |
| Limits | always | the centre, the upper and the lower limit, how they were worked out, from when they hold, and whether they are on trial |
| Target | something is wanted of the process | the value wanted, where it comes from, and whether the process reaches it as it runs now |
| Signals | always | by what one tells that a value is more than chance |
| Response | always | who looks at the chart and when; and, at a signal, who looks for the cause, within what time, what is done with it, and who is told |
| Causes found | there was a signal | each with its cause and where that came from, what was done, and the values since that show whether it has helped |
| Model | a value is forecast from others | what the forecast is for; the model, and why it suits this process; its measures, and the data it was made from; how far it was off when tried on other data; what it takes for granted, and for what it does not hold |
| Renewal | always | on what and by whom the limits, the centre and the model are worked out anew, and how it is looked at whether they still fit |
| Earlier limits | the limits were changed | the former ones with their time, and why they were changed |
| Readers and keeping | always | who gets the chart, the limits and the forecasts, and where they are kept with the values |

## States

Where the plan covers several values, each of them goes through the states by itself.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> OnTrial: Set the first limits
    OnTrial --> OnTrial: Respond
    OnTrial --> OnTrial: Reset
    OnTrial --> InForce: Confirm
    InForce --> InForce: Respond
    InForce --> OnTrial: Reset
    Draft --> Dropped: Drop
    OnTrial --> Ended: End
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    OnTrial: On trial
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and has no limits yet |
| On trial | has limits from few values or from a process not yet known to be stable; a signal is looked into, but no promise is made by them |
| In force | has limits of a stable process, and can be used for planning and promises |
| Dropped | was given up before it had limits, and is kept with the reason |
| Ended | is no longer watched, and is kept with its values |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is to be told whether a process is stable, or a value is to be forecast | a draft holding the elements known, the purpose and the selection first |
| Set the first limits | whoever answers for the process; the agent, who works them out and records the decision | the draft passes the checks below, and there are values enough for a trial | the first limits recorded as on trial, and those who carry the process out told what is watched and what is not judged by it |
| Respond | whoever Response names; the agent, who records it | a value gives a signal | the cause recorded, or that none was found; removed where it does harm and can come again, or kept where it does good; and the values after it looked at |
| Confirm | whoever answers for the process; the agent, who records the decision | there are values enough, and each signal among them has been looked into | the limits worked out without the values whose cause is known and removed, recorded with their date, and the readers told |
| Reset | the agent, on the decision of whoever answers for the process | the process was changed, or the values show that it runs otherwise for good | new limits on trial from the values since the change, the former ones kept, and those told who plan by them |
| Drop | the agent, on the decision that drops it | the values are too few, or nobody would act by them | the reason recorded |
| End | the agent, on the decision that ends it | the process is given up, or nobody acts by the chart any more | the chart taken down, the reason recorded, and those told who plan by it |

## Work

Do the work on the plan by the tasks of `measurement`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Few and near the goal | You should begin with a single process that comes often and moves a goal |
| Seen before worked out | Plot the values in the order of their time and look at them before you work out a limit |
| Like with like | Do not chart together work that goes in different ways, such as planned and urgent work |
| Limits from the process | Work out the limits from the values of the process, and never from what is wanted of it |
| Left out with a cause | Leave a value out of the limits only where its cause is known and has been removed |
| Enough values | Call limits from few values on trial; you should have about twenty before you rely on them |
| Chance is left alone | Do not explain, reward or blame a single value within the limits |
| Good signals too | Look for the cause of a signal on the good side as well |
| Stable and not good enough | Where a stable process does not reach its target, have the process improved, and do not look for the cause of a single value |
| No convenient limits | Reset limits only where the process has changed, never because they give signals |
| Work, not persons | Do not chart persons |
| Tried on other data | Try a model on data it was not made from before anyone relies on it |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Worked out again | Check the centre, the limits and the model by working them out from the data named |
| Every signal | Apply the signals to all values, and check that each one found has its cause recorded or said to be unknown |
| Would have told | Check with a case known from the past that the chart would have shown it |
| Someone acts | Check that whoever is to look at a signal knows of it and has the time |
| Limit is not a target | Check that no text takes a limit for what is wanted, or a target for a limit |
| Same measure | Check that the measure is the one the measurement plan holds, where it holds it |

## Relations

| Work product | Relation to the plan |
|---|---|
| the measurement plan | holds all that a project measures, and the values that call for action by an agreement or a goal |
| the measurement report | tells the values, with what they say to a question |
| the process description | describes the process that is watched, and the values expected of it |
| the improvement proposal; the improvement plan | change a process that is stable and not good enough |
| the problem report | carries a cause that is a fault to be corrected |
| the analysis report | holds a study behind a model or a cause, where there is one |
| the project plan; the capacity plan | can take a forecast from the model |
| the quality plan | sets goals the process is to reach |

## Example

Where you form the plan and the project sets no form of its own, read `references/example.md` and follow its form.
