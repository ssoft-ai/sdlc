---
name: personnel-record
description: Forms and keeps the personnel record, or personnel file - which roles and tasks a person is assigned to, since when, with how much of their time and which authority, on which terms they work, what they are qualified for, and the personal data the organization needs -, such as an entry in a personnel tool or a staff list, what it holds, its states, how it is checked, and an example. Use when someone joins, takes over or gives up a role, moves to another project or leaves, and this is written down; when it is asked who is assigned to what and with how much time; when data on a person are entered, corrected, shown to someone or deleted. Not for the detail of what someone has learned, for judging how well someone works, for planning whom to hire, for settling with someone what a new duty asks and gives, for the roles of a team as a whole, nor for the accounts of a product's users.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Personnel record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the personnel record - "the record" below: what the organization keeps on a person who works for it, the assignments first.
It takes the form the organization keeps such records in, such as an entry in a personnel tool or a folder for each person; a staff list is a view of several records.
The training record and the personnel evaluation record belong to it, and are other work products with their own readers.
The human resource management plan, the organizational structure description and the agreement a person works under are other work products too.
The terms and the tasks of `human-resource-management` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `human-resource-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets those who staff the work see who has which task and time for more, and lets the organization keep its word to the person.
It serves the outcomes people provided and skills developed.
It is read by the person, by whoever leads them, by those who staff the projects, and, for the pay and the private data, by those alone who need them for their work.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For a volunteer or someone engaged for a short time, a few lines are enough.
Where only a part is asked for, such as an assignment, hold the elements that part needs.
An element recorded elsewhere, such as in an agreement or a payroll program, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Person | always | who, by the name used at work, and by the number where the organization gives one |
| Contact | always | how others reach the person at work |
| Personal data | the organization has named a purpose for them, such as the pay or an emergency | each, such as the address, the date of birth or the marital status, with its purpose |
| Terms | always | as what the person works, such as employed, engaged through a firm or as a volunteer, from when and until when, for how much time, and the reference to the agreement where there is one |
| Grade and pay | the organization pays the person | the grade and the pay, or where they stand |
| Assignments | always | each role or task, in which project or team, from when to when, with how much of the person's time, and who decided on it |
| Responsibility and authority | always | for each assignment what the person answers for, what they may decide and who leads them, or the reference to where it stands |
| Qualification | always | the education, the experience, the skills with their levels and the training, or the reference to the training record |
| Evaluations | the person's work was evaluated | the date of each evaluation and the reference to it |
| Access | an assignment needs access rights | which, since when, and until when; or the reference to where they are granted |
| Told at the start | the person has to keep to something, such as the security policy | what they were told, on which threats and duties, when and by whom, and what they were given to keep to it |
| Handed out | the person was given something that has to come back | each thing, when it was given, and when it came back |
| Away | those who staff the work have to know it | from when to when, without the reason |
| Leaving | the person gives up a role or leaves | the last day, to whom each task went, what came back, that the access has ended, and what is still open |
| Kept by | always | who keeps the record, who may read each part, and how long each is kept |
| Changes | an entry was changed or corrected | what, when, and on whose word |

## States

```mermaid
stateDiagram-v2
    [*] --> Prepared: Open
    Prepared --> Active: Begin
    Prepared --> [*]: Give up
    Active --> Active: Change
    Active --> Active: Correct
    Active --> Active: Clear
    Active --> Closed: Close
    Closed --> Closed: Correct
    Closed --> Closed: Clear
    Closed --> Active: Reopen
    Closed --> [*]: Delete
```

| State | The record |
|---|---|
| Prepared | holds what is needed before the first day of someone who has agreed to come |
| Active | is what staffing, pay and access go by |
| Closed | takes no new assignment, as the person has left, and is kept as long as the organization has set |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent, on the word of whoever keeps the records | someone has agreed to work for the organization | the person, the terms and the readers entered, and what has to be ready on the first day passed to those who provide it |
| Begin | the agent, or whoever keeps the records | the person begins | the first assignment entered, what they were told and given entered, and the record shown to the person |
| Give up | whoever keeps the records | the person does not come | the record deleted, and what was prepared taken back |
| Change | the agent, on the word of whoever decides on it | an assignment, the terms or data of the person change | the entry made with its date, the former assignment ended with its handover, and those who staff or lead the person told what concerns them |
| Correct | the agent, on the word of whoever keeps the records | an entry is found wrong, such as by the person | the entry corrected with the date, and those told who acted on the wrong one |
| Clear | whoever keeps the records | the time of keeping of a part has ended, or its purpose has gone | the part removed, copies and views of it included |
| Close | whoever keeps the records | the person has left | Leaving complete, nothing left open without someone who has it, and the end of keeping entered for each part |
| Reopen | whoever keeps the records | the person comes back before the record is deleted | the terms, the data and the readers looked at anew with the person |
| Delete | whoever keeps the records | the time of keeping has ended for the last part | the record gone, copies and views of it included |

## Work

Do the work on the record by the tasks of `human-resource-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| A purpose first | Enter only what the organization has named a purpose for |
| What stays out | Leave out what the work does not need, such as the health, the beliefs, the family or the opinions of the person, and why they are away |
| From the person | Take data on a person from that person, and have them see what is entered |
| Parts by reader | Keep what everyone who staffs the work reads apart from the pay, the private data and the evaluations |
| No lasting copy | Do not put the record where a copy cannot be taken back, such as into the history of a repository, a chat or a tool of someone outside |
| Refer, do not copy | Refer to an agreement or a certificate, and do not copy it into the record |
| No more than asked | Where someone asks about a person, give what their task needs, and send whoever may not read it to the one who keeps the record |
| Lists for a purpose | Make a list of several people from the records with nothing beyond what its readers need |
| Made-up people | For a template, a trial of a tool or an example, make up a person |
| Leaving | When someone is to leave, take from the record the tasks, the access and the things that have to be settled by the last day |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Up to date | Check the assignments against the project plans and the organizational structure description |
| Time | Check that the shares of time of the assignments together are not more than the person works |
| Purpose | Check that each piece of personal data has its purpose, and that the purpose still holds |
| Readers | Check that those who can open the place of a part are those the record names for it |
| Nothing overdue | Check that no part has been kept beyond its time |
| Seen | Check that the person has seen the record since the last change of their data |
| Settled | Check that in a closed record each task, each access and each thing handed out has come to its end |

## Relations

| Work product | Relation to the record |
|---|---|
| the training record | holds what the person has learned and can do |
| the personnel evaluation record | holds how the person's work is judged |
| the organizational structure description | says what a role answers for, whoever holds it; the record says which roles this person holds |
| the human resource management plan | says which roles are to be filled, and by when |
| the project plan | says which people the work needs; the record says how much of their time is given to it |
| the commitment / agreement | is what the person has agreed to, such as an employment contract, and what the terms refer to |
| the commitment record | holds what was agreed with the person on a role or a duty beside the contract |
| the information security plan | says who grants and ends access, and what everyone has to be told |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
