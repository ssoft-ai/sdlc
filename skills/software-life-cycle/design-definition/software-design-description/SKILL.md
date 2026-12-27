---
name: software-design-description
description: Forms and keeps the software design description, the record of the design a software item is coded from - its structure down to the units, its interfaces, data, flow of execution and design decisions -, what it holds, its states from draft through baseline to retirement, how it is checked and changed, and a typical form of it. Use when an SDD, or a detailed or low-level design document of a software item or a component, is written, structured, reviewed, baselined, revised or retired; when what it must contain or its state is in question. Not for working out the design decisions themselves.
metadata:
  sdlc-refines: design-definition
  sdlc-level: work-product
---

# Software design description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `design-definition` for its work product, the software design description - "the description" below: the design artifact recording the design of a software item, from the decisions taken for the item as a whole and the components the architecture description gives it down to the detailed design of the software units its code is built from.
The terms and the tasks of `design-definition` apply to it; the rules below add what concerns the description itself, in whatever form the project keeps it, such as a document, a set of models and diagrams or design files beside the code.

## Before the work

1. Where the rules of `design-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description gives the design of the software item in the detail its implementation needs: the software is built to it, and its reusable elements are developed or selected from it.
It makes the design, and the information the reuse and the support of the software need, visible.
It serves the outcomes characteristics defined, requirements allocated, interfaces defined, artifacts developed and traceability established.
It is read by the receivers `design-definition` names for it, and by those who reuse or support the software.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the software item it describes, as the step Scope decides, and the version of the description |
| Item-wide decisions | always | the design decisions taken for the software item as a whole - on its behaviour as its users see it in meeting its requirements, its internal implementation aside, and on the selection and the design of the software units it is built of -, each with the rationale the step Rationale of `design-definition` gives it |
| Structure | always | the decomposition of the software item into design entities: the components the architecture description gives it, and each of them detailed down to the software units that can be coded, compiled and tested; with the important properties of each entity and the relations among the entities |
| Requirements allocation | always | the requirements of the software item allocated to its software components, and those of each component to its software units, each refined as far as the design of the details needs |
| Traceability | always | the trace of each design entity to the components of the architecture description and to the software requirements it realizes, and of each software unit to the requirements of the software item |
| Concept of execution | always | the flow of data and the flow of control among the design entities, and a reference to each timing constraint known to bear on them |
| Interfaces | always | each interface identified - the external interfaces of the software item, those of its components to the item, those between related components and between related units, and any other -, each with its detailed design and its characteristics, or the reference to its interface description |
| Interfacing entities | always | each entity that passes data, instructions or information to the software item or its design entities or receives them, such as a system, a subsystem, a configuration item, a user, hardware, other software or a manual operation; what passes each way, and the characteristics of its interface, or the reference to its interface description |
| Protocols | an interface follows a protocol | the specification of each protocol an interface follows, or the reference to its interface description |
| Data | always | the format of the input and the output data; each data structure, with its format, its fields and the purpose of each data element; the size, the frequency and the other characteristics of the data elements; the needs for storing data, and the requirements on the database where the item keeps its data in one; the conventions for naming data |
| Performance | the requirements set the software item a performance characteristic | each performance characteristic the design is to achieve |
| Security | always | the security characteristics required of the design and the security considerations it answers, with what the step Information protection of `design-definition` describes |
| Error handling | always | the errors and the failures the software item is to detect or meet, the handling of each, and the recovery from them |
| Reusable elements | the design reuses an element or provides one for reuse | each element reused and each element provided for reuse, detailed enough to develop or select it without further information |

## States

The states below belong to a version of the description, as its versions coexist.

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
| Evaluated | has its design evaluated and the results recorded, no problem left open |
| Reviewed | has passed the reviews the step Reviews of `design-definition` requires |
| Baselined | is accepted and baselined; the software is built to this version |
| Superseded | is replaced by a later version baselined; kept with its baseline as a record |
| Retired | is no longer in force nor worked on; kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the decision opening the design of a software item the project keeps no description for, an explicit request naming a design decision included | the first version in the place the step Rationale of `design-definition` names, with its identification and the design known |
| Evaluate | the agent | each element whose condition holds is recorded | the results of the step Evaluation of `design-definition` recorded, no problem left open, and the checks below passed |
| Review | those conducting the reviews the step Reviews of `design-definition` requires | the version is evaluated | the review minutes of each review passed |
| Rework | the agent | a problem is found in a version not yet baselined, a review not passed included, or a work product the description is built to or traces to changes in a way that bears on the design, such as the software requirements specification or the architecture description | the problem or the change recorded, and the parts of the design it concerns open to change |
| Baseline | the agent, through the configuration management process | the version has passed its reviews | the baseline identified with its version, and the version passed to the receivers `design-definition` names for it |
| Revise | the agent | a change of the baselined design is decided, whatever raised it, such as a change request, a defect found in the implementation or the verification, or a new baseline of a work product the description is built to that the design no longer meets | a new version in Draft holding the change, the change named; the baselined version stays in force until the new version is baselined |
| Supersede | the agent, through the configuration management process | a later version of the description is baselined | the version marked superseded, kept with its baseline |
| Retire | the agent, on the decision that retires the description or the version | the description or a version of it ceases to apply, such as when the software item it describes is retired or replaced, another description takes over its design, or the work a version serves is stopped at a decision gate | each version concerned that is not superseded marked no longer in force, kept with its baselines where the project keeps its records |

## Work

Do the work on the description by the tasks of `design-definition`; the steps below add what forming and keeping the description need.

| Step | What the agent does |
|---|---|
| Scope | Decide which software item the description covers, and record it |
| Representation | You may represent the detailed design of a unit by a prototype, a flow chart, an entity relationship diagram, pseudocode or another representation the step Their form of `design-definition` admits |
| State | Where the means the project keeps the description in do not show the state of each version, record the state with it |

## Checks

Check the description by the criteria below, in addition to the step Evaluation of `design-definition`.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the description, complete as Content states |
| Sufficiency | Check that each software unit can be coded, compiled and tested from the description without further information |

## Relations

| Work product | Relation to the description |
|---|---|
| the software requirements specification | its requirements are allocated to the design entities of the description, which trace to them |
| the interface requirements | are met by the interfaces the description designs |
| the interface description | describes an interface whose other side is built or changed apart |
| the architecture description | records the software components and their top-level interfaces, which the description takes and details down to the software units |
| the database design | is designed apart, to the requirements on the database the description holds |
| the decision record | records a selection among design alternatives that a decision of the description rests on |
| the reusable object | is an element the description reuses or provides for reuse |
| the asset specification | tells what such an element does, what it needs and where it does not fit |
| the traceability record | records the traces of its design entities |
| the test design specification | holds the test requirements of the software units the description designs |
| the AI model description | says how a model in the software was built and what it can do; the design covers the software around it |
| the source code | records the software units coded to it |
| the change request | raises a change the transition Revise takes into it, or passes to another process a change the design needs in an output of that process |
| the configuration item: the design baseline | holds each baselined version of it |

## Example

Where you form the description or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
