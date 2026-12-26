---
name: training-plan
description: Forms and keeps the training plan, or skills development plan - who is to be able to do what, by when, how they learn it, and how one sees that they can -, such as an onboarding plan or checklist for a new colleague, a plan to spread know-how that only a single person has, the training of operators or users before a rollout, or the yearly plan of a team, what it holds, its states, how it is checked, and an example. Use when someone has to be brought up to a role or a task, when a team lacks a skill, or when training is planned, bought, changed or judged. Not for the material a training uses, for the record of who has learned what, or for hiring.
metadata:
  sdlc-refines: human-resource-management
  sdlc-level: work-product
---

# Training plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `human-resource-management` for its work product, the training plan - "the plan" below: how people come to be able to do what their work asks of them.
It takes the form the project keeps such plans in, such as a page, a checklist for a newcomer or a part of the project plan; an onboarding plan is a form of it.
The training strategy may stand in the plan or apart from it.
The training documentation, the training record, the project plan and the user documentation are other work products.
The terms and the tasks of `human-resource-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `human-resource-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets those who learn know what is expected of them, those who teach keep the time for it, and those who rely on the skill know from when it is there.
It serves the outcomes people provided and skills developed.
It is read by those who learn and teach, by whoever provides the time and the money, and by the project planning and transition processes.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
For a person who joins a small team, a checklist is enough.
Where only a part is asked for, such as the first week of a newcomer, hold the elements that part needs.
An element recorded elsewhere, such as in the training strategy, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whom the plan is for, its version or date, its state, and who has agreed to it |
| Need | always | what the work asks for that those concerned cannot do yet, and what happens without it |
| People | always | who is to be trained, or which groups and roles, managers included |
| Results | always | what each is able to do afterwards, in a form that can be seen, and at which level |
| What is there already | always | what those concerned can do and know now, or how this is found out |
| Subjects | always | what is learned, in which order where it matters |
| Way of learning | always | how, such as by doing it with someone, by a course, by reading or by a mentor, and why so where another way was at hand |
| Dates | always | when each part begins and ends, and from when others can rely on the skill |
| Those who teach | always | who teaches, accompanies or answers questions |
| Means | always | the time of those who learn and teach, the materials, the rooms, the accounts and the money, and who has agreed to them |
| Preparation | something has to be made, bought or set up first | what, by whom and by when |
| Training from outside | a course or a trainer is bought | which, from whom, and by when it is ordered |
| Proof | always | how and when one sees that the results are reached, who judges it, and what follows if they are not |
| Judging the training | the training is given again, or costs more than a few days | how one finds out what it has brought, and when |
| Keeping it up | a skill fades or its subject changes | when it is practised or learned anew |
| Risks | something may keep the plan from its results | each, with what is done about it |
| Strategy | no strategy for developing skills stands apart, and training goes on beyond this plan | how needs are found, how training is made, bought or got in another way, by which criteria these ways are weighed, and how it is given |
| Changes | the plan has an earlier version | what changed from it, and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Dropped --> [*]
    Completed --> [*]
    Stopped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is being carried out |
| Dropped | was given up before it came into force, and is kept with the reason |
| Completed | has been carried out, and it is known who has reached the results |
| Stopped | was given up on the way, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | someone needs a skill for their work, or a plan is asked for | a draft holding the elements known |
| Put in force | whoever leads those concerned and provides the means; the agent, who records the decision | the draft passes the checks below and those who learn and teach have been asked | the decision recorded, and everyone who takes part told |
| Revise | whoever put the plan in force; the agent, who records the decision | the plan has to change, such as when someone learns faster or slower than expected, or the need changes | the change recorded with its reason, the earlier text retrievable, and those concerned told |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Complete | the agent | the proof has been judged for everyone the plan is for | the training record brought up to date, what is still missing named, and those who waited for the skill told |
| Stop | the agent, on the decision that stops it | the need has gone, or the means have | the reason recorded, and what has been learned entered in the training record |

## Work

Do the work on the plan by the tasks of `human-resource-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the work | Derive the results from what the work asks for, not from the courses there are |
| Is it a lack of skill | You should ask first whether something other than a skill is missing, such as time, a tool, access or a clear description |
| Asked | Ask those concerned what they can do already and how they learn best |
| By doing | You should have a skill practised on real or lifelike work, soon after it is explained |
| In steps | You should let someone watch first, then do it accompanied, then alone |
| Time set free | Name the work that waits while people learn and teach |
| Not a secret test | Tell those who learn beforehand how the result is judged |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Results and need | Check that whoever reaches the results can do what the need asks for |
| Results and proof | Check that the proof shows the doing, and not only that someone was there |
| Can be done | Check that those who learn and teach have the time on the dates named |
| In time | Check that the skill is there before the work that needs it begins |

## Relations

| Work product | Relation to the plan |
|---|---|
| the training documentation | is what the training is given with |
| the training record | tells who has learned what |
| the knowledge management strategy | says how knowledge is kept and shared, and which training those who contribute and use it need |
| the training strategy | sets how training is found, made and given, where it stands apart |
| the training evaluation report | tells what a training has brought |
| the human resource management plan; the project plan | tell which people and skills are needed and when |
| the installation plan | says when the operators and the users have to be trained |
| the acquisition plan | holds the training that is bought |

## Example

Where you form the plan and the project sets no form of its own, read `references/example.md` and follow its form.
