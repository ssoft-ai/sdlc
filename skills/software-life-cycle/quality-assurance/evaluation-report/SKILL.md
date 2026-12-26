---
name: evaluation-report
description: Forms and keeps the evaluation report, an audit report included - how far a product, a process, a tool, a supplier or a way of working meets given criteria, on what evidence, with what findings -, what it holds, its states, how it is checked, and an example. Use when a repository, a dependency, a team's practice or a document is assessed, audited or scored against rules, a standard or a checklist, and the result is to be told; when it is asked how well something complies or where it falls short; when an audit is answered or its findings are closed. Not for how mature or capable a way of working is by a scale, the note that a single check was done, the results of tests, the findings of a review of a change, choosing among options, nor for the status of a project.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Evaluation report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the evaluation report - "the report" below: what an evaluation against criteria found.
It takes the form its receivers need, such as an answer to the user, an entry in the problem report whose resolution it evaluates, a page or a document for the audited party.
An audit report is this work product, with the elements an audit requires.
The acknowledgement of an audit, by which the audited party confirms its result and says what it will do, is the Answer of the report.
A supplier evaluation report, which tells how a supplier performs or answers the selection criteria, and a customer satisfaction report are this work product too.
An evaluation is an audit where the parties agreed on it as one and those who evaluate have no part in what they evaluate.
An answer to a question takes the rules below without becoming an output of the project.
The verification report, the validation report, the review minutes, the problem report, the process assessment report, the personnel evaluation record, the decision record and the progress report are other work products.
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

The report lets its reader see where what was evaluated falls short, trust that by the evidence, and decide what to do.
It serves the outcomes evaluations performed and results provided.
It is read by the owners of what was evaluated, by those who asked for the evaluation and by the quality management process.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
In the answer to a question or an entry in a problem report, hold the conclusion with the criteria it rests on, Findings and Not evaluated where their conditions hold, and of the rest what the reader needs.
Where the report is another party's, form only the Answer.
An element recorded elsewhere, such as in the audit plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was evaluated, in which version or state, when and by whom; and, for a report that is kept, who issued it, when and to whom |
| Conclusion | always | in the first lines, how far the criteria are met, or that the evidence does not show it |
| Purpose | the reader does not know why the evaluation was made | who asked for it, and what it is to serve |
| Criteria | always | what it was evaluated against, by version |
| Method | always | how the evidence was obtained, such as by reading, by measuring or by asking, with the checklist or the tool used, and what was taken as a sample |
| Results | always | for each criterion, or each group of them, whether it is met, its value on the scale the criteria set, or that it was not evaluated |
| Completeness of the configuration | the configuration of a product is evaluated | whether each item does what its requirements ask, and whether it is as its description says |
| Findings | a criterion is not met | each, with what was found and where, the criterion, its effect, and its problem report where there is one |
| Not evaluated | a criterion or a part asked for was not evaluated | each, with the reason |
| Limits | something weakens the evidence, or the result rests on an assumption | each, with what cannot be concluded because of it |
| Risks | the evaluation shows what may go wrong later | each, with what it can cause |
| Improvements | something meets the criteria and could be better | each, apart from the findings |
| Proposals | the findings call for something to be done | what is proposed, apart from the findings |
| Comparable cases | the result bears on cases like this one | the trend seen, and what is advised for them |
| Earlier findings | an earlier evaluation left a finding or an action open | each, with its state |
| Independence | the evaluation is an audit, or its independence was asked for | how those who evaluated stand to what they evaluated |
| Parties | the evaluation is an audit | who took part for each party, what they agreed on, such as the scope, the procedure, the resources and what has to hold for the audit to begin and to end, and when and where it was held |
| Answer | the owner of what was evaluated answers the findings | who answers for them, and when; and, for each finding, what they accept or why not, what they will do, and by when |
| Closing | findings are followed to their closure | for each, what closes it, who is responsible, and its state |
| Corrections | the report is corrected | each correction, with its reason and date |

## States

An evaluation of a later version takes a report of its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Issued: Update
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Corrected --> Corrected: Update
    Issued --> Closed: Close
    Corrected --> Closed: Close
    Issued --> [*]
    Corrected --> [*]
    Closed --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the evidence |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |
| Closed | has each finding that was to be followed closed |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | an evaluation ends or is stopped, or its results so far are asked for | a draft holding each element whose condition holds |
| Issue | the agent | the draft passes the checks below | the report given to those who asked for it and, for an audit, to the audited party |
| Correct | the agent | an issued report is found wrong | the corrected report, passing the checks below, given with what was wrong to those the first one reached |
| Update | the agent | a finding is answered or its state changes | the answer or the state recorded with its date, and nothing else changed |
| Close | the agent | the last finding followed is closed as Closing states | the state of each finding recorded, and the receivers informed |

## Work

Do the work on the report by the tasks of `quality-assurance`; the steps below add what forming and keeping the report need.

| Step | What the agent does |
|---|---|
| Criteria of your own | Where a criterion comes neither from the request nor from the project, say so |
| Evidence that can be found again | Give for each finding the place it can be seen at, such as a file with its line, a record or a command with its output |
| Fact apart from judgement | Keep what was found apart from what you conclude from it |
| Findings by effect | You should order the findings by what they can cause |
| Same cause once | Report findings of the same cause together, with each place |
| Seen by the owner | You should let the owner of what was evaluated correct the facts before the issue |
| Score | Give a score only where the criteria say how it is reached |
| Extent | You should give the report the extent its reader needs, such as a few sentences for a small question |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Complete | Check that each criterion has a result or is told as not evaluated |
| True | Check each finding against the place it names |
| Measured by its criterion | Check that each finding names a criterion that asks for what is missing |
| No further than shown | Check that a result taken from a sample is not told as the result of the whole |

## Relations

| Work product | Relation to the report |
|---|---|
| the quality plan; the audit plan | set what is evaluated, when and against what |
| the problem report | carries a finding to its resolution |
| the verification report; the validation report | tell whether a product meets its requirements or serves its use |
| the quality record | is the evidence of a single check, on which a result of the report can rest |
| the review minutes | hold the findings of a review meeting, one of an audit included |
| the process assessment report | tells by a scale how well a process is carried out |
| the decision record | chooses among options an evaluation has compared |
| the corrective action register | holds the state of the actions the findings led to |

## Example

Where you form a report that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
