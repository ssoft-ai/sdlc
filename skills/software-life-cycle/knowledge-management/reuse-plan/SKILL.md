---
name: reuse-plan
description: Forms and keeps the reuse plan - what an organization reuses across its products, what this is to bring, which rules its projects follow, who makes and pays for the shared parts and by when -, such as a reuse strategy, a reuse policy, the plan of a reuse or inner source program, or a plan to work out what a family of products has in common (domain engineering plan), what it holds, its states, how it is checked, and an example. Use when several teams or products are to stop writing the same thing, share code, designs, tests or templates, or build on a common platform; when it is set whether a project has to take a shared part or may write its own; when such a program is proposed, funded, changed or ended. Not for the choice of a part for a single product, for how shared parts are let in, versioned and retired, nor for the plan of a single project.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Reuse plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the reuse plan - "the plan" below: how the organization goes about reusing across its projects what it makes.
It takes the form the organization keeps its plans in, such as a page that the teams share.
The reuse strategy, the reuse policy, the plan of the reuse program and the domain engineering plan are parts of it, and may stand apart from it.
The asset management plan, the reuse proposal, the domain model and the project plan are other work products.
The terms and the tasks of `knowledge-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan has the organization decide once what is worth sharing and who pays for it, so that no project carries it alone.
It serves the outcomes strategy defined, knowledge developed and knowledge available.
It is read by the projects it binds, by those who make and keep the shared parts, and by those who back and steer the effort.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the rules for projects, hold the elements that part needs.
An element recorded elsewhere, such as in the asset management plan, needs only a reference.
A small organization may hold the plan and the asset management plan in a single page.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whose plan it is, its version or its date, its state, who decides on it, and what changed since the version before |
| Goals | always | what reuse is to bring and by when, the goals on the way, what is expected of the parts offered, and by what one tells of each whether it is reached |
| Reach | always | in which projects, product lines and kinds of artifacts reuse takes place, such as requirements, designs, code, tests or documents, and what the plan leaves out |
| Approach | always | the way reuse is brought in and kept going, such as what comes first; where another way was open, what they were judged by and why this one was taken; and what limits it |
| Domains | products share a field in which they have much in common | each field, with what reuse can bring there and which comes first |
| Commitment | always | what the organization binds itself to, such as that parts are made for reuse and maintained beyond the project that needs them first, and when it confirms its backing |
| Rules for projects | always | when a project has to look for an asset, when it has to take one, when it may go its own way, and who decides on an exception |
| Choice of elements | always | by what an element is chosen to be reused; and each element chosen with what it is, what it suits, how it is obtained and used and what limits its use and its change, or the reference to its specification |
| Rules for making | parts are made for reuse | what has to be stated of each part, which quality and reliability it has to show, how it is named and documented, and how far a change may ask something of its users |
| Way of using | always | how a project finds, proposes, tries and takes in an asset, follows its versions and tells how it went |
| Store and tools | always | where the assets are kept and with which tools they are found, put in and taken, or the reference to the asset management plan |
| Roles | always | who sponsors reuse, who runs it, who steers it and with which authority, who supports it with what, and who takes part, such as asset managers, domain engineers, developers and operators |
| Activities | always | each step by which reuse is brought in and kept going, with who takes it, by when, and what it leaves |
| Domain engineering | what the systems of a field have in common is worked out | for which field and which products, the steps with who takes them, the forms in which the models and the architecture are written, who reviews them, and to whom they are handed over |
| Problems and changes | always | how a problem or a change request on the program, on an asset or on the models of a field is received, analysed and settled, and how the asset manager and the users hear of it |
| Means | always | the time, the money, the people, the tools and the training the plan needs, with who provides each |
| Readiness | it was assessed how far the organization is ready to reuse | what was found lacking, and what the plan does about each, or the reference |
| Following up | always | what is recorded on the way, when it is judged whether reuse reaches its goals, by whom, and who receives the result |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Confirm
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and binds no project |
| In force | is what the projects and those who make shared parts work by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for a plan, or agrees to one where products are seen to make the same thing | a draft holding the elements known, what is made more than once or copied first |
| Put in force | the party that decides for the projects it binds; the agent, who records the decision | the draft passes the checks below, was reviewed with those who steer reuse and the managers concerned, and is presented for acceptance | the acceptance and the means granted recorded, and the projects it binds and everyone with a duty in it told |
| Confirm | the party that backs the plan; the agent, who records the answer | the time for it has come, or time or money the plan needs is taken away | the answer recorded with its date, and Revise or End begun where the backing is less or gone |
| Revise | the party that decides for the projects it binds; the agent, who records the decision | a change of the plan passes the checks below and is presented for the decision, such as after an evaluation of reuse or where projects keep asking for the same exception | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns told |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted or finds no backing | the reason recorded, and those who had agreed to a duty told |
| End | the agent, on the decision that ends it | the effort has done its work, is no longer backed, or another plan takes the place of this one | the end recorded with its reason, each asset in use left with a maintainer or on its way to retirement, and the projects told which rules no longer bind them |

## Work

Do the work on the plan by the tasks of `knowledge-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From what is copied | Start from what the products have copied from each other or made more than once |
| Users first | Plan a part for reuse only where a product needs it now and it can be named which other is going to use it |
| Small beginning | You should begin with a field or a part, and widen the plan when that has been used |
| Whole cost | Set against what reuse saves also what it costs to make a part fit for others, to move the products to it and to maintain it |
| Used, not offered | Set the goals by what is used and what it brings, not by how much is offered |
| Way around | Give each rule that binds a project a way to an exception |
| Time that is there | Plan no duty for which nobody has agreed to give the time |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Goals can fail | Check that of each goal it can be told whether it is reached |
| A project can follow it | Take something a project is about to make, and check that the plan says what the project has to do |
| Adds up | Check that the parts of the time and of the money add up, and that the dates fit each other |
| Worth it | Check that what reuse is expected to bring outweighs what it costs, or that the plan says why it is wanted all the same |
| Backed | Check that everyone with a duty has agreed to it |
| Can reach the goals | Check that the activities, when done, lead to each goal |
| Agrees with the others | Check the plan against the asset management plan and the plans of the projects it binds |

## Relations

| Work product | Relation to the plan |
|---|---|
| the asset management plan | says how the assets are taken in, kept and retired; the plan says what is reused and by whose effort |
| the reuse proposal | asks to reuse something in a project, by the rules of the plan |
| the asset specification | describes an element the plan has chosen |
| the domain model | is what the domain engineering planned leads to |
| the process assessment report | tells how far the organization is ready to reuse |
| the reuse evaluation report | tells whether the goals of the plan are reached |
| the project plan | holds the steps a project takes for the plan, and the assets it reuses |
| the decision record | holds the decision where a project goes its own way and this binds it for long |
| the training plan | holds the training the plan asks for |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
