---
name: architecture-description
description: Forms and keeps the architecture description, the record of the architecture of a system or of its software - its parts and what each answers for, how they work together, what lies outside, the principles and decisions behind it and the views that show it -, what it holds, its states, how it is checked and changed, and an example. Use when an architecture document, a high-level design or a system design is written, reviewed, updated, split or retired; when a diagram of the parts of the software is drawn or found out of date; when someone new has to understand how a system is built. Not for working out or comparing the solutions, nor for the design inside a part.
metadata:
  sdlc-refines: architecture-definition
  sdlc-level: work-product
---

# Architecture description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `architecture-definition` for its work product, the architecture description - "the description" below: the record of the architecture of a system or of a software item, on which its parts are designed, built and changed.
An element of the system, such as a program, a device, a service or people, is "a part" below.
It takes the form the project keeps its architecture in, such as a page beside the code, a set of diagrams or a model.
The decision record, the interface description, the software design description and the system element description are other work products.
The terms and the tasks of `architecture-definition` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `architecture-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets those who change a part know what the whole expects of it, and those who decide see what a change would touch.
It serves the outcomes concerns addressed, viewpoints developed, context defined, views developed, concepts allocated, elements defined, aligned with the requirements, traceability developed and baseline achieved.
It is read by those who specify, design, build, integrate, verify, operate and maintain the parts, and by the stakeholders who agree to the architecture.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
Where only a view or a part of the architecture is asked for, such as a diagram of the modules, hold the elements it needs.
An element recorded elsewhere, such as in a decision record or an interface description, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the system or the software item described, the version and the state of the description, who formed it and who agreed to it, and what changed since the version before |
| Terms | a term is not plain to the readers | its meaning |
| Purpose and context | always | what the system is for, what belongs to it and what does not, and the people and systems it works with, with what passes between them |
| Stakeholders and concerns | always | those the architecture matters to, such as users, developers, operators or acquirers, and for each concern whose it is, what the architecture means for it and where the description answers it |
| Drivers | always | the requirements, constraints and assumptions that shape the architecture, by reference to where they stand |
| Views | always | the views that together answer every concern, each with its name and the kind of question it answers, and which parts of different views are the same where the names do not tell |
| Conventions | a view does not explain itself, or its kind was chosen among others | for each kind of view, how it is drawn, read and used to analyse and evaluate the architecture, and why it was chosen, or the reference to the convention the project uses |
| Parts | always | each part at the level described, with what it answers for, what it leaves to others and the properties that matter to them, such as performance, capacity, protection or the commands it takes |
| Relations | the system has parts that rely on each other | which part uses, calls or holds which other, and the interfaces between them, each with the reference to its description where it has one |
| Working together | always | how the parts carry out the main uses, what happens when a part or a neighbour fails, and how it comes back |
| Placing | the system runs in a place that has to be prepared, or its parts run apart | where each part runs, and what it needs there, such as capacity, settings or access |
| Data | the system keeps or passes on data | which part owns which data, and the reference to its design |
| Work of people | people carry out a part of the work of the system | the steps they do, and where these meet the software |
| Principles | always | the rules by which the system is divided and by which it may grow, so that a later change can be judged by them |
| Cross-cutting solutions | a solution holds for several parts | each, such as for security, errors, logging or configuration |
| Allocation | always | each requirement with the parts that meet it, and how for those that shape the architecture, or the reference to the traceability record |
| Reuse | a part is taken from elsewhere or meant for use elsewhere | each such part, with its source or its other users |
| Decisions | always | the decisions that would be costly to change, each with its reason and the alternatives rejected, or the reference to its record |
| Family | the architecture is one of a family of systems, or follows a reference architecture | what is common, and what this system does otherwise |
| Known gaps | a problem of a view is known, such as a gap or a disagreement with another, or the system as built departs from the description | each, with what is to be done about it |
| Evaluation | always | its results and the risks found, or the reference to them |

## States

The states below belong to a version of the description.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Evaluated: Evaluate
    Evaluated --> Reviewed: Review
    Evaluated --> Draft: Rework
    Reviewed --> Draft: Rework
    Reviewed --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Evaluated --> Retired: Retire
    Reviewed --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the description |
|---|---|
| Draft | is being formed or revised; its new and changed content is not yet evaluated |
| Evaluated | has its architecture evaluated, with no problem left open but those under Known gaps |
| Reviewed | has passed the reviews the step Reviews of `architecture-definition` requires |
| Baselined | is accepted; the parts of the system are designed, built and changed to this version |
| Superseded | is replaced by a later version, and is kept as a record |
| Retired | is no longer in force, and is kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an architecture is defined or changed, or an architecture in use has no description and the work needs it | the first version in the place the project keeps its architecture in, with its identification and what is known |
| Evaluate | the agent | each element Content requires is recorded | the results of the evaluation steps of `architecture-definition` recorded, no problem left open but those under Known gaps, and the checks below passed |
| Review | those conducting the reviews the step Reviews of `architecture-definition` requires | the version is evaluated | the review minutes of each review passed; where the step requires none, nothing further |
| Rework | the agent | a problem is found in a version not yet baselined, or something it rests on changes | the problem or the change recorded, and the parts it concerns open to change |
| Baseline | the agent, through the configuration management process | the version is reviewed | the baseline identified with its version, and those who work to it informed |
| Revise | the agent | a change of the architecture is approved, a decision to keep the system as built where it differs from the description included | a new version in Draft holding the change; the baselined version stays in force until the new one is baselined |
| Supersede | the agent, through the configuration management process | a later version is baselined | the version kept with its baseline |
| Retire | the agent, on the decision that retires it | the system is retired, or another description takes over | the version marked no longer in force and kept with its baselines |

## Work

Do the work on the description by the tasks of `architecture-definition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the system | Where the system exists, take its architecture from what shows it as it is, such as its code, its configuration or those who run it, not from an older document |
| Not to be established | Where something Content requires can no longer be established, such as a reason or a requirement, write that it is not known |
| Where they differ | Where the system differs from the description in force, name it to the user |
| Description follows a decision | Change the description to match the system only on a decision |
| Whole first | You should begin with the whole and its surroundings, and go into a part only after that |
| Level | Leave to the design of a part what no other part relies on |
| Told and drawn | Say in words what a diagram shows that matters |
| As it is, as it is to be | Mark what does not exist yet |
| With the change | Where a change of a part makes the description wrong, change the description with it |
| Extent | You should give the description the extent the system needs, such as a diagram with a page of text for a small one |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element Content requires stands in the description, complete as Content states |
| Concerns answered | Check that each concern is answered in a view |
| Views agree | Check that a part, a relation or a name is the same in every view, or that the difference stands under Known gaps |
| Agrees with the system | Where the system exists, check the parts and the relations against its code and its configuration |
| Judges a change | Check by a likely change that the description tells which parts it touches |

## Relations

| Work product | Relation to the description |
|---|---|
| the system requirements specification; the software requirements specification | hold the requirements it allocates |
| the decision record | holds a decision of the architecture with its alternatives |
| the analysis report | holds the results a choice of the architecture rests on |
| the interface description | describes an interface it names |
| the software design description; the database design; the system element description | design a part within it |
| the infrastructure description | shows what the work on the system is done with, and holds the interfaces between the two alike |
| the project plan | breaks the work down by the parts, so that each has its work |
| the integration plan | takes from it the parts to be put together |
| the traceability record | holds the traces of its elements where they are kept apart |
| the domain model | holds what the systems of the family have in common, and the architecture the system takes over |
| the product configuration | names the parts and the values the product is made with, each with its place in the architecture |
| the change request | asks for a change of a baselined version |

## Example

Where you form the description or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
