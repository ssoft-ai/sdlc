---
name: acceptance-record
description: Forms and keeps the acceptance record - what was accepted or refused, on which grounds, by whom and when -, such as an acceptance report, a sign-off, a certificate of acceptance or the note with which a library is taken into a project, what it holds, its states, how it is checked, and an example. Use when a delivery, a release, a finished change or a retired system is accepted, refused or accepted with exceptions; when a sign-off or a letter of acceptance to a supplier is written; when it is asked who accepted what. Not for how the acceptance will be checked, for the log of tests, for the minutes of a review, or for the approval of a release for delivery.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Acceptance record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the acceptance record - "the record" below: the evidence that a party took something over, or did not.
Other processes keep it by this skill too, such as for a release taken into use, a finished modification or a completed retirement.
There the tasks of that process hold in place of those of the acquisition process.
It takes the form the parties use, such as a form to be signed, a message, a closed issue or the text of the commit that adds a library.
The record of meeting the licence conditions is a part of it, or stands apart where it is kept up while the thing is used.
The acceptance plan, the test log, the problem report, the review minutes and the product release approval record are other work products.
The terms and the tasks of `acquisition` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets both sides show from when on the thing is in the hands of the one who accepted it, in which version and with what still open.
It serves the outcome product accepted.
It is read by the supplier, by the configuration management process, by whoever pays, and by those who run what was accepted.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For a library, a few lines are enough.
Where only a part is asked for, such as the letter to the supplier, hold the elements that part needs.
An element recorded elsewhere, such as in the acceptance plan or a test log, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the record is on, by a title or a number, and its date |
| Accepted thing | always | each item, with its version and its source, or what the work was |
| Delivery | something was delivered | when and how it arrived, and by whom |
| Parties | always | who accepts, and from whom |
| Basis | always | the agreement, the plan or the requirements by which it was checked |
| Results | always | for each criterion, whether it is met, and by which check, by whom and when |
| Nonconformities | a criterion was missed on the way or is still missed | each, with the criterion, what was found, and what became of it |
| Outcome | always | accepted, accepted with exceptions or refused, with the reasons of a refusal |
| Exceptions | something is accepted with a criterion missed | which, by whose decision, what is done about it by when, and later when it was met |
| Decision | always | who has decided, and when, with the signature where the parties sign |
| What follows | always | what holds from now on, such as who answers for the thing, a payment that is due, a correction or the start of a warranty |
| Licence or terms | a licence or terms come with it | which, by their version, and the act that accepted them |
| Conditions to be met | the licence or the terms set conditions | for each, how, where and since when it is met, and for how long it holds, or the reference to where this is kept up |
| Notice | the other side has to know | when and how it was told |
| Corrections | an entry was corrected after the record was concluded | what, why, when and by whom |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Open
    Open --> Concluded: Conclude
    Open --> Dropped: Drop
    Concluded --> Concluded: Correct
    Concluded --> [*]
    Dropped --> [*]
```

| State | The record |
|---|---|
| Open | is being filled while the checks go on, and accepts nothing |
| Concluded | holds the decision, and is changed only by a correction that shows |
| Dropped | has no decision, since what was to be accepted was taken back or given up, and is kept with the reason |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent | something arrives that is to be accepted | the thing, its version, its source and the basis entered |
| Conclude | whoever decides on the acceptance; the agent, who enters the decision | each criterion has a result | the outcome, the decision and what follows entered, and the other side told where it has to know |
| Drop | the agent, on the word of whoever would decide | what was to be accepted is taken back or given up | the reason entered |
| Correct | the agent, with the consent of whoever decided | an entry is found wrong | the correction entered beside the entry; a changed outcome is a new decision |

## Work

Do the work on the record by the tasks of `acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| What was there | Enter the version that was checked, and not the one that was announced |
| Results as they were | Enter a check that failed at first and what followed, and not only the last result |
| Not shown is not met | Enter a criterion without a check as unmet |
| Refused again | Open a new record where a refused thing is delivered anew, and refer to the earlier one |
| Not for others | Do not enter an acceptance for a person who has not given it, or by the silence of a side, unless the agreement counts silence as one |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Every criterion | Check that each criterion of the basis has a result |
| Outcome and results | Check that the outcome follows from the results, and that each missed criterion of an accepted thing stands under the exceptions |
| The same thing | Check that the version checked, the version accepted and the version taken into use are the same |
| Decided | Check that the person named has taken the decision |

## Relations

| Work product | Relation to the record |
|---|---|
| the acceptance plan | says how the checks are done |
| the contract | says what the acceptance leads to |
| the delivery record | shows that the thing arrived, and which version of it |
| the test log; the problem report | hold the runs of the checks and what they found |
| the agreement closure record | rests on it when the agreement is closed |
| the configuration record | tells which version is in use since when |
| the product release approval record | holds the decision of the side that delivers |
| the review minutes | tell of a review held in the acceptance, such as a joint review of the release |
| the record of meeting the licence conditions | holds how the conditions named in it are met, where it stands apart |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
