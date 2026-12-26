---
name: service-level-agreement
description: Forms and keeps the service level agreement (SLA) - how well a service has to run, how it is measured and what holds when it does not -, such as the levels promised to customers, the terms of support or an agreement between a platform team and the teams that use it, on the side of the one who provides the service as of the one who uses it, what it holds, its states, how it is checked, and an example. Use when availability, times of answer or times of support are promised, agreed or changed; when targets inside a team are turned into a promise. Not for what is asked of a service before a provider has agreed to it, for the report on what was reached, for how it is measured inside, for the contract as a whole, or for how users get help.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Service level agreement

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the service level agreement - "the agreement" below: what is agreed on how well a service runs.
Where the project uses the service of another, read the skill of the acquisition process too, and follow its rules on agreements in place of those of the supply process.
It takes the form the parties use, such as an annex of the contract or a published page; between teams, a page both have agreed to is enough.
The contract, the service report, the measurement plan and the customer support procedure are other work products.
The terms and the tasks of `supply` apply to it; the rules below add what concerns the agreement itself.

## Before the work

1. Where the rules of `supply` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The agreement lets those who use the service plan with it, and lets those who provide it know how much is enough.
It serves the outcomes agreement established and obligations satisfied.
It is read by both sides, and by the operation process, which runs the service by it.

## Content

Hold in the agreement each element below whose condition holds, complete as its last column states.
For a service between two teams, a table of the targets with the contacts is enough.
Where only a part is asked for, such as the target for a time of answer, hold the elements that part needs.
An element that stands in the contract or on a published page needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the service, the parties, the version or the date, its state, and from when until when it holds |
| Service | always | what the service does for those who use it, and what is not covered |
| Hours | always | when the service runs and when help is given, with the time zone |
| Targets | always | each level promised, such as availability, time of answer, time until help or time until the service is back, as a value with its period |
| Measurement | always | for each target, where, how and by whom it is measured, and what is counted and what is not |
| Limits of use | the targets hold only within a load | the load, its lower limit too where there is one, and what happens outside it |
| Exceptions | something does not count against the targets | each, such as announced work or a failure on the side of the user |
| Duties of the provider | always | what the provider does beside running the service, such as announcing work and changes |
| Duties of the user | always | what those who use the service have to do so that the targets hold |
| Contacts | always | where a failure, a question or a complaint goes, by when it is taken up, and to whom one turns next |
| Notice of failures | always | how and how soon the users learn of a failure |
| Loss and recovery | the service holds data of the users or has to come back after a loss | within which time it is back, and how much may be lost |
| Report | always | how often the users learn what was reached, and in which form |
| Missed target | always | what follows, such as a credit, a talk or the right to leave, or that nothing does |
| Changes and end | always | how it is changed, when it is looked at again, and how it ends |
| Agreement of the parties | always | who has agreed for each side, and when, with the signature where the parties sign, or that it is published and holds by use |
| Changes to the last version | the agreement has an earlier version | what changed |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Conclude
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The agreement |
|---|---|
| Draft | is being formed or negotiated, and promises nothing |
| In force | is what the service is run and judged by |
| Dropped | was not concluded |
| Superseded | is replaced by a later version |
| Ended | no longer holds, and nothing replaces it |

## Transitions

Move a version of the agreement between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for the side it works for | a service is to be used by others who rely on it | a draft with the points not decided yet marked |
| Revise | the agent, for the side that wants the change | a target no longer fits what the users need or what the service can do | a new version in Draft; the version in force holds until then |
| Conclude | the persons authorized by each side; for a published agreement, whoever answers for the service | the draft passes the checks below and the parties agree | the agreement of each side recorded, and those who run and support the service told |
| Drop | the agent, on the decision that drops it | the parties do not agree, or the service is not offered | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | the side that has the right to, or both | the service ends, or a side leaves it | the end told to the other side in the form agreed |

## Work

Do the work on the agreement by the tasks of `supply`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the need | Ask what the users cannot do when the service is down or slow, and for how long they can bear it |
| From what was reached | Compare each target with what the service has reached over a time long enough, and name a target it has missed or has no figures for |
| A margin | You should promise less than the service reaches, and keep a stricter target inside |
| As few as serve | You should promise only what the users notice |
| What others promise | Check each target against what the services it rests on promise, such as a hosting provider |
| In numbers one can feel | You should say beside a percentage what it means, such as the minutes in a month |

## Checks

Check the agreement by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the agreement, complete as Content states |
| Measurable | Check that both sides would come to the same result for each target |
| Can be kept | Check that the provider can reach each target, by its figures and with the people it has at the hours named |
| Consistent | Check that it does not contradict the contract, the published terms or the page on support |
| Both sides | Check that a missed target has a consequence that is said, even where it is none |

## Relations

| Work product | Relation to the agreement |
|---|---|
| the contract | is what it is a part of, or stands beside |
| the service catalog | describes the service among all that are offered, and gives its levels in short |
| the service requirements | say what was asked of the service before the levels were agreed |
| the service report | tells what was reached |
| the measurement plan; the service level measure | say how the figures are gathered, and hold them |
| the customer support procedure | says how users get help within the times agreed |
| the recovery plan | makes the promise on loss and recovery come true |
| the capacity plan | keeps the service able to carry the load agreed |

## Example

Where you form the agreement and the project sets no form of its own, read `references/example.md` and follow its form.
