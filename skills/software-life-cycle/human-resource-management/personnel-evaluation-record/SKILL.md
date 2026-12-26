---
name: personnel-evaluation-record
description: Forms and keeps the personnel evaluation record - what is expected of a person's work, what they have achieved and what not, how whoever leads them judges it, what the person says to it and what was agreed -, performance criteria and performance reviews included, what it holds, its states, how it is checked, and an example. Use when a performance review, an appraisal, a self-assessment or the talk at the end of a time on trial is prepared, written up, disputed or corrected; when it is set or asked what good work in a role is; when it is asked how someone's work was judged before; when a disciplinary measure is recorded. Not for what someone has learned, for choosing among candidates, for the review of a change or a document, for the figures of a team or a process, nor for judging a product or a supplier.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Personnel evaluation record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the personnel evaluation record - "the record" below: the evaluations of a person's work, one after the other, each with the expectations it was made by.
It takes the form the organization keeps such records in, such as notes of a yearly talk or an entry in a personnel tool.
The personnel performance criteria are the part of it that says what is expected; those that hold for everyone in a role may stand apart from it.
The personnel record, the training record and the evaluation report on a product, a process or a supplier are other work products.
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

The record lets a person know what is expected and how their work is seen, and lets those who decide on roles, learning or pay rest on what was found and not on an impression.
It serves the outcomes people provided and skills developed.
It is read by the person, by whoever leads them, and by those the organization has named; anyone else is told no more than their task needs, such as that someone has the competence for it.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For a small team, notes of a talk are enough.
Where only the criteria for a role are asked for, hold Expectations and Reliability, and the date from which they hold.
An element recorded elsewhere, such as the criteria for a role, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Person and role | always | whose work is evaluated, by the name the organization uses, and in which role |
| Period | always | from when to when the work is looked at, the date of the evaluation, and its state where it is not plain |
| Evaluated by | always | who judged, how they stand to the person, and who else was asked |
| Expectations | always | each result expected, how complete, exact, good and timely it has to be, when a task counts as done, and since when the person has known it |
| Reliability | always | what others have to be able to rely on, such as dates kept, trouble told early or being reached on duty |
| Circumstances | something the person could not change bore on the work | each, such as a changed task, a missing tool or a time away, without its private reason |
| Basis | always | what the evaluation rests on, and what it does not show |
| Achievements | always | each, with what shows it; or that there was none |
| Not met | an expectation was not met | which, where it showed, what it led to, and what brought it about as far as is known |
| Judgement | always | for each expectation whether it is met, and the judgement of the whole, given by whoever leads the person; where a scale is used, what its steps mean |
| Word of the person | always | what the person says to it, an objection and what became of it included, or that they did not want to say anything |
| Agreed | always | what follows, for the person and for those who lead them, by whom and by when; or that nothing has to follow |
| Next roles | the person wants another role, or one is thought of for them | which, and what they need for it |
| Earlier evaluation | there was one | what became of what was agreed, and what has changed |
| Disciplinary measures | the organization has decided on one | which, on what ground, by whom and when, the word of the person, and until when it stands in the record |
| Kept by | always | who keeps the record, who may read it, and how long an evaluation is kept |
| Corrections | an evaluation was changed after the person had it | what, when and why |

## States

The states below belong to a single evaluation; the record holds them one after the other.

```mermaid
stateDiagram-v2
    [*] --> Expected: Set the expectations
    Expected --> Expected: Note
    Expected --> Expected: Change the expectations
    Expected --> Draft: Evaluate
    Expected --> [*]: Give up
    Draft --> Given: Give
    Draft --> [*]: Give up
    Given --> Given: Follow up
    Given --> Given: Correct
    Given --> Disputed: Dispute
    Disputed --> Given: Settle
    Given --> [*]: Delete
```

