---
name: interface-description
description: Forms and keeps the interface description, the record each side of an interface builds and works by - what passes between programs, devices, teams or people, in which form and order, what happens on an error, and how the interface may change -, what it holds, its states, how it is checked and changed, and an example. Use when an API, a protocol, an event, a file exchanged or a connection between parts is specified, documented, reviewed, versioned, changed or ended; when an OpenAPI or a similar definition is written; when the sides disagree about what was agreed. Not for how a side is built inside, nor for a guide that teaches the use of an API.
metadata:
  sdlc-refines: design-definition
  sdlc-level: work-product
---

# Interface description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `design-definition` for its work product, the interface description - "the description" below: the record of what the sides of an interface may rely on.
It takes the form the interface calls for, such as a definition a tool can read, a page, a drawing or a list of the steps between two teams.
Where the sides are built and changed together, such as two modules of a program, the design of the part they belong to describes the interface.
The interface requirements, the architecture description, the software design description and the user documentation are other work products.
The terms and the tasks of `design-definition` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `design-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets each side be built, tried and changed without asking the other.
It serves the outcome interfaces defined.
It is read by those who design, build, integrate, verify and maintain either side.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
Where only a part of the interface is described or changed, hold the elements that part needs.
Where a definition a tool can read or a document of another side states an element in full, a reference to its version and place completes the element.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the interface with its name or identifier, and the version of the description |
| Purpose | always | what the interface is for, and what it is not meant for |
| Sides | always | each side, such as a system, a part, a team or a person, which of them provides and which uses, and who answers for each |
| Picture | more than two sides take part, or the way between them is not plain | a diagram of the sides and what passes between them |
| Standing | always | which characteristics exist and are to stay, and which are new or being changed; for a change, whether a side built to the former version still works |
| Exchange | always | each thing that passes, such as a call, a message, a file, a signal or a form, in which direction, and what brings it about |
| Characteristics | always | what the sides rely on in each thing that passes or connects them, such as the meaning, form, unit and range of data and whether it can be missing, or the size and the voltage of a plug |
| Order and time | the sides depend on an order or on a time | what comes before what, how long a side waits, and what happens to what comes twice or too late |
| Availability | a side cannot count on the other at any time | when the interface is in use, and how an interruption is told |
| Protocols and standards | the interface follows some | each with its version, and where the interface departs from it |
| Errors | a side can meet an error | each kind of error a side can meet, how it is told, and what the other side is to do |
| Volume | much or often passes | how much each side may send, and what happens beyond it |
| Protection | what passes has to be protected, or not everyone may use the interface | who may do what, how a side shows who it is, and what must not be recorded |
| Change | a side can change without the other | what may change without notice, what is a new version, how long the former one stays, and how the sides hear of it |
| Trying | the sides are built apart | how a side can check its own work without the other, or with a test system of it |
| Requirements | the interface has to meet some | the reference to them |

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
| Evaluated | has its design evaluated, with no problem left open |
| Reviewed | has passed the reviews the step Reviews of `design-definition` requires |
| Baselined | is agreed by the sides that can be asked; each side builds and works to this version |
| Superseded | is replaced by a later version, and is kept as a record |
| Retired | is no longer in force, and is kept as a record |

## Transitions

Move a version of the description between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the architecture names an interface that its sides build or change apart and that has no description, or an interface in use has no description and the work needs it | the first version where each side finds it, with its identification and what is known |
| Evaluate | the agent | each element Content requires is recorded | the results of the step Evaluation of `design-definition` recorded, no problem left open, and the checks below passed |
| Review | those conducting the reviews the step Reviews of `design-definition` requires | the version is evaluated | the review minutes of each review passed |
| Rework | the agent | a problem is found in a version not yet baselined, or something it rests on changes | the problem or the change recorded, and the parts it concerns open to change |
| Baseline | the agent, through the configuration management process | the version is reviewed, and agreed by the sides that can be asked | the baseline identified with its version, and those who work to it informed |
| Revise | the agent | a change of the interface is decided, a decision to follow a side that works otherwise than described included | a new version in Draft holding the change; the baselined version stays in force until the new one is baselined |
| Supersede | the agent, through the configuration management process | a later version is baselined | the version kept with its baseline |
| Retire | the agent, on the decision that retires it | the interface is no longer used, or another takes its place | the version marked no longer in force and kept with its baselines |

## Work

Do the work on the description by the tasks of `design-definition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Sides first | Settle the description with each side that can be asked, before a side builds on it |
| Who agreed | Record who agreed for each side |
| Side out of reach | Where a side cannot be asked, such as the users of a public interface, count all the description in force promises as relied on |
| From what runs | Where the interface exists, take its description from what passes in fact |
| Where they differ | Where what passes differs from what was agreed, name it to the user |
| Description follows a decision | Change the description to match what passes only on a decision |
| Seen from outside | Describe what the other side sees, not how it comes about |
| Example for each | You should give an example for each thing that passes, an error included |
| In a single place | Keep the description in a single place that each side refers to |
| What breaks a side | Before a change, find who relies on what changes |
| Extent | You should give the description the extent the interface needs, such as the declaration with its comments for a call within a repository |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element Content requires stands in the description, complete as Content states |
| From the description alone | Check that a side could be built from the description without asking |
| Examples hold | Check each example against the definition, and against the running interface where there is one |
| Former users | For a change, check whether a side built to the former version still works, and that the version says so |

## Relations

| Work product | Relation to the description |
|---|---|
| the architecture description | names the interface and the parts it connects |
| the interface requirements | say what the interface has to meet |
| the software design description; the system element description | design a side |
| the source code | realizes a side, and can hold the definition a tool reads |
| the integration plan | says when the sides are put together and tried |
| the product release information | tells the users of a release what changes in the interface |
| the change request | asks for a change of a baselined version |

## Example

Where you form the description or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
