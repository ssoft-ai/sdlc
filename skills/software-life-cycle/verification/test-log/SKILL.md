---
name: test-log
description: Forms and keeps the test log - the register of the runs of tests over the life of a product, with what was tested in which version, where, when, by whom and with what result in each case -, such as a page where manual test runs are written down, the notes of a tester during a run, the kept output of an automated run or the log of a trial in use, what it holds, its states, how it is checked, and an example. Use when tests are run and what happens is to be recorded; when it is asked what was tested, when, by whom or how often, or whether a case ever passed; when a place or a form for the results of test runs is made; when a run is broken off or repeated, or turns out to have been made on the wrong version. Not for judging from the results whether a product is good enough, for the steps and expected results of a test, for reporting a defect found, for writing automated tests, for the checks of an AI model in use, nor for proof of a single check that is no test, such as a review or a restored backup.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Test log

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the test log - "the log" below: what is written down while tests are run, for each run and over all runs of the product.
It takes the form the project defines, such as a page with an entry for each run, a file beside the test procedure or the kept output of the tool that runs the tests.
What the tool records by itself belongs to the log and is not written again.
The test report, which judges from the runs whether the requirements are met, and the test procedure, which says how a test is run, are other work products.
The terms and the tasks of `verification` apply to it; the rules below add what concerns the log itself.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The log lets someone who was not there see what was run, on what, and what happened, so that a result can be relied on, repeated or explained.
It serves the outcomes element verified and evidence provided.
It is read by those who judge the results and decide on a release, by whoever looks for the cause of a failure, and by those who ask later which versions were tested.

## Content

Hold in the log each element below whose condition holds, complete as its last column states.
What is the same for each run stands once, above the runs.
In the answer to a question about the tests, give the version, the date and the result with the place in the log they stand at; where no run is recorded, say so, and not that nothing was tested.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product the log is of; and for each run a number, a date or a name others can refer to it by |
| Item tested | always | the item tested and its version, as the item itself or its build shows it, such as a commit |
| Occasion | always | why the run was made, such as a release candidate or the repetition after a correction, and which procedure or suite it followed, by version where it has one of its own |
| Cycle | a run repeats or completes an earlier one, or the tests are run in cycles | which cycle it belongs to, and which run it repeats, for which cases |
| Environment | always | where it ran, with what in it can change a result, such as its version, its settings and its data |
| Time | always | when the run began and ended, in a time zone the reader can tell; and the time of a case where its result can depend on it |
| Persons | always | who ran it, or the tool that did, and who answers for its results where that is another person |
| Results | always | for each case whether it passed, failed or was not run; for one that failed, what was expected and what was seen; for one not run, why |
| Happenings | something happens during the run that can bear on a result | what and when, such as a restart, a slow connection or other work in the same environment |
| Departures | the run went otherwise than its procedure says | what was done otherwise, and why |
| Failures | a case failed, or something else was noticed | the reference to the problem report, or why none was made |
| Evidence | a result cannot be seen from the entry itself | the output, the picture or the data that shows it, or where it is kept |
| Use | the log holds results of a trial in use or of applying the product | who used it, for what and how long, and what was found |
| Confirmation | the project, an agreement or a rule asks that the results be checked or approved | who checked or approved them, when, and what was found |
| Overview | the log holds more runs than a reader takes in at a glance | for each run its date, the version tested, the occasion and the result, so that the versions tested can be told from it |
| Corrections | an entry was corrected | what stood there before, what is right, who corrected it, when and why |

## States

The states below belong to the log of a single run.
The log of the product takes the runs one after the other, and stays open as long as the product is tested.

```mermaid
stateDiagram-v2
    [*] --> Running: Begin
    Running --> Complete: Complete
    Running --> Broken: Break off
    Complete --> Confirmed: Confirm
    Broken --> Confirmed: Confirm
    Complete --> Complete: Correct
    Broken --> Broken: Correct
    Confirmed --> Complete: Reopen
    Confirmed --> Broken: Reopen
    Complete --> Void: Declare void
    Broken --> Void: Declare void
    Confirmed --> Void: Declare void
    Complete --> Disposed: Dispose
    Broken --> Disposed: Dispose
    Confirmed --> Disposed: Dispose
    Void --> Disposed: Dispose
    Disposed --> [*]
    Broken: Broken off
    Disposed: Disposed of
```

