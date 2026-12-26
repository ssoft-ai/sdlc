---
name: project-plan
description: Forms and keeps the project plan, also called a project management plan or development plan - what a project, a release or a feature is to achieve, by which tasks, by whom, when, with what and at what cost -, such as a task list in an issue, a page with the milestones of the work or a plan agreed with a customer, what it holds, its states, how it is checked and changed, and an example. Use when a plan, a schedule, a network diagram, a breakdown or an estimate of the work is written, reviewed, changed or closed; when work is to be split into tasks; when it is asked how long work will take. Not for what a release contains and how it is rolled out, nor for reporting progress.
metadata:
  sdlc-refines: project-planning
  sdlc-level: work-product
---

# Project plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `project-planning` for its work product, the project plan - "the plan" below: what a project or a piece of it is to achieve, and by which work, by whom, when and with what; also called a project management plan or a development plan.
It takes the form the project keeps its plans in, such as a list of tasks in an issue, a page, a board of the tracker or a document for the acquirer.
The work breakdown structure, the schedule, the network diagram, the estimates and the budget are parts of the plan, wherever they are kept.
The release plan, the quality plan, the risk management plan, the configuration management plan and the progress report are other work products.
The terms and the tasks of `project-planning` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `project-planning` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets those who do the work know what is theirs and what waits for it, and those who answer for it see in time that something will not hold.
It serves the outcomes plans defined, roles defined, resources requested and plans activated.
It is read by the performers of the tasks, by those who provide people and means, by the project assessment and control process and by the acquirer.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a piece of the work is planned, such as a feature, hold the elements that piece needs, and take the rest from the plans in force.
An element recorded elsewhere, such as in the quality plan or the tracker, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what is planned, the version of the plan or its date, its state, who decides on it, and what changed since the version before |
| Goals | always | why the work is done, and what is to be true at its end, in a form by which one can tell whether it is reached |
| Scope | always | what belongs to the work, what a reader could expect and does not, and the reference to the requirements it is to meet |
| Results | always | each product the work delivers, the documents included, with what makes it acceptable, and, where it is handed over, to whom, when and how |
| Proof | the results have to meet requirements | how each requirement is shown to be met, those on safety and security included |
| Assumptions and constraints | the plan rests on something not yet certain, or something limits it from outside | each, such as a date, a budget or a technology given, with what changes where an assumption proves wrong |
| Way of working | always | the life cycle model with the stages, the processes and the activities carried out in each, and what is needed to pass from each to the next, the methods and tools, and why this way where others were weighed |
| Standards | the work keeps to standards or conventions, such as for notations and names | each |
| Reuse | something at hand could be used again, or a result is meant to be | what is reused or made for reuse, and who decides that by which criteria |
| Tasks | always | each task with its result, who performs it, and what it waits for, such as another task or a work product it needs |
| Estimates | always | the size or the effort of each task, what the estimate rests on and how sure it is |
| Schedule | always | the dates or the order of the tasks, the milestones, the tasks whose delay moves the end, what is awaited from outside, and the reserve |
| Start and end | the start and the end of each task are tracked, such as in a network diagram or a bar chart | for each, how long it takes, its planned start and end, the tasks before and after it with a delay due between them, and, once known, its actual start and end |
| Duties | several persons or groups take part | who decides on what, who answers for what, how the groups work together, and whom the project works with outside |
| Part of the acquirer and the users | they take part in the work | in what they take part, such as the requirements, reviews, audits, meetings, reports, changes, approval and acceptance; the means they provide; and the places and systems they give access to |
| People | the work needs people or skills it does not have | how many, with which skills, from when to when and from where, and the training needed |
| Means | the work needs something not at hand, such as an environment, a licence or a purchase | each, from when to when, who provides it, and the commitment given |
| Suppliers | a part of the work is done under a contract | who, what, how they are chosen, and how their work is followed and accepted |
| Costs | the work has a budget, or money has to be spent on it | the cost of the main tasks and purchases, the reserve, and when the money is needed |
| Risks | always | what is most likely to upset the plan and what is done about it, or the reference to the risk record |
| Keeping course | the work takes longer than a few days or is shared | how often the work done is compared with the plan and by whom, how far it may depart before something is done, and when the estimates are made anew |
| Changes | always | how a change of the goals, the scope or the dates is asked for, and who decides on it |
| Other plans | another plan governs a part of the work, such as quality, configuration, verification, information or security | the reference to each |
| Access | a performer needs an access they do not have, or a part of the work is kept from others | who may reach what, and who grants it |
| Communication | someone outside the performers has to know how the work goes | who learns what, when and from whom |
| References | the plan rests on documents or terms its readers may not know | each, with where it is found, and each departure from one with its reason |
| End | the plan covers the end of a project | what is handed over and to whom, what is kept, where the people go next, and how the project looks back on its goals, its way of working and its lessons |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed; no work is directed by it |
| In force | is what the work is directed by and assessed against |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer directs work, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | work is to be planned, or work under way has no plan and needs it | a draft holding the elements known, what is still open marked |
| Put in force | the party that decides on the plans of the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the approved plan kept as the baseline, and those with a task or a duty in it informed; for a piece of work that changes no plan in force, the decision to do it is the decision on its plan, and no baseline is needed |
| Revise | the party that decides on the plans of the project; the agent, who records the decision | a change of what was approved, such as the goals, the scope or the dates, passes the checks below and is presented for the decision, or is what the party that decides asked for | the change recorded with its reason, its effect and the decision, the earlier version retrievable, and those it concerns informed |
| Drop | the agent, on the decision that drops it | the work is not going to be done | the reason recorded, and what was requested for it given back |
| End | the agent; where the work is stopped before its goals are reached, on the decision that stops it | the goals are reached, or the work is stopped | the end recorded with its date and what was reached, and what is still open passed on |

