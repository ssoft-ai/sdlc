---
name: training-record
description: Forms and keeps the training record, or skill record - what a person has learned, by which training or practice, and what they can do now -, such as a list of completed courses, a certificate register or the skill matrix of a team, what it holds, its states, how it is checked, and an example. Use when a completed training, an instruction or a certificate is recorded; when it is asked who can do or may do what, whose certificate runs out, or where a team lacks a skill; when a skill matrix is made. Not for planning the training, for the material it uses, or for judging a person's work.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Training record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the training record - "the record" below: what is known of the skills of a person and how they came by them.
It takes the form the organization keeps such records in, such as an entry in a personnel tool, a file for each person or a table for a team; a skill matrix is a view of several records.
The training plan, the personnel record, the personnel evaluation record and the training evaluation report are other work products.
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

The record lets those who staff a task find someone who can do it, and lets the person show what they have learned.
It serves the outcomes people provided and skills developed.
It is read by the person, by those who staff and plan, and by those who have to show that people were trained.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For a small team, a table is enough.
Where only a part is asked for, such as who can do a certain task, hold the elements that part needs.
An element recorded elsewhere, such as in a personnel tool, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Person | always | who, by the name or the number the organization uses |
| Role | a role of theirs asks for certain skills | the role, and the skills it asks for |
| Training completed | always | each training with its title or subject, the date and the length, and who gave it |
| Mentoring and practice | something was learned at work or from a mentor | what, with whom and in which time |
| Education and experience | it bears on the work | the education, and the experience from before |
| Certificates and examinations | a certificate is held or an examination was taken | which, who issued or held it, when, with what result, and until when it holds |
| Skills now | always | each skill that bears on the work, and its level |
| Levels | the record names levels | what each means, by what someone at it can do |
| Shown by | always | for each skill, by what it is known, such as a task done, a test, a certificate or the word of the person, and since when |
| What is missing | a skill the role asks for is not there | which, and the plan by which it is gained |
| Requests | a training was asked for | each request, with its date and its state, such as open, granted or refused |
| To be renewed | a training, an instruction or a certificate has to be repeated | by when |
| Kept by | always | who keeps the record, who may read it, and how long it is kept |
| Corrections | an entry was corrected | what, why and when |

## States

```mermaid
stateDiagram-v2
    [*] --> Kept: Open
    Kept --> Kept: Enter
    Kept --> Kept: Correct
    Kept --> Closed: Close
    Closed --> Kept: Reopen
    Closed --> [*]: Delete
```

| State | The record |
|---|---|
| Kept | is brought up to date with each training, and is what staffing goes by |
| Closed | is no longer brought up to date, as the person has left, and is kept as long as the organization has set |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent, on the word of whoever keeps the records | someone takes on a role, or their skills are to be known | the person, the skills known and who may read the record entered, and the person told |
| Enter | the agent, or whoever keeps the records | a training is asked for or completed, a request for one is decided, a skill is shown or lost, or a certificate is issued or runs out | the entry made with its date and, for a training, a skill or a certificate, with what shows it |
| Correct | the agent, on the word of whoever keeps the records | an entry is found wrong, such as by the person | the entry corrected, with the reason and the date |
| Close | whoever keeps the records | the person leaves | the date of closing and the end of keeping entered |
| Reopen | whoever keeps the records | the person comes back before the record is deleted | the person told, and the skills looked at anew |
| Delete | whoever keeps the records | the time of keeping has ended, or the organization decides so | the record gone, copies and views of it included |

## Work

Do the work on the record by the tasks of `human-resource-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Only what bears on the work | Enter only what the staffing or a requirement needs |
| With the person | Have the person see their record, and ask them what is missing or wrong |
| Attended is not learned | Keep apart that someone took part and that they can do it |
| No judgement of the work | Leave out how well someone works; that belongs to the personnel evaluation record |
| Where it is kept | Ask where records of people are kept before you put a name and a skill into a file others can read |
| A view for others | You should show to those who only need to find someone the skills, and not the whole record |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Shown | Check that each skill has something that shows it, or is marked as the person's own word |
| Current | Check that no date of renewal has passed without a word on it |
| Fits the role | Check the skills against what the role asks for |
| Closed to others | Check that only those named can open the place where the record is kept |

## Relations

| Work product | Relation to the record |
|---|---|
| the training plan | says what is to be learned; the record says what has been |
| the personnel record | holds the training record with what else is kept of the person |
| the personnel evaluation record | holds how someone's work is judged |
| the training evaluation report | draws on the records to tell what a training has brought |
| the knowledge repository | receives who knows what, as far as the person's records may be shown |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
