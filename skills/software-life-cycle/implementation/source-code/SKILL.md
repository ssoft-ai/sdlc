---
name: source-code
description: Forms and keeps the source code of a software element - the instructions and data definitions of its units in a programming language -, what it holds, its states from draft through check, code review and baseline to retirement, how it is checked, and a typical form of it. Use when the code of a unit, a module or a database schema is written or changed and what it must hold, its organization, layout or comments, or its conformance to the coding standard is in question; when code is checked, reviewed, merged into the branch the project releases from, held by a code freeze, superseded or retired; when its state is in question. Not for the unit tests, the build list or the package, nor for designing the units.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# Source code

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the source code - "the code" below: the computer instructions and data definitions of a software element, expressed in a programming language in a form that a translator, such as a compiler, an assembler or an interpreter, takes as input.
The source programs of the element are made of it, and the software units and databases the step Units of `implementation` develops are recorded in it.
It takes the form the project keeps its code in, such as files under version control.
The terms and the tasks of `implementation` apply to it; the rules below add what concerns the code itself.

## Purpose

The code carries the design of the element into a form from which its executable software is built and rebuilt, so that the element realizes its requirements and its design and can be tested, integrated, delivered and maintained.
It serves the outcomes constraints identified, element implemented, element packaged or stored and traceability established.
It is read by the translators that build the element from it, by those who test, review, integrate and maintain it, and by the receivers `implementation` names for it.

## Content

Hold in the code each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the software element whose code it is, each software unit identifiable as the unit of the design it realizes, such as by the name the design gives it, and the version, as the means the project keeps the code in identify it, such as a revision of its version control |
| Software units | always | each software unit and database of the element, in the programming language the project has selected, reflecting the design of the unit as the step Units of `implementation` requires |
| Algorithms | always | the algorithm of each unit, as the design describes it, or as chosen where the design leaves it open |
| Functional interfaces | always | each interface a unit provides or uses, as the design specifies it, such as its name, its parameters, its results and the errors it signals |
| Data structures | a unit defines data it holds or passes | each data structure with its data definitions, such as its fields, their types and their limits |
| Database definitions | the element keeps data in a database | the layout of the database and the relationships among its entities, defined in a form the database takes, such as the definitions of its schema and the changes that bring a database to that schema |
| Files and locking | the element keeps or exchanges data in files, or its processes access shared data concurrently | the structure of each file, and the locking that keeps the data accessed concurrently consistent |
| Organization | always | the code packaged into modules, classes, physical files or the other parts its language has, and laid out within each file, such as by its white space, grouping, blank lines, alignment, indentation and parentheses, as the coding standard sets |
| Comments | the coding standard requires them, or a reader needs a clarification the code itself does not carry | each clarification for human readers, embedded in the code without affecting its translation, and true to the code it accompanies |

## States

The states below belong to a version of the code: the code of the element as a change leaves it, as its versions coexist, such as on branches.

```mermaid
stateDiagram-v2
    [*] --> Draft: Write
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Reviewed: Review
    Checked --> Draft: Rework
    Reviewed --> Draft: Rework
    Reviewed --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Checked --> Retired: Retire
    Reviewed --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the code |
|---|---|
| Draft | is being written or changed; its new and changed code is not yet checked |
| Checked | has its unit tests run and recorded and its evaluation recorded, each failure or problem found resolved or left open on a decision |
| Reviewed | has passed its code review |
| Baselined | is entered into the line of the code the project releases from or into a baseline; the software is built from this version |
| Superseded | is replaced by a later version baselined; kept in the history of the code |
| Retired | is no longer in force nor worked on; kept as a record |

## Transitions

Move a version of the code between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Write | the agent | the decision opening the implementation of a software element the project keeps no code for, such as an explicit request naming the code | the first version in the place the project keeps its code, such as a repository of its version control, with its identification |
| Revise | the agent | a change of the code of a baselined version is decided, whatever raised it, such as a change request, a modification request, a problem report, an explicit request, or a new baseline of a work product the code is built to that the code no longer meets, such as the design or the coding standard | a new version in Draft, taken from the baselined version and holding the change, the change named; the baselined version stays in force until the new version is baselined |
| Check | the agent | each element whose condition holds stands in the version | its unit tests run and recorded in the test log, and its evaluation recorded, each failure or problem found resolved or left open on a decision |
| Review | those conducting the code review the step Unit tests of `implementation` develops for the units, to whom the code is presented, such as project personnel, users or customers, for comment or approval | the version is checked | the code review passed, and its review minutes kept as the step Test results of `implementation` keeps it |
| Rework | the agent | a change of a version not yet baselined is needed or decided, whatever raised it, such as a problem found - a failed build, unit test or check, a criterion of the evaluation not met, a code review not passed -, a decided change, or a new baseline of a work product the code is built to that the version no longer meets, such as the design or the coding standard | the problem or the change recorded, and the code it concerns open to change |
| Baseline | the agent, through the configuration management process where the project runs it | the version has passed its code review, and no decision in force bars the change, such as a code freeze - a period in which the project allows no non-critical change to the code | the version in the line of the code the project releases from or in the baseline, such as by a merge into the branch the project releases from, identified by its version, and passed to the receivers `implementation` names for it |
| Supersede | the agent, through the configuration management process where the project runs it | a later version is baselined in its place | the version kept in the history of the code, retrievable under its version |
| Retire | the agent, on the decision that retires the code or the version | the code or a version of it ceases to apply, such as when the element it implements is retired or replaced, or the work the version serves is stopped by a decision | each version concerned that is not superseded marked no longer in force and kept where the project keeps its records |

## Work

Do the work on the code by the tasks of `implementation`; the steps below add what forming and keeping the code need.

| Step | What the agent does |
|---|---|
| State | Where the means the project keeps the code in do not show the state of a version, record the state with it, such as in its change |

## Checks

Check the code by the criteria below as part of the step Evaluation of `implementation`.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the code, complete as Content states |
| Build | Check that the translators the project uses take the code without error, and that the executable and testable software of the element is built from it, its parts translated and linked in the order its build sets |
| Standards | Check that the code conforms to the coding standard, and its data definitions to the data definition standard, that the project sets for its language and its application |
| Other methods | You may check the code by other methods as well, such as static analysis or an inspection |

## Relations

| Work product | Relation to the code |
|---|---|
| the software design description | holds the design of each unit, which the code reflects |
| the database design | is realized by the database definitions of the code |
| the coding standard | sets the conventions the code conforms to, such as its organization, its layout, its naming and its comments, by its language and its application |
| the unit test plan; the test case specification; the software test procedure; the test data | hold the unit tests and the code review that check the code |
| the test log | records the results of the unit tests that complete the transition Check |
| the test incident report | records an incident a unit test meets in the code |
| the review minutes | record the code review whose passing completes the transition Review |
| the traceability record | records the traces between the units of the code, the requirements and the design |
| the problem report | records a problem found in the code |
| the defect report | records a defect integration or verification finds in the code |
| the change request | carries a decided change of the code, or a change the code needs in an accepted output of another process to that process |
| the modification request | asks for the modification of software in use whose approved option changes the code |
| the build list | names the versions of the code and of the other items each build of the software item takes |
| the software item | is built from the code, with the object code, the control code and the control data the build derives or adds |
| the configuration item | holds each baselined version of the code |

## Example

Where you form the code of a unit or change its organization and the project sets no form of its own, read `references/example.md` and follow its form.
