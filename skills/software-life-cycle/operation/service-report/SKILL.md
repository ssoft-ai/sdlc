---
name: service-report
description: Forms and keeps the service report - how well a running service did in a period against what was agreed or aimed at, what disturbed it, what changed and what comes next -, such as a monthly report to a customer, a report on a service level or a summary for the management, what it holds, its states, how it is checked, and an example. Use when it is to be told how a service did in a month, a quarter or after a large change, whether an agreed level was kept, or how the trend is; when such a report is set up, corrected or answered. Not for a particular incident, the state of a project, what users think of the service, nor for watching the service now.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Service report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the service report - "the report" below: the performance of a service in a period, or around an event or a change, set against its targets.
It takes the form its receivers need, such as a page, a message or a document an agreement prescribes.
An answer to a question takes the rules below without becoming an output of the project.
The incident report, the progress report, the evaluation report, the service level measure and the customer satisfaction survey are other work products.
The terms and the tasks of `operation` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets those who rely on the service see whether they got what was agreed, and lets those who run it see where it is heading.
It serves the outcomes performance monitored and customer supported.
It is read by the acquirer, by the customers, by those who answer for the service and by the quality management process.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In the answer to a question, hold only what the question needs.
An element recorded elsewhere, such as in an incident report, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the service, and the period, or the event or the change that gave rise to the report; and, for a report that is kept, who issued it, who contributed to it, when and to whom it was issued |
| Conclusion | always | in the first lines, whether the targets were met or, where none is set, how the service did, and what the reader has to know or decide |
| Results | always | for each target, the target, the value reached, whether it was met, and how the value is measured; where none is set, the values that show how the service did, and that no target is set |
| Trend | earlier periods can be compared | the values of those periods, by the same measure |
| Workload | the results depend on the use of the service, or a load was planned or a limit agreed for it | how much the service was used and how that changes with the time, such as by the season, against the load planned and the limit agreed where there are such, and the load planned next |
| Capacity | the service or a part of it can come near what it is able to carry, and the reader decides on that or has to prepare for it | what the service and each such part can carry, against the use it had, at its peak and in an exceptional event too |
| Costs | the reader answers for the costs of the service | the costs of the period |
| Events | something disturbed the service or changed it | each, with its effect, its cause and what was done, or with its report |
| Missed targets | a target was not met | each, with why, what is done about it, and what the agreement provides for it where it provides something |
| Requests and complaints | customers turn to the support | how many there were, how they were answered against what was promised, and what they were about |
| Satisfaction | it was asked in the period | the result, with a reference to how it was asked |
| Improvements | the service was improved, or an earlier report announced it | what was done, and what became of what was announced |
| Outlook | something is expected that the reader should know of, such as a change, an interruption or a limit reached | each, with when it comes, what is done about it, the options where one is still to be chosen, and what the reader has to do |
| Not measured | a target could not be measured, or not for the whole period | which, for which part, and why |
| Corrections | the report is corrected | each correction, with its reason and date |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Issued --> [*]
    Corrected --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the measurements of the period |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | an occasion comes for which the agreement or the project sets a report, such as the end of a period or a major event, or the report is asked for | a draft holding each element whose condition holds |
| Issue | the agent; the party that approves the report, where an approval is required | the draft passes the checks below | the report given to its receivers |
| Correct | the agent | an issued report is found wrong | the corrected report, passing the checks below, given with what was wrong to those the first one reached |

## Work

Do the work on the report by the tasks of `operation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Targets as agreed | Take each target and the way it is measured from the agreement or from what the project set, not from what can be measured easily |
| Change of measure | Where the way of measuring changes, say so |
| Not comparable | Mark an earlier value that was measured another way as not comparable |
| Missed as plainly | Tell a missed target as plainly as one that was met |
| Average that hides | Where an average hides a disturbance the customers met, tell the disturbance too |
| Numbers that are read | You should leave out a number no reader acts on |
| From the source | You should have the numbers drawn from the monitoring by a script, so that the next report takes them alike |
| Extent | You should give the report the extent its reader needs, such as a few lines for a small service |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Numbers traced | Check each value against the source it was drawn from |
| Period covered | Check that the values cover the whole period, or that Not measured says otherwise |
| Agrees with the incidents | Check the results against the incident reports of the period |
| Fit for the reader | Check that the report holds nothing its receivers are not to see, such as data of other customers |

## Relations

| Work product | Relation to the report |
|---|---|
| the service level agreement; the contract | set the targets, and what follows where one is missed |
| the service management plan | says who reports what to whom, and when |
| the service level measure; the field measure | give the values |
| the customer request | is what the figures of the support are counted from |
| the incident report | tells an event of the period in full |
| the evaluation report | gives the result under Satisfaction |
| the capacity plan | takes up a limit the trend is heading for |
| the progress report | tells the state of a project, not of a service |

## Example

Where you form a report that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