| State | The log of a run |
|---|---|
| Running | is being written while the tests run, and no conclusion is drawn from it yet |
| Complete | holds a result, or the reason it was not run, for each case of the run |
| Broken off | holds the results up to the point the run was ended at, and names the cases not run; where the tests go on, they do so in a new run |
| Confirmed | was checked or approved by the one the project names for it |
| Void | shows nothing about the item, such as where another version was running, and is kept with the reason |
| Disposed of | is no longer kept, as its time is over |

## Transitions

Move the log of a run between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | whoever runs the tests, or the tool that does | the item is in its place, and the first step is about to be taken | the item with its version, the environment, the occasion, the person and the time noted |
| Complete | whoever runs the tests, or the tool that does | the last case was run | each case with its result, the end noted, and each failure passed on as Failures states |
| Break off | whoever runs the tests, or the tool that does | the run cannot go on, or nothing more can be learned from it | the reason and the cases not run noted, each failure passed on, and those who wait for the result told |
| Confirm | the person the project names for it | the project, an agreement or a rule asks for it | the name, the date and what was found in the log |
| Correct | whoever made the entry; the agent, on their word | an entry is found wrong, and the evidence or the one who ran the case shows what is right | the correction with the former entry still readable, and those who relied on the entry told |
| Reopen | the agent | an entry of a confirmed run is found wrong or missing | the reason noted, and whoever confirmed the run told; it goes back to the state it was confirmed from, is corrected, and is confirmed anew |
| Declare void | whoever answers for the results; the agent, who records it | the run turns out to have been made on another version, in a wrong environment or with wrong data | the reason in the log, those who relied on the results told, and the run repeated, or left out by the decision of the one who relies on it |
| Dispose | the agent, by the time the project sets for it | the time it has to be kept is over, and no open problem or decision rests on it | the log of the run and its evidence removed, its line in the overview kept where there is one |

## Work

Do the work on the log by the tasks of `verification`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| As it runs | Write each result when it is seen, not at the end from memory |
| The version from the item | Read the version from the item that is running, not from the plan or the message that announced it |
| Not run is not passed | Record a case that was not run as not run, even where nobody doubts that it would pass |
| What was seen | Record of a failure what was seen, with the exact message, before what you take for its cause |
| A failure stays | Leave the failed run in the log when a later run passes, and give each repetition an entry of its own |
| Passed without a change | Where a case fails and then passes though nothing was changed, record what explains it; where nothing does, record that and report it as a problem |
| No judgement | Leave out whether the product is good enough; that is for the test report |
| By the tool | You should let the tool that runs the tests write the log, and add by hand only what it cannot know, such as the occasion |
| Output that expires | Where a decision rests on an output that is deleted after a time, such as that of a pipeline, keep it as long as the decision may be asked about |
| Nothing that must not be read | Keep passwords, keys and the data of real persons out of the log and its evidence |
| Extent | You may keep the log of a small run to a few lines, where each element whose condition holds stands in them |

## Checks

Check the log by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the log, complete as Content states |
| Every case | Check that each case of the procedure followed has a result or a reason in the log of its run |
| Repeatable | Check that someone else could run the same tests on the same version, in the same environment and with the same data, from what the log says |
| The right version | Check that the version named is the one the report or the decision resting on the run is about |
| Failures followed | Check that each failure leads to a problem report, a later run or a reason |
| The same as the report | Where a report draws on the runs, check that its numbers are those of the log |

## Relations

| Work product | Relation to the log |
|---|---|
| the software test procedure; the system test procedure | say how the tests are run and what is expected; the log says what happened |
| the verification plan | says which tests are run when, and where their results are kept |
| the test item transmittal report | names the item handed over for the run, and what is known not to work in it |
| the verification report | draws its conclusions from the runs, and refers to the log |
| the problem report | carries on a failure the log records |
| the AI model description | takes the results of the tests of a model from the log, with their data and settings |
| the validation log | holds the checks of an AI model in use |
| the quality record | is the evidence of a single check of any kind; a run of tests leaves the log instead |
| the traceability record | names the results that show a requirement met |
| the validation procedure; the validation report | say how a trial with the users goes, and what it showed; its runs can stand in the log |

## Example

Where you form the log, or a place or a form for it, and the project sets no form of its own, read `references/example.md` and follow its form.
