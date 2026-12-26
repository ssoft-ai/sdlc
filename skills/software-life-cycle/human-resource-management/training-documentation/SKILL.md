---
name: training-documentation
description: Forms and keeps training documentation - what people learn with and what is taught by -, such as slides, exercises with solutions, a tutorial with exercises, a workshop, a course, a hands-on lab, a script for a demonstration or notes for the trainer, what it holds, its states, how it is checked, and an example. Use when material for a training, an onboarding session, a workshop or a lecture is written, brought up to date, translated or judged, or when users, operators or colleagues are to be taught something with it. Not for looking up how a product is used, for deciding who is trained and when, or for a record of a lesson from the work.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Training documentation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the training documentation - "the documentation" below: the material by which people come to be able to do something.
It takes the form the teaching needs, such as pages, slides, exercises, a film or a prepared environment.
The training plan, the user documentation, the product operation guide and the knowledge management record are other work products.
The terms and the tasks of `human-resource-management` apply to it; the rules below add what concerns the documentation itself.

## Before the work

1. Where the rules of `human-resource-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The documentation lets those who learn practise until they can do it, and lets someone other than its author teach with it.
It serves the outcome skills developed.
It is read by those who learn, by themselves or in a group, and by those who teach.

## Content

Hold in the documentation each element below whose condition holds, complete as its last column states.
For a session among colleagues, a page with the exercise is enough.
Where only a part is asked for, such as an exercise, hold the elements that part needs.
An element recorded elsewhere, such as in the training plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | its title, its version or date, its state, whom to ask, and what it teaches about, with the versions it holds for |
| For whom | always | who learns with it, and what they have to know or be able to do beforehand |
| Goals | always | what one can do afterwards |
| Duration | always | how long it takes, as a whole and by part |
| Course | always | the subjects, such as the system, its use, its operation or its maintenance, in the order they are taught, each serving a goal |
| Explanations | a goal needs something to be understood first | as much as the exercises need, with an example |
| Exercises | those who learn are to be able to do something, and not only to know of it | for each goal, what is to be done, with what, and by what one tells that it has worked |
| Solutions | an exercise has an answer that is not plain from the result | the answer, and why, apart from the exercise |
| Usual mistakes | it is known where people get stuck | where, and what helps |
| What is needed | always | the tools, the accounts, the data, the environment and the rooms, how they are set up, and how they are put back afterwards |
| Warnings | an exercise can do harm | what, before the step it concerns, and what the exercise must not be done on |
| Notes for the one who teaches | someone else than its author may teach by it | what to say, to show and to ask, with the time for it, and what can be left out |
| Check of what was learned | the training plan asks for proof | the task, and what counts as reached |
| Going on | always | where to look things up later, and whom to ask |
| Parts | the documentation consists of several files or things | a list of them, with where each is |
| Courses offered | several courses are kept | each, for whom it is, and when and where it can be taken |
| Sources | material of others is used | which, from whom, and on what terms |
| Changes | the documentation has an earlier version | what changed from it |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InUse: Release
    Draft --> Dropped: Drop
    InUse --> Superseded: Supersede
    InUse --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InUse: In use
```

| State | The documentation |
|---|---|
| Draft | is being formed, or tried with a first group that knows it is a trial |
| In use | is taught with |
| Dropped | was given up before it was used |
| Superseded | is replaced by a later version |
| Ended | is no longer taught with, and nothing replaces it |

## Transitions

Move a version of the documentation between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a training needs material, and there is none that serves | a draft holding the elements known |
| Revise | the agent | what it teaches has changed, or those who learned or taught with it got stuck | a new version in Draft; the version in use stays so until the new one takes its place |
| Release | whoever answers for the training; the agent, who records it | the draft passes the checks below | the documentation available to those who learn and teach |
| Drop | the agent, on the word of whoever asked for it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is in use | the earlier version taken from where it is found by those who learn |
| End | the agent, on the decision of whoever answers for the training | its subject is gone, or nobody is trained by it any more | the documentation taken from where it is found, and references to it brought in line |

## Work

Do the work on the documentation by the tasks of `human-resource-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Material at hand | Look first for material that exists, such as the user documentation or a course, and adapt or refer to it |
| From the goals | Form the exercises from the goals before the explanations, and leave out what no exercise needs |
| Near the work | You should take cases from the real work of those who learn |
| Made-up data | Do not use data of real persons or real keys in an exercise |
| Safe to fail | Set up an exercise so that a mistake does no harm |
| One thing at a time | You should let each exercise add something new to what the one before has practised |
| Refer for the details | Refer to the documentation of the product for steps that change with it |
| For everyone | You should make it usable for those who see, hear or read the language less well |

## Checks

Check the documentation by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the documentation, complete as Content states |
| Goals and exercises | Check that each goal of being able to do something has an exercise that practises it, and that each part serves a goal |
| Gone through | Check each exercise and each solution by doing it as it is written, in the environment it names |
| Tried with someone | You should have someone from those it is for go through it, and take note where they get stuck |
| Time | Check that it can be done in the time it states |
| Up to date | Check that it agrees with the version of the product it names |

## Relations

| Work product | Relation to the documentation |
|---|---|
| the training plan | says who is trained with it, when and to what end |
| the training record | tells who has been trained with it |
| the user documentation; the product operation guide | hold the steps it practises |
| the training evaluation report | tells what has to change in it |
| the knowledge management record | holds a lesson that may become a part of it |

## Example

Where you form the documentation and the project sets no form of its own, read `references/example.md` and follow its form.
