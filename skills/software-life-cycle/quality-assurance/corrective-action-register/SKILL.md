---
name: corrective-action-register
description: Forms and keeps the corrective action register - the list of what is done so that problems are solved and do not come back, and so that problems one sees coming do not happen, each action with its cause, its owner, its dates, its state and the look whether it helped -, such as a CAPA log, the action items of a post-mortem or an audit, or a list of preventive actions, what it holds, its states, how it is checked, and an example. Use when the actions against a problem, such as those that follow from an incident, an audit or a review, are written down, assigned, chased or closed; when someone asks which actions are open or overdue, who has them, or whether a measure taken has worked; when the same problem keeps coming back. Not for reporting the problem itself, for the tasks of building a product, for the risks a project watches, nor for changes of the way of working, such as those a retrospective agrees on.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Corrective action register

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the corrective action register - "the register" below: the actions against problems that have happened and against problems that may happen, with their state.
It takes the form the project keeps such lists in, such as a table on a page, a label in the tracker or the actions held in the problem reports, with a view of them all.
The preventive action register is the same register, with the actions against problems that have not happened yet.
The problem report, the risk record and the improvement plan are other work products.
The terms and the tasks of `quality-assurance` apply to it; the rules below add what concerns the register itself.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The register has no action forgotten between the day it was agreed and the day one knows that it has helped.
It serves the outcomes evaluations performed and results provided.
It is read by those who carry out an action, by those who decide on the work, by whoever sorts new problems, and by an auditor who asks what became of a finding.

## Content

Hold in the register each element below whose condition holds, complete as its last column states.
Identification concerns the register as a whole, and every other element each action in it.
Where a problem report or an issue holds an element, a reference is enough.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the register covers, who keeps it, and when it was last gone through |
| Number | always | a number or a reference no other action has or had |
| Kind | always | whether the action is corrective, against something that has happened, or preventive, against something that may happen |
| Problem | always | what happened or may happen, and the reference to where it stands, such as a problem report, a finding of an audit or a risk |
| Cause | always | the cause the action takes away; or that it is not known, and what the action achieves all the same |
| Action | always | what is done, in steps where there are several, so that one can tell when it is done |
| Owner | always | the person who sees that it is done |
| Dates | always | the day it was entered, the day it is due, and once it is done, that day |
| State | always | which of the states below the action is in, and whether it is past its day |
| Later look | always | how one will see that the action has helped, who looks and when; and once they have looked, what they found |
| Moved | the day it is due was changed | the day before, the reason, and who agreed |
| Change | the action changes something that has been accepted, such as the product or a plan | the reference to its change request |
| Dropped | the action was given up | the reason, who decided it, and what becomes of the problem |

## States

The states are those of an action. The register itself is kept as long as the project has something to put into it.

```mermaid
stateDiagram-v2
    [*] --> Open: Enter
    Open --> UnderWay: Take up
    Open --> Done: Carry out
    UnderWay --> Done: Carry out
    Open --> Open: Move
    UnderWay --> UnderWay: Move
    Open --> Dropped: Drop
    UnderWay --> Dropped: Drop
    Done --> Closed: Confirm
    Done --> Open: Reopen
    Closed --> Open: Reopen
    Dropped --> [*]
    Closed --> [*]
    UnderWay: Under way
```

| State | The action |
|---|---|
| Open | is agreed and has an owner, and nobody works on it yet |
| Under way | is being carried out |
| Done | is carried out, and it is not known yet whether it helps |
| Closed | has been found to help |
| Dropped | is not carried out, and stays in the register with the reason |

## Transitions

Move an action between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Enter | the agent, once the action is agreed | the analysis of a problem, a finding, a review or a risk calls for an action | the action in the register with each element known on that day, and its owner told |
| Take up | the owner | the work on it begins | the state changed |
| Move | whoever decides on the work, on the word of the owner | the day it is due cannot be kept | the new day with the reason, and the one who relies on the action told |
| Carry out | the owner | the action is carried out | the day it was done, and the reference to what shows it, such as a change or a page |
| Confirm | whoever is named under Later look | the day of the later look has come | what was found, showing that the problem did not come back or that its cause is gone, or, for a repair, that the problem is gone; and the problem report told where it waits for it |
| Reopen | the agent | the later look shows that the action has not helped, or the problem comes back from the same cause | what was seen, the cause looked at anew, and another action or a changed one with its day |
| Drop | whoever decides on the work; the agent, who records the decision | the action is no longer worth its cost, or its problem is gone | the reason and the decision recorded, and those who waited for the action told |

## Work

Do the work on the register by the tasks of `quality-assurance`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| The cause, not only the damage | Enter also what keeps the problem from coming back, not only what repairs this case; a repair that is followed in its problem report needs no entry |
| Same cause | Before you enter an action, look for one in the register against the same cause |
| One owner | Name a single person as the owner, and only after they have agreed |
| Done is not closed | Close no action because it was carried out; close it when someone has seen that it helps |
| Where to look | Settle with the action how one will see that it helps, not when the day has come |
| Past its day | Name each action past its day to the one who decides on the work, and do not move the day in silence |
| In a single place | Keep the state of an action in a single place, and let every other list refer to it |
| Better than care | You should prefer an action that makes the mistake impossible or shows it at once to one that asks people to be careful |
| Elsewhere too | You should ask where the same cause may lie in other places, and enter an action for them as a preventive one |
| Few | You should enter no action nobody is going to carry out |

## Checks

Check the register by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands for each action, complete as Content states |
| Against the cause | Check for each action that, once it is done, the cause named is gone or is noticed in time, or, for a repair, the problem is gone |
| Everything arrived | Check the latest incident reports, audits, reviews and risks for an action that is not in the register |
| True | Check the state of each action against what shows it, such as the change or the page |
| Nothing lies | Check that no action is past its day or its later look without a word on it |
| Comes back | Check whether a problem reported since has the cause of a closed action |

## Relations

| Work product | Relation to the register |
|---|---|
| the problem report | holds the problem and its analysis, and may hold its actions itself |
| the incident report; the evaluation report; the review minutes | name the actions the register then follows |
| the audit plan | says who looks at the actions that follow from an audit |
| the infrastructure servicing record | holds the repair of an element of the infrastructure, and refers to the register for the action |
| the risk record | holds the risk a preventive action works against |
| the problem status report | tells the state of the problems, the register that of the actions |
| the improvement plan | changes the way of working by a plan of its own, where an action is not enough |
| the change request | carries the change an action makes to an accepted product |
| the progress report | tells of actions that endanger a goal or a date |

## Example

Where you form the register or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
