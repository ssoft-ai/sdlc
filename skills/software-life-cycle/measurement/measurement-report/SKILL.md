---
name: measurement-report
description: Forms and keeps the measurement report - the values measured for a product, a service, a process or a project, how they were obtained, what they are compared with and what they say -, such as the figures of a month or a quarter, a page or a dashboard on test coverage, defects, build time, lead time or costs, a report on the performance of a process, a comparison with the figures of others, a data file of measurements or the answer to how much, how fast or how often, what it holds, its states, how it is checked, and an example. Use when measured values are recorded, evaluated, shown, reported, compared or corrected; when it is asked what the figures say or whether a value got better. Not for choosing what is measured, for how many bugs are open and which ones matter, for judging whether a change of the way of working has helped, for a study made to answer a technical question, for telling a customer how a service did, for the checks of an AI model in use, or for the state of a project against its plan.
metadata:
  sdlc-refines: measurement
  sdlc-level: work-product
---

# Measurement report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `measurement` for its work product, the measurement report - "the report" below: values obtained by measuring, with what is needed to read them.
It takes the form its readers use, such as a page, a dashboard, a comment in the tracker or the file a job writes the values to.
The measures and the data `measurement` names by what they are about, such as the process measure, the field measure or the customer satisfaction data, are the values it holds.
The process performance data and the process performance report, which tell how a process did against what is expected of it, and the benchmarking data, which set values beside earlier ones, aims or those of others, are forms of it.
The measurement plan, the service report, the progress report, the analysis report and the process control plan are other work products.
The terms and the tasks of `measurement` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `measurement` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets those who decide use a value without having to ask what it means or whether it is right.
It serves the outcomes data collected, data analysed and information provided.
It is read by those who asked for the values, by the processes that decide by them, and by whoever compares with them later.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In the answer to a question, hold the answer, the values, how they were obtained and what they do not show.
In a file or a store of values, hold the elements from Identification to Values, and Gaps and Keeping.
What the measurement plan states already, such as how a value is worked out, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was measured, the period or the day, the date, who obtained the values, and, for a report that is kept, its state |
| Question | the values are given to someone | what they are to answer, for whom, which goal or decision it concerns, and what is decided by it |
| Object | always | the version, the environment, the part of the work or the people the values come from, and what is left out |
| Measures | always | each measure with its unit, how its value is obtained and worked out, and by which tool |
| Values | always | each value with the time it belongs to, how many cases it rests on, and, where it varies, how far; an estimate named as such |
| Gaps | a value is missing, was left out or is known to be wrong | which, why, and what this does to the rest |
| Answer | the values are given to someone | in the first lines, what they say to each question |
| Targets | something is expected of the value | what is expected and where this comes from, such as a plan, an agreement or a requirement, and whether it was reached |
| Comparison | a value is set beside another, such as an earlier one or one of others | what it is compared with, where that comes from, whether both were obtained in the same way, and what else was different |
| Reading | the values are given to someone | what a high and a low value mean, how the values move, what explains that and what is only supposed |
| Limits | something weakens the values, or an assumption was made | what, and what cannot be concluded because of it |
| Of a product | the quality of a product is measured | the values that show it, such as on what the product does, on what it runs, how reliable it is and how it does with its users |
| Of a service in use | a service or a system in operation is measured | the values that show how it does against the level expected, such as the time it was there out of the time planned, the time of an answer or a job, how much it gets done in a given time, the load beside the capacity, failures, defects, its upkeep, how far it does what its customers asked for, the complaints and calls of its users, and the time its support takes |
| Of a process | a way of working is measured | the values that show how it does, such as the number and the size of its results, how far it was followed, the time and the work it took, the faults it left, how far its results met what was asked of them; and, where it was changed, the values before and after |
| Of a project | a project is measured | the values that show it beside its plan, such as the work planned and done, the time, the people and the money used, what was spent for what is finished, and the quality of the work and of the product |
| Of the satisfaction of customers | it is measured | how satisfied they are and with what, and where each statement comes from, such as a survey, a conversation, a meeting or what they do in use |
| What follows | a value calls for something to be done | what, such as to correct, to prevent or to improve something, and who decides on it |
| Keeping | always | where the values and the data behind them are, and for how long |
| Corrections | the report was corrected after its issue | what, when, why, and what it changes |