## Work

Do the work on the plan by the tasks of `project-planning`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the result back | You should begin with the results and derive the tasks from them |
| Size of a task | You should make a task small enough that one can tell within days whether it is done |
| Whole task | Name for each task a result someone else can check |
| What is easily missed | You should look for the work between the obvious tasks, such as setting up the environments, migration, documentation, review, rollout and the work of others |
| Order | You should place early what is least known |
| Dates from the work | Derive the dates from the effort, the order and the time the performers have |
| Date given | Where a date is given from outside, say what can be done by it and what cannot |
| Estimate of whom | You should have an estimate made or confirmed by the one who performs the task |
| Progress apart | Mark the state of a task without changing the date planned for it |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element the plan has to hold by Content stands in it, complete as Content states |
| Goals covered | Check that the tasks together bring every result, and that each task serves one |
| Order holds | Check that no task begins before what it waits for is done |
| Load | Check that no performer has more work at a time than they can do, their other work included |
| Agreed | Check that everyone with a part in the plan, those outside the project included, has agreed to it, or that the plan marks the agreement as open |
| Plans agree | Check the dates, the content and the duties against the other plans the project has in force |

## Relations

| Work product | Relation to the plan |
|---|---|
| the requirements | say what the results have to meet |
| the release plan | says what a release contains and how it is rolled out, by the date the plan sets |
| the product release strategy | sets the order of the releases the plan gives dates to |
| the implementation plans; the integration plan; the verification plan; the installation plan | plan a part of the work in detail |
| the quality plan; the risk management plan; the configuration management plan | say how the project assures its quality, handles its risks and keeps its products and changes |
| the infrastructure plan | says how and by when the environment and the tools the work needs are set up |
| the reuse plan | says when the project has to reuse an asset, and which assets there are for it |
| the project authorization record | gives the project its lead, its means and its authority, within which the plan is made |
| the communication procedure | says who hears what, when and by which means, where this does not stand in the plan |
| the resource request | asks for the people and the means the plan names |
| the commitment record | holds what others have promised to the project, and until when |
| the human resource management plan | says how the people come to be there whom the plan needs |
| the progress report | compares the work done with the plan |
| the organizational structure description | says who leads whom and which role answers for what beyond the tasks of the project |
| the change request | asks for a change of the plan in force |
| the contract | sets what the plan has to keep to, where the work is done for an acquirer |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
