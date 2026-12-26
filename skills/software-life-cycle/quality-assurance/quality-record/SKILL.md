---
name: quality-record
description: Forms and keeps the quality record - the evidence that a check, a review, a test or another quality activity was carried out, on what, by whom, against what, and with what result -, such as a signed-off checklist, an entry that a backup was tried, the kept result of a scan or a note that a document was read and approved, what it holds, its states, how it is checked, and an example. Use when the result of a check is to be written down so that others can rely on it later; when a customer, an auditor or a certificate asks for proof that something was checked, reviewed or done; when a checklist or a form for such proof is made; when it is asked how long such evidence is kept, or an entry in it proves wrong. Not for the log of a run of tests, for a report that sums up tests or judges a product or a way of working, for what a review found and decided, for a problem found, for what the checks of an AI model in use showed, nor for deciding which checks a project has.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Quality record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the quality record - "the record" below: the evidence of a quality assurance activity, such as a review, a check of a document or a trial.
It takes the form the project defines, such as an entry in a table, a completed checklist, the approval of a merge request or the kept run of a pipeline.
What such a place shows by itself, such as the date and the name, belongs to the record and is not written again.
The review minutes, the problem report, the verification report or the evaluation report serve as the record of an activity where they hold the elements below.
The quality plan, which says which records are kept, is another work product.
The terms and the tasks of `quality-assurance` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets someone who was not there see that the activity took place, and what it showed.
It serves the outcome evaluations performed.
It is read by those who release a product or rely on a check, by an auditor, by a customer who asks for proof, and by those who compare results over time.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
In a table of like activities, what is the same for each entry stands once above it.
For a small check, a line is enough.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was checked, in which version or state, and an identifier where the project gives one |
| Activity | always | which activity was carried out, and which plan, process or step asks for it |
| Time | always | when it was carried out, and when the data were collected where that is another time |
| Performed by | always | the person who carried it out, or the tool with its version; and, where the activity asks for someone independent, how they stand to what was checked |
| Criteria | always | what it was checked against, by version, and for each criterion the value or the state that passes |
| Result | always | for each criterion, what was found, with its unit where it was measured, and whether the criterion is met |
| Evidence | always | the information kept that shows the result, such as an output, a count or a picture, or where it is kept |
| Source | a result rests on data taken from elsewhere, such as a log or another record | where the data come from, and as of when |
| Left out | a part was not checked, or the activity went otherwise than planned | what, and why |
| Follow-up | a criterion is not met, or something else was noticed | what is done about it and by whom, or the reference to the problem report |
| Measures | a result goes into a measure or a figure others count on | which one |
| Requirements on the record | something is asked of the record itself, such as by an agreement, a certificate or the quality plan | what, such as who signs it, by when it is made, how long it is kept and who may read it, or where that stands |
| Corrections | the record was corrected | what stood there before, what is right, who corrected it, when and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Begin
    Open --> Complete: Complete
    Open --> Dropped: Drop
    Complete --> Complete: Correct
    Complete --> Invalid: Invalidate
    Complete --> Disposed: Dispose
    Invalid --> Disposed: Dispose
    Dropped --> [*]
    Disposed --> [*]
    Disposed: Disposed of
```

| State | The record |
|---|---|
| Open | is made ready, or being made while the activity goes on, and proves nothing yet |
| Complete | holds the result, and can be relied on |
| Dropped | was not completed, as the activity did not take place |
| Invalid | turned out not to show what it says, such as where the tool was set up wrongly, and is kept with the reason |
| Disposed of | is no longer kept, as its time is over |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | whoever carries out the activity, or the tool that does | the activity is due or begins | what is checked and the criteria noted, and the time once it begins |
| Complete | whoever carried out the activity, or the tool that did | the activity ends or is broken off | each element whose condition holds, in the place the quality plan names, and a criterion not met passed on as Follow-up states |
| Drop | the agent | the activity did not take place | the reason noted where the activity was due, and the one who relies on it told |
| Correct | whoever made the entry; the agent, on their word | an entry is found wrong, and the evidence shows what is right | the correction with the former entry still readable |
| Invalidate | the agent, on the word of whoever answers for the activity | the evidence turns out not to show the result | the reason recorded, those who relied on the record told, and the activity repeated or its absence accepted by the one who decides on it |
| Dispose | the agent, by the time set for the kind of record | the time it has to be kept is over, and no open question rests on it | the record and its copies removed |

## Work

Do the work on the record by the tasks of `quality-assurance`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| While it happens | Write the record during the activity or right after it, never from what must have been done |
| Only what took place | Write no record of an activity that did not take place, whoever asks for it |
| What was seen | Write what was found, such as the count or the time, and not only that it was all right |
| A failure too | Record a check that failed as fully as one that passed, and leave it standing when the next one passes |
| Anew, not over it | Give an activity that is repeated a record of its own, with a reference to the first |
| Nothing that must not be read | Keep passwords, keys and data of persons the proof does not need out of the record and its evidence |
| By the tool | You should let the tool that carries out a check write its record |
| A question a no can answer | You should word an entry of a checklist so that it can be answered with no |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Shown | Check that the evidence shows the result by itself, without asking the one who wrote it |
| The right version | Check that the version named is the one the activity was carried out on |
| Nothing missing | Check the records against the quality plan, and name each activity that was due and has none |
| Unchanged | Check that a change of a completed record can be seen as one |
| Can be found | Check that the record is where the quality plan says, and can still be opened |

## Relations

| Work product | Relation to the record |
|---|---|
| the quality plan | says which activities leave a record, where it is kept and how long |
| the review minutes; the verification report; the validation report; the evaluation report | serve as the record of their activity, or refer to it for the evidence |
| the problem report | carries on what a criterion not met calls for |
| the backup record | lists the backups made and what was restored from them; the quality record holds the proof of a trial with criteria |
| the audit plan | names the records an audit looks at |
| the measurement report | can draw on the results of many records |
| the test log | is what a run of tests leaves, step by step, and can be the evidence of the record |

## Example

Where you form the record or a form for it and the project sets none of its own, read `references/example.md` and follow its form.