## States

A page or a store that takes in new values by itself is issued when it is first given to its readers, and stays issued while it is kept up.

```mermaid
stateDiagram-v2
    [*] --> Collecting: Begin
    Collecting --> Draft: Evaluate
    Draft --> Collecting: Measure again
    Draft --> Issued: Issue
    Issued --> Issued: Correct
    Issued --> Withdrawn: Withdraw
    Issued --> Ended: End
    Collecting --> Dropped: Drop
    Draft --> Dropped: Drop
    Issued --> [*]
    Withdrawn --> [*]
    Ended --> [*]
    Dropped --> [*]
```

| State | The report |
|---|---|
| Collecting | takes in the values, and nothing is concluded from them yet |
| Draft | is being evaluated and written |
| Issued | is with its readers, who may decide by it |
| Withdrawn | holds values that are wrong and cannot be put right, and is kept with a word on that |
| Ended | takes in no more values, and is kept for comparison as long as Keeping says |
| Dropped | was given up, as nobody needs the values any more |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent, or the tool that collects | the measurement plan says so, or a value is asked for | the measure, the object and the period settled, and the first value taken |
| Evaluate | the agent | the period is over, or there are values enough to answer | the values checked, compared and read, and the gaps named |
| Measure again | the agent | the check shows that values are wrong, or that they are too few to answer | what was wrong corrected in the collection, and the values that are left out named with the reason |
| Issue | the agent | the draft passes the checks below | the report with those who asked and with those who act on a limit that was passed, in time for the decision |
| Correct | the agent | a value or its reading is found wrong and can be put right | the correction noted, and those who have used the value told what it changes |
| Withdraw | the agent | the values are found wrong and cannot be put right | the reason on the report, and those who have used the values told not to rely on them |
| End | the agent, on the decision that ends the collection | the collection ends, or another measure takes its place | the day and the reason recorded, and its readers told |
| Drop | whoever asked for the values; the agent, who records it | the question no longer matters | the reason recorded, and what was collected kept or deleted |

## Work

Do the work on the report by the tasks of `measurement`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Settled beforehand | Settle the period, the object and what is left out before you see the values; where one of them is changed later, say so |
| Share of what | Give with a share the number it is a share of |
| No smooth picture | Say how far the values spread where a mean would hide it, such as with the slowest cases of a time of answer |
| Same from time to time | Give a value in each report by the same measure, and begin a new row where the measure has changed |
| No value is told as none | Where a value is missing, say so; do not put zero or the value before in its place |
| Missed as plainly as met | Tell a target missed as plainly as one reached |
| Shown over the time | You should show values that belong to a longer time as a line, with the target and what happened in between |
| Figures of the work, not of persons | Leave out who did what, where the question does not need it |
| Those of others | Take a value of others only with where it comes from and how it was obtained, and say where this is not known |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Worked out again | Check a value of each measure by working it out from the data |
| By the definition | Check that each measure was taken as the measurement plan or the report says |
| Adds up | Check that the parts give the whole, that the periods do not overlap, and that each unit is right |
| Each question answered | Check that each question has its answer, or a word on why the values do not give it |
| Read as they are | Check that each statement on the values follows from them, and that a cause is named as shown or as supposed |
| Can be found again | Check that someone else could obtain the values from what the report refers to |

## Relations

| Work product | Relation to the report |
|---|---|
| the measurement plan | says what is measured again and again, how and for whom, and which value calls for action |
| the process control plan | tells by limits worked out from the values of a process whether a value is more than chance |
| the analysis report | answers a technical question by a study made for it, and may rest on values of the report |
| the service report; the progress report | tell a customer how a service did, or how a project stands, by values of the report |
| the process improvement report; the process assessment report; the evaluation report | judge a way of working or a product, by values of the report among others |
| the customer satisfaction survey | asks the questions whose answers are values of the report |
| the risk record | holds the likelihood and the effect of a risk |
| the problem report | carries a fault the values have shown |

## Example

Where you form a report that is kept or a store of values, and the project sets no form of its own, read `references/example.md` and follow its form.
