---
name: test-item-transmittal-report
description: Forms and keeps the test item transmittal report - the handover of a build, a release candidate, a document or a whole system to those who test it, with which version it is, where it lies, what state it is in, what is new, what is known not to work and who agreed to hand it over -, such as the message that a candidate is ready for testing, a build handover note or the slip with a device sent to a test lab, what it holds, its states, how it is checked, and an example. Use when something is given to testers or taken in by them; when testers ask what exactly they have, what is new in it or what is not to be tested yet; when an item in test is taken back, refused or replaced by a newer build; when a template for such a handover is made. Not for a delivery to a customer, for the approval or the notes of a release, for asking for the review of a change, for the results of the tests, nor for passing unfinished work to a colleague.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Test item transmittal report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the test item transmittal report - "the report" below: what those who test are told about the item they are given.
It takes the form the project defines, such as a comment in the issue of the release, a message in the channel of the testers, a page the pipeline fills in or a slip that goes with a device.
What such a place shows by itself, such as the sender and the date, belongs to the report and is not written again.
It is the same work product whether software alone, a system with its devices or a document is handed over, and whichever process hands it over.
The record that a release was approved, the note of a delivery to a customer and the log of the tests are other work products.
The terms and the tasks of `verification` apply to it; the rules below add what concerns the report itself.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report makes sure that what is tested is what was meant, and that nobody spends time on what is known not to work.
It serves the outcome element verified.
It is read by those who test the item, by those who judge the results, and by whoever asks later what a result was about.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.
Where the pipeline or the tracker shows an element, a reference to it is enough.
In the answer to a question of a tester, give the version of the item with it.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the item and the testing the report is about, in words or by an identifier; the date; and which earlier report it replaces, where it replaces one |
| Item | always | the item handed over, down to the version that lets it be told from every other build, such as a commit or a serial number; and where it is made up of parts, each part with its version, or where they are listed |
| Purpose | always | which tests it is given for, by the plan or the procedure that names them, and by when their result is needed |
| Location | always | where the item is or runs, and how the testers get at it, with the access they need |
| Sameness | the item could be changed or exchanged on its way | how the testers see that they have the right one, such as a digest or the version it answers with |
| Status | always | how far it is: what was reviewed and tested before, with what result, and what is not finished in it |
| Changes | an earlier version was tested or is in use | what is new, corrected or removed since then, each by its issue or its change |
| Basis | always | what it is to be tested against, such as the requirements and the description, by version, or where that stands |
| Known problems | something in it is known not to work | each, with what it touches, and whether it is to be left out of the tests |
| Needs | the tests need something from the one who hands it over | what, such as settings, data, a licence, a tool or an hour of help |
| Limits | something may not be done with it | what, such as passing it on, connecting it to production or opening its housing |
| Return | the item is a thing that travels, or was lent | how it is packed and carried, what may not happen to it, and when and where it goes afterwards |
| Persons | always | who hands it over, who takes it in, and whom to ask |
| Approvals | always | who agreed that it goes to the tests, and when; or the rule by which it goes without being asked for, such as that the pipeline has passed |
| Outcome | the item was taken in, refused, taken back or replaced, or the tests ended | which of these, when, by whom, and the reason, the newer report or the place of the results |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> HandedOver: Hand over
    HandedOver --> InTest: Take in
    HandedOver --> Refused: Refuse
    InTest --> Refused: Refuse
    Refused --> HandedOver: Hand over again
    HandedOver --> HandedOver: Correct
    InTest --> InTest: Correct
    InTest --> Closed: Close
    Closed --> InTest: Test again
    Closed --> Closed: Correct
    Draft --> Withdrawn: Withdraw
    HandedOver --> Withdrawn: Withdraw
    InTest --> Withdrawn: Withdraw
    Refused --> Withdrawn: Withdraw
    HandedOver --> Replaced: Replace
    InTest --> Replaced: Replace
    Refused --> Replaced: Replace
    Closed --> Replaced: Replace
    Withdrawn --> [*]
    Replaced --> [*]
    Closed --> [*]
    HandedOver: Handed over
    InTest: In test
```

| State | The report |
|---|---|
| Draft | is being written, and nobody tests by it |
| Handed over | has reached the testers, who have not looked at the item yet |
| In test | is the one the tests are run by |
| Refused | came back, as the item cannot be tested as it is, with the reason |
| Closed | has had its tests; it is kept as long as their results, and serves again where the same item is tested again |
| Withdrawn | is not to be tested by any more, with no newer item in its place |
| Replaced | has given way to the report of a newer item, and is kept with a reference to it |

## Transitions

Move a report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an item is to go to the tests | a draft holding the elements known |
| Hand over | the agent, once those named under Approvals have agreed | the item is finished as far as Status says, and the draft passes the checks below | the item in the place the report names, and the report with the testers |
| Take in | the one who leads the tests, or the tool that runs them | the testers turn to the item | the version compared with the one that is there, and the day noted under Outcome |
| Refuse | the one who leads the tests | the item is missing, is another version, does not start, or lacks what the tests need | the reason with the one who handed it over, and results already found kept with the version they are about |
| Hand over again | the agent | what was missing is there, and the item itself is the same | the report brought up to date, and the testers told |
| Correct | the agent | the report is found wrong, or something becomes known about the item | the correction visible as one, and the testers told, who decide which results it touches |
| Replace | the agent | a newer version of the item goes to the tests | the newer report naming this one, and the testers told which tests are to be repeated |
| Withdraw | the one who answers for the item; the agent, who records it | the item is not to be tested any more | the testers told to stop, with the reason, and results already found kept |
| Close | the one who leads the tests; the agent, who records it | the tests it was given for are done or ended | the place of the results under Outcome, and a thing sent back or kept as Return says |
| Test again | the one who leads the tests; the agent, who records it | the same version is to be tested again, such as after a fault of the environment | the day and the reason under Outcome, and whoever handed it over told |

## Work

Do the work on the report by the tasks of `verification`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| A fixed version | Hand over a version that no longer changes, never the newest state of a line of work |
| Look before | See for yourself that the item is where the report says and answers with its version, before the testers are told |
| What is weak | Tell the testers what is not finished and where you expect faults, rather than leave them to find out |
| No secret in it | Say where a password or a key is found, and keep it out of the report |
| A corrected item is a new one | Never exchange the item under a report; give a corrected item a report of its own |
| Known by its number | Name a known problem by its problem report, so that nobody reports it again |
| Filled in by the pipeline | You should let the pipeline fill in what it knows, such as the version, the changes and the place |
| Extent | You should keep the report to what the testers do not know; for a build a team tests itself, some lines are enough |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| The same item | Check that the version in the report is the one found at its place |
| Nothing silent | Check that each difference from the version tested before stands under Changes |
| Can begin | Check that the testers can begin from the report without asking |
| Agreed | Check that those named under Approvals agreed to this version, not to an earlier one |

## Relations

| Work product | Relation to the report |
|---|---|
| the software item; the system | is what is handed over |
| the build list | lists what the item handed over was put together from |
| the verification plan | says which tests the item is given for, and what has to be there before they begin |
| the software test procedure; the system test procedure | are what the testers run on the item |
| the test log | names the version tested, and is where the results stand |
| the verification report | names the item by the same version as the report |
| the product release approval record | records that a version may go out; the report only lets it be tested |
| the delivery record | records what was handed to a customer or a new owner, to use it and not to test it |

## Example

Where you form the report or a template for it and the project sets no form of its own, read `references/example.md` and follow its form.