| State | The evaluation |
|---|---|
| Expected | has not been made yet; the person knows what is expected, and what bears on it is noted |
| Draft | is being prepared, and is known only to those who prepare it |
| Given | was talked over with the person, and is what decisions may rest on |
| Disputed | is held to be wrong by the person, and no decision rests on what is in dispute |

## Transitions

Move an evaluation between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Set the expectations | whoever leads the person, with the person; the agent, who records them | the person takes a role, or a new period begins | the expectations recorded and in the hands of the person |
| Note | whoever leads the person; the agent, who records it | something happens that bears on an expectation, or the organization has decided on a disciplinary measure | what happened and when entered, and the person told at the time |
| Change the expectations | whoever leads the person, with the person; the agent, who records it | the work asked for changes | the change recorded with the date from which it holds, the work before it judged by what held then |
| Evaluate | the agent, or whoever leads the person | the period ends, the person changes the role, or a decision on them waits for it | a draft with what speaks for and against each expectation, and the questions for the talk |
| Give up | whoever leads the person | the person leaves before the evaluation is given, and nothing rests on it | the notes and the draft deleted |
| Give | whoever leads the person; the agent, who records it | the draft passes the checks below | the talk held, the judgement given, the word of the person and what was agreed entered, the record in the hands of the person, and the drafts and notes deleted |
| Follow up | those who took something on; the agent, who records it | something agreed is done or its date has passed | its state entered, and what is overdue put to whoever leads the person |
| Correct | whoever leads the person; the agent, who records it | a fact is found wrong | the correction noted, a judgement that rested on it given anew, and those told who decided by it |
| Dispute | the person | they hold the evaluation to be wrong, and a talk has not settled it | the objection recorded in their words and passed to someone other than the one who judged |
| Settle | the one the organization has named for it, other than the one who judged | the objection is with them and both sides have been heard, or the person takes it back | the result recorded with its reason, the evaluation changed where it was wrong, and the person told |
| Delete | whoever keeps the records | the time of keeping has ended | the evaluation gone, copies included |

## Work

Do the work on the record by the tasks of `human-resource-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Known before | Judge by no expectation the person did not know |
| Evidence, not verdict | Where you prepare an evaluation, set down for each expectation what speaks for it and against it, and mark every judgement you propose as a proposal |
| Not by counting | Do not take a count of activity, such as commits, lines, messages or hours, for a measure of the work |
| Whole period | Look at the whole period, and not only at the last weeks |
| Unseen work | Ask the person which of their work left no trace, such as help given to others |
| Done, not being | Write what someone did and what it led to, and not what kind of person they are |
| No surprise | Where you find something the person has not been told, say so to whoever leads them before the talk |
| Nobody else | Leave out how others in the team do, and name no one who does not have to be named |
| Private | Leave out private matters, such as an illness, also where they explain a result |
| Words of others | Give what a colleague said with their name only where they have agreed to it |
| Both sides | Ask the person what they need from those who lead them, and enter it under Agreed |
| A place of its own | Do not work on the record where others can read along, such as in an issue, a shared chat or a repository |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Each one judged | Check that each expectation has a judgement, or a word on why it could not be judged |
| Shown | Check that each statement on the work names a case by which the person can recognize it |
| In their hands | Check that nothing is held against the person that they could not change |
| Same for all | Check that someone else with the same results in the same role would be judged alike |
| Can be done | Check that what was agreed has a name and a date, and that those named have the time for it |
| Readers | Check that only those named can open the place where the record is kept |

## Relations

| Work product | Relation to the record |
|---|---|
| the human resource management plan | says how often and by whom work is evaluated, and holds the principles on rewards and careers |
| the organizational structure description | says what the role answers for, from which the expectations follow |
| the personnel record | holds the assignments and names the evaluations by date |
| the training record | tells what someone can do; the record tells what they have done with it |
| the training plan | takes up what was agreed to be learned |
| the evaluation report | judges a product, a process, a tool or a supplier, and not a person |
| the progress report; the process performance data | hold figures on a project or a process, which say little on a single person |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
