---
name: process-description
description: Forms and keeps the description of a process - what a recurring kind of work is for, what it needs and gives, what is done in it and by whom -, such as the description of code review, of onboarding or of handling requests, a workflow page or a process of a quality system, what it holds, its states, how it is checked, and an example. Use when it is written down, changed or compared with practice how such work is done; when it is unclear where a process begins or ends, who takes part, or what it hands on. Not for the rules of a whole project, for the exact steps of an operation, or for the tasks of a certain piece of work.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Process description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the process description - "the description" below: a kind of work that comes again and again, told so that others do it to the same end.
It takes the form the project keeps its rules in, such as a page, a diagram with a table or an entry in a process tool.
The life cycle policy and procedure, the software test procedure, the maintenance procedure and the project plan are other work products.
The terms and the tasks of `life-cycle-model-management` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets those who take part in a process reach the same result each time, see what others wait for, and tell what to change when it does not work.
It serves the outcomes authority defined, processes maintained and improvements implemented.
It is read by those who carry the process out, by those of the processes beside it, by those who plan a project, and by those who measure or assess the process.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
For a process of few people, a page is enough.
Where only a part is asked for, such as who takes part, hold the elements that part needs.
Say what is to be reached and done, and leave the exact steps to a procedure, unless their order matters.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the name of the process, as a noun, the version or date of the description, its state, and who approved it |
| Purpose | always | in a sentence, what the process is for |
| Outcomes | always | what is so once it has succeeded, each a single state that can be seen and is needed for the purpose, not as a document written |
| Bounds | always | what sets it off, what has to hold before it begins, and by what one tells that it has ended |
| Activities | always | what is done, down to the tasks where those who do it need them, so that together they reach every outcome |
| Order | something has to come before something else | what, and why |
| Roles | always | who does each activity, who checks and who decides |
| Takes and gives | always | what it needs and from where, and what comes out of it and for whom, with which result comes from which need |
| Neighbours | another process, a team or a party outside has a part in it | each, with what passes between them and how |
| Time | others wait for the process | how long it, or its parts, usually take or may take |
| Quality | always | what is expected of its results |
| Measures | the project follows how well the process works | each, with the value expected, the baseline it is compared with, where there is one, and the goal of the organization or of the project it serves |
| Tools and methods | the process uses some | each, with what for |
| Limits | something binds how the process is carried out, such as an agreement, a law or a rule of the organization | each, with its source |
| Adaptation | the process may be carried out in another way in some cases | in which, what may change, and what may not |
| Origin | the process follows one taken over from outside, such as from a standard | which, and where it departs from it |
| When it does not work | always | what to do where the process cannot go on, and who is asked |
| Changes | the description has an earlier version | what changed from it, and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The description |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the work follows |
| Dropped | was given up before it came into force, and is kept with the reason |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, with no description in its place, and is kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a description is asked for, or the user agrees to form one where the process has none | a draft holding the elements known |
| Revise | the agent | the process is to go differently, or goes differently already | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | the party that sets the project rules; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those who take part in the process told what is different and from when |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | the agent, on the decision that ends it | the process is no longer carried out | the end recorded with its date, and those who relied on its results told |

## Work

Do the work on the description by the tasks of `life-cycle-model-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Go and see | Find out how the process goes in fact, from its records and from those who carry it out |
| Both told apart | Where the process is to go in another way than now, say which of the two you describe |
| Bounds by the result | You should set the bounds of a process where it hands on a result others need |
| Purpose, not a summary | Do not list the activities in the purpose |
| Outcomes first | You should settle the outcomes before the activities |
| Free in the how | Leave the way open where different ways reach the outcome |
| A drawing | You should show with a drawing a process that branches or passes between many hands |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the description, complete as Content states |
| Outcomes and purpose | Check that the outcomes together are enough for the purpose, and that none is there without need |
| Outcomes and activities | Check that the activities together reach every outcome |
| Nothing from nowhere | Check that everything an activity needs is an input or comes from another activity |
| Someone for each | Check that each activity has someone who does it, and each result someone who needs it |
| A case followed | Check the description against a recent run of the process, and with those who took part |
| Neighbours agree | Check that the descriptions of the processes beside it name the same things passed on |

## Relations

| Work product | Relation to the description |
|---|---|
| the life cycle policy and procedure | says where in the work the process applies |
| the maintenance procedure; the software test procedure; the other procedures | tell the exact steps of an operation within a process |
| the measurement plan | holds how the measures of the process are taken |
| the improvement plan | changes the process; the description is brought in line with it |
| the project plan | takes the process, adapted where it permits, for a project |

## Example

Where you form the description and the project sets no form of its own, read `references/example.md` and follow its form.
