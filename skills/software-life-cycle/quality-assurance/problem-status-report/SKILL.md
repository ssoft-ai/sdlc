---
name: problem-status-report
description: Forms and keeps the problem status report - how many bugs, incidents and other problems a product has at a point in time, how many were resolved and how many are open, by severity and kind, which ones need attention, and where the numbers are going -, such as a monthly bug report, a defect summary before a release or a triage overview, what it holds, its states, how it is checked, and an example. Use when someone asks how many bugs are open, whether they are getting fewer, how long they take or which ones are overdue; when the state of all known problems is told to a manager, a customer or a team, or a release is weighed by what is still open. Not for reporting or updating a single problem, for the course of an incident, for the progress of a project as a whole, for other figures of a product or of the work, nor for the rules by which problems are sorted.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Problem status report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the problem status report - "the report" below: the state of the problems of a product as a whole at a point in time.
It takes the form its readers need, such as an answer to the user, a page brought out each month or a view of the tracker with a few sentences on it.
An answer to a question takes the rules below without becoming an output of the project.
The problem report, the incident report, the progress report, the configuration status report and the service report are other work products.
The terms and the tasks of `quality-assurance` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report lets its readers see whether the problems are under control, and decide what is done first.
It serves the outcome results provided.
It is read by those who decide on the work and on releases, by those who resolve the problems, and by a customer who relies on the product.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
Where only a question is answered, hold the elements the answer needs, the day and the source among them.
What a single problem is about stands in its problem report and needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which product and versions the report covers, as of which day and for which time, who issued it, and to whom |
| Main statement | always | in the first lines, whether the problems are growing or falling, which of them endanger something, and what is needed from the reader |
| Numbers | always | how many problems were open at the beginning, were reported, were resolved or closed otherwise, and are open now |
| By class | always | the same numbers by the classes the project sorts problems by, such as the severity or the category |
| Resolved and open | always | how the resolved ones stand to the open ones, and what that says |
| Open problems | a problem is open | each one that matters to the readers, with its reference, its class, what it does to whom, its state, who has it and when it is expected to be resolved; and how the others can be seen |
| Past their time | an open problem has gone beyond the time set for it, or waits without anyone | each one, with the reason and what is done about it |
| Meanwhile | an open problem hinders someone | the way around, or that there is none |
| Closed otherwise | a problem was closed or put off without being resolved | how many, and which ones matter, with who decided it |
| Incidents | incidents are told of too | those that are not over, with what is done and when an end is expected; and how those of the time stand to the problems behind them |
| Trend | earlier numbers are at hand | the same numbers for earlier times, and what the change means, or that it is too small to mean anything |
| Where they come from | enough problems were sorted by place or cause to show something | the places or causes met most often, and what follows |
| Decisions | something has to be decided by a reader | what, by whom, and by when |
| How counted | always | the source and the query, what counts as a problem, and what is not in the numbers, such as reports nobody has sorted yet |
| Corrections | the report was corrected after its issue | what was wrong, what is right, and when |

## States

Each report has its own point in time; the next one does not change it.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Draft --> Dropped: Drop
    Issued --> Issued: Correct
    Issued --> Past: Follow
    Past --> Past: Correct
    Dropped --> [*]
    Issued --> [*]
    Past --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed, and its numbers may still change |
| Issued | is with its readers, and tells the state they go by |
| Dropped | was given up, as nobody needs it any more, or its day has passed |
| Past | has been followed by a report of a later day, and is kept for comparison |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | the time set for a report has come, or the state of the problems is asked for | a draft with every number taken at the same point in time |
| Issue | the agent | the draft passes the checks below | the report with its readers, and each decision asked for put to the one who takes it |
| Drop | the agent | the report is no longer wanted, or a later day is asked for before it is issued | the reason told to whoever waits for it |
| Correct | the agent | an issued report is found wrong, not merely overtaken | the corrected report, with what was wrong, given to those who had the first one |
| Follow | the agent | the report of a later day is issued | the numbers of the earlier one carried into the trend of the later one, and each decision still open taken over |

## Work

Do the work on the report by the tasks of `quality-assurance`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| One point in time | Take all numbers at the same time, and name it |
| By the same rules | Count as the report before did, or say what has changed and count the earlier time anew where the data allow it |
| Resolved is not closed | Count what was resolved apart from what was closed otherwise, such as a duplicate or a problem that will stay |
| What the number means | Say of a number what it means for the readers, and leave out one that means nothing to them |
| Small numbers | Draw no trend from a few cases |
| The confidential ones | Of a problem that must not be known, such as a vulnerability, give those who may not read it no more than its number among the others, or leave it out and say so |
| Those who wait | Look for problems nobody has, that nobody has touched for long, or that wait for an answer, and name them |
| No ranking of people | Do not count problems by the person who made or resolved them |
| Dates by the owner | Take the day a problem is expected to be resolved from the one who has it, or say that there is none |
| Words of the reader | You should tell a customer what a problem does to them, not where in the code it lies |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Adds up | Check that open at the beginning, plus reported, less closed is open at the end, in each row and in the sum |
| Agrees with the tracker | Take the query again and compare, and look at some of the problems listed |
| Agrees with the report before | Check that its numbers at the end are those at the beginning here, or that the difference is explained |
| Nothing hidden | Check that the worst of the open problems and each one past its time can be found without searching |
| Nothing given away | Check that every reader may know what the report tells |

## Relations

| Work product | Relation to the report |
|---|---|
| the problem report | holds a single problem, to which the report refers |
| the problem management plan | sets the classes, the times and the states the report counts by |
| the incident report | tells the course of an incident |
| the corrective action register | holds the actions that keep the problems from coming back |
| the progress report | tells how the project as a whole stands, and can take over the main statement |
| the service report | tells the customer how the service did, problems included |
| the measurement report | tells the values of measures, such as the errors found by users |
| the product release approval record | can rest on what the report says of the open problems |

## Example

Where you form a report that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
