---
name: infrastructure-servicing-record
description: Forms and keeps the infrastructure servicing record - what has to be looked after on the servers, tools, devices and rooms a project works with and when, what was done and by whom, what a look at their state found and what follows from it, and which spare parts and tools are at hand -, such as a servicing schedule, the logbook of a server or a device, a calendar of expiring certificates or an inspection report, what it holds, its states, how it is checked, and an example. Use when it is asked what is due, when something was last serviced or which spare parts there are; when a certificate, an image or a battery is renewed, or a device is cleaned, calibrated or repaired, and it is written down; when it is checked whether the environment still does what the work asks of it; when such work was missed. Not for the steps of the work, for an outage of the customers' service, for the upkeep of a product, for what a thing is, cost or belongs to, nor for a log of backups.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Infrastructure servicing record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the infrastructure servicing record - "the record" below: what is due on the infrastructure, what was done to it, and in which state it was found.
It takes the form the project keeps such things in, such as a table beside the settings, a label of the tracker, a calendar with notes or a sheet on a device.
The servicing schedule, the records of the checks of the state of the infrastructure, and the list of spare parts, tools and accessories are parts of it, and may stand in different places.
The corrective action register, the maintenance procedure, the infrastructure description and the asset register are other work products.
The terms and the tasks of `infrastructure-management` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record keeps work that is due from being forgotten, and shows whoever stands before a fault what was done before.
It serves the outcome infrastructure maintained.
It is read by those who service the infrastructure, by whoever stands in for them, by those who plan its renewal, and by someone from outside who inspects it.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
The elements down to Outside help concern a single piece of servicing, the others the record as a whole.
For a small project, a table of what is due and a line for each work done are enough.
What a tool keeps by itself, such as the log of a job, needs only a reference.
Where a piece of servicing is reported by word, write the entry from it, and ask for what is missing.
Answer a question on what is due or was done from the record.

| Element | Required where | Complete when it holds |
|---|---|---|
| Element | always | which element was serviced or is to be, by the name or the number the project gives it |
| Work due | the work is done at intervals, on a day or at a mark, such as an amount of use | what is done, how often or at which mark, when it was last done, when it is next due, and by whom |
| Those affected | the work or a failure of the element interrupts others | who, when they are told, and how long the element was gone |
| Work done | work was carried out | the day, who did it, what was found, what was done and why, which part or version was there before and which is there now, and what shows that the element works again |
| Steps | the work is done by written steps | where they stand |
| Not done | the work was put off, broken off or missed | why, in which state the element was left, when it is to be done now, and who agreed |
| Outside help | someone outside the project did the work | who, by which order, and what they left, such as a report or a certificate with its term |
| Identification | always | which elements the record covers and which not, who keeps it, and as of when it holds |
| Check of the state | the state of the infrastructure was looked at | when, by whom, against which requirements, what was found for each, and what it calls for with a name and a day |
| Correction demanded | a check, a rule or someone from outside demands that something is put right | what, by whom, by when, and how it stands |
| Reliability | something shows that an element could fail or fall short soon | what shows it, and where the risk was passed to |
| Spare parts | parts, tools or accessories are kept for the elements | each with the element it is for, how many there are and how many there have to be at least, where they lie, and until when they are good |

## States

The states are those of a piece of servicing.
The record itself is kept as long as there is something to service, and an entry as long as the element is in use or someone may ask for it.

```mermaid
stateDiagram-v2
    [*] --> Planned: Plan
    [*] --> InWork: Begin
    [*] --> Done: Enter afterwards
    Planned --> InWork: Begin
    Planned --> Planned: Put off
    Planned --> Overdue: Miss
    Overdue --> InWork: Begin
    Overdue --> Planned: Put off
    InWork --> Done: Finish
    InWork --> Planned: Break off
    Done --> Done: Correct
    Planned --> Dropped: Drop
    Overdue --> Dropped: Drop
    Done --> [*]
    Dropped --> [*]
    InWork: In work
```

| State | The piece of servicing |
|---|---|
| Planned | is to be done on a day or at a mark that has not come yet |
| Overdue | was not done when it was due, and nobody has agreed to that |
| In work | is being done, and the element may be out of use |
| Done | is finished, and its entry shows what was found and changed |
| Dropped | is no longer to be done, and is kept with the reason |

## Transitions

Move a piece of servicing between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Plan | the agent, for whoever looks after the element | an element comes into use, a check calls for work, or the last round of a recurring work is done | what, when and by whom entered, where that person sees it in time |
| Begin | whoever does the work | the day or the mark has come, or the element is out of order | the day and the reason noted, and those affected told |
| Finish | whoever did the work; the agent, who completes the entry | the element works again, shown by a trial | the work done entered, those affected told, the next round planned where there is one, and each part used taken off the list of spare parts |
| Break off | whoever does the work | the work cannot be ended as planned, such as for want of a part | the element left in a state in which it can do no harm, what is missing and the new day entered, and those who wait for it told how they go on |
| Put off | whoever answers for the element; the agent, who records it | the day does not suit, or the work was missed | the new day with the reason, and what is done until then where the element could fail |
| Miss | the agent | the day has passed without the work and without a word | the one who was to do it asked, and where they are gone or silent, whoever answers for the infrastructure |
| Enter afterwards | the agent, on the word of whoever did it | work was done and not written down | what is known entered, and what is not known marked |
| Correct | the agent, on the word of whoever did the work | an entry proves wrong | the correction with the former entry still readable |
| Drop | whoever answers for the element; the agent, who records it | the element is withdrawn, or the work serves nothing any more | the reason recorded, and the spare parts kept for it given to another use |

## Work

Do the work on the record by the tasks of `infrastructure-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Before it runs out | Plan work on something that ends on a day, such as a certificate, so early that a failed attempt can still be repeated |
| Seen in time | Put what is due where the one who has to do it looks anyway, such as the tracker or a calendar, with someone who stands in |
| By a machine | You should have work done often carried out by a job, and look at intervals whether the job still runs |
| What was found | Write what was found before it was changed, also where the work was routine |
| Say nothing was found | Enter a check that found nothing too |
| As it was asked for | Hold the state against the infrastructure requirements, and not against the impression that all goes well |
| Twice the same | Look back when a fault comes, and where the same part has failed before, have the cause sought rather than repair it once more |
| Used, then ordered | Order a spare part on the day fewer than the least number are left |
| A version is a change | Where an element got a new version or another configuration, leave a line with its day in the record |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in each entry and in the record, complete as Content states |
| Every element | Check that each element that wears, runs out or can fail has its work due, or is named as needing none |
| Nothing overdue | Check that no day has passed without the work, a new day or a reason |
| Against the thing | Check some entries against the element, such as the date on a certificate or the number of a part |
| Followed up | Check that each thing a check called for was done or has a day |
| Spares there | Count the spare parts, and compare them with the list and with their least number |

## Relations

| Work product | Relation to the record |
|---|---|
| the infrastructure requirements | are what the state is held against, and say what a repair has to meet |
| the infrastructure description | says what an element is and how it is used, and refers to the record for what was done to it |
| the asset register | holds the number, the holder and the cost of the element, and whether it needs to be calibrated |
| the maintenance procedure | holds the steps of a work that recurs |
| the corrective action register | holds each corrective action on the infrastructure with its cause and whether it has helped; the record names it |
| the backup record | holds the backups made and restored |
| the infrastructure plan | takes from the record what is to be renewed |
| the incident report | tells of a failure that reached the customers |
| the maintenance strategy | says which preventive work is due on a product in use |
| the capacity plan | says when a service of the product gets short |
| the risk record | takes up the risk that an element fails |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
