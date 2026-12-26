---
name: validation-procedure
description: Forms and keeps the validation procedure - the script by which a product is tried with its users or in their work -, such as the guide of a usability session, the scenario of a pilot, the tasks given to beta testers or a validation test specification, what it holds, its states, how it is checked, and an example. Use when tasks or questions for users, a session guide, a demo in which the users try the product themselves, or instructions for beta testers are written, tried out or changed; when participants were led, or their results cannot be compared. Not for the steps of a test against requirements, choosing whom to try the product with and when, nor for what a trial showed.
metadata:
  sdlc-refines: validation
  sdlc-level: work-product
---

# Validation procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `validation` for its work product, the validation procedure - "the procedure" below: how a validation action is performed, so that each performance shows the same thing.
It takes the form those who perform it use, such as a page with a script, a checklist or a message to beta testers.
A validation test specification is this work product.
The validation plan, the software test procedure and the validation report are other work products.
The terms and the tasks of `validation` apply to it; the rules below add what concerns the procedure itself.

## Before the work

1. Where the rules of `validation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The procedure lets the product, and not the one who conducts the trial, produce the result.
It serves the outcomes validation performed and evidence provided.
It is read by those who conduct and observe the action, and in the part addressed to them by the participants.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.
An element recorded elsewhere, such as in the validation plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the name of the procedure, its version or its date, the action it is for with its method, and the item |
| Criteria | always | what is to be shown, and the result that counts as success |
| Conditions | always | what the action is performed in and with, such as the place, the devices, the environment and the data, and the state they are in at the beginning |
| Roles | always | who performs, conducts or observes, what each has to be able to do, and what each may do |
| Preparation | something has to be done before a performance | each step, with how one tells that it is done |
| Opening | people take part | what they are told, what is recorded of them, and what they are asked to agree to |
| Tasks | the participants are given tasks | each task as a situation and a goal in the words of the participants |
| Steps | something is done that is no task of a participant, such as a trial run beside the old system | each step in its order |
| Expected results | always | for each task or step, what shows that it succeeded |
| Help | the participants are given tasks | when and how they are helped, and how a task done with help is counted |
| Observations | always | what is written down, in which form, and in what wording |
| Questions | the participants are asked something | each question, and when it is asked |
| Stopping | an action can do harm, or can go on without an end | when it is stopped, and what is done then |
| Closing | something has to be put back or passed on | what is done with it, such as with the data, the accounts and the records |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Ready: Try out
    Ready --> Draft: Revise
    Draft --> Retired: Retire
    Ready --> Retired: Retire
    Retired --> [*]
```

| State | The procedure |
|---|---|
| Draft | is being formed or changed, and gives no results that count |
| Ready | is what the action is performed by |
| Retired | is no longer performed, and is kept with the results it gave |

## Transitions

Move the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or a validation action is to be performed by others or repeated alike | a draft holding the elements known |
| Try out | the agent; a person, where the procedure needs people | the draft passes the checks below | a run through the whole procedure, with what it showed to be wrong corrected; or the finding that it was not tried, named to those who use it |
| Revise | the agent | the procedure is found to lead, to confuse or not to show what it is for, or no longer fits the item or the plan | a draft open to change, the earlier text retrievable with the results it gave |
| Retire | the agent | the action is not to be performed again | the procedure no longer offered for use |

## Work

Do the work on the procedure by the tasks of `validation`; the steps below add what forming and keeping the procedure need.

| Step | What the agent does |
|---|---|
| Goal, not path | Where the procedure is to show whether the participants find the way themselves, give them the goal, and neither the path nor the words that stand on the screen |
| True to life | Take the situation of a task from the work or the life of the participants |
| Open questions | You should ask what the participants did and expected rather than whether they liked it or would use it |
| No help unasked | Have the one who conducts stay silent while a participant thinks, except as Help states |
| Seen apart from meant | Have an observation hold what was done and said, apart from what the observer concludes from it |
| Changed between performances | Where the procedure is changed after a performance that counts, in a way that can alter its results, keep the results before and after the change apart |
| Made-up data | You should use made-up data unless the action needs the data of the participants |

## Checks

Check the procedure by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the procedure, complete as Content states |
| Shows it | Check that the tasks, the steps and the observations let one tell whether each criterion is met |
| Not leading | Check that no text the participants hear or read gives away which answer is hoped for or, where they are to find the way themselves, how a task is done |
| Same for everyone | Check that another person could conduct the action by the procedure in the same way |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the validation plan | names the action, its participants and its criteria |
| the software test procedure; the system test procedure | show that the product meets its requirements, performed by someone who knows the expected path |
| the validation report | sums up the results, and names the version of the procedure |
| the problem report | holds a defect met on the way |

## Example

Where you form a procedure that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
