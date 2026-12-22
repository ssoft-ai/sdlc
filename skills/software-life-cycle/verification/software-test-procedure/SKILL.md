---
name: software-test-procedure
description: Forms and keeps the software test procedure - the instructions for setting up, running and evaluating the tests of software against its requirements, such as a test procedure specification or a test script -, what it holds, its states from draft through check and baseline to retirement, how it is checked, and a typical form of it. Use when tests of software - unit, integration, system or qualification tests, run by hand or as a test script - or their test cases and steps are written, ordered, reviewed, baselined, revised, disabled or retired; when a test case or an expected result of it would be added, changed or removed; when what it must hold or its state is in question. Not for running the tests, recording or reporting their results, planning the testing, or the tests of an installation.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Software test procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the software test procedure - "the procedure" below: the detailed instructions for setting up, running and evaluating the tests of a software element against its requirements, the system included where the software is the system: the test cases it runs in their order of execution, the actions that set up their preconditions and those that wrap up after the run.
It takes the form the project keeps its tests in, such as a document, a test procedure specification, or a test script a tool runs, whose code, names and comments hold its elements or refer to them.
It is the same work product whatever process forms it, such as the implementation process for the tests of the units or the integration process for those of a software item.
A test procedure of a system holding other elements, such as hardware or manual operations, or of an installation, is another work product.
The terms and the tasks of `verification` apply to it; the rules below add what concerns the procedure itself.

## Purpose

The procedure sets out how the software is tested against its requirements, so that every run of a test, by a person or a tool, sets it up, carries it out and evaluates its results alike, the results give objective evidence of the conformance of the software, and the tests are repeated after a change under the regression strategy.
It serves the outcomes approach defined, element verified and evidence provided.
It is read by the people and the tools that run it, by those who evaluate its results and review it, and by the processes that receive it.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier and a name no other test procedure of the project carries, naming the test it carries, and the version, as the means the project keeps the procedure in identify it, such as a revision of its version control |
| Description | always | the test item - the software element tested, such as a software unit, a software item or the software product -, the level of testing, such as unit, integration or qualification testing, and the objective of the test |
| Requirements tested | always | each requirement, design property or interface the procedure tests, referred to where it is recorded |
| Approach | always | how the test item is checked within its requirements, such as the test design technique the test cases are derived by and the coverage items they cover, or the ground they are selected on, such as the risks or the regression strategy; and whether the procedure is run by hand or by a tool, and which |
| Schedule | always | when the procedure is run, such as at each build or before each release, and the date by which the testing it carries is to be completed; or a reference to where the project records them, such as the software test plan |
| Responsible | always | who carries out and completes the procedure, a person or a role, or the tool that runs it with whoever answers for its runs; or a reference to where the project names them |
| Preconditions | always | what holds before the first step, such as the environment, the configuration of the test item, the enabling systems, the test data and the state of the test item, and the actions that set up each of them |
| Test cases | always | each test case the procedure runs, in its order of execution, with an identifier and what it tests, as Requirements tested names it, and its preconditions where they add to those of the procedure; its input values and its expected results held in the procedure, or referred to in the test case specification that holds them |
| Steps | always | each step, numbered or ordered as the script runs it, with the action of the tester or the tool and the result expected of it, and the test case it carries out |
| Evaluation | always | how a result is evaluated: the criteria by which a test case and the procedure as a whole pass or fail, such as a result matching the expected one within a tolerance |
| Wrap-up | a run leaves what is to be restored or removed, such as data, a state of the test item or a resource held | each action after the run that restores or removes it |
| Potential problems | always | each problem foreseen in carrying out the procedure, such as an enabling system shared with other work or a result that depends on timing, with how to deal with it; or the finding that none is foreseen |
| Problem resolution | always | what is done where a step fails or an anomaly is met: whether the run stops or goes on, how the incident is recorded and passed on, and which test cases are run again once it is resolved; or a reference to where the project records it |

## States

The states below belong to a version of the procedure, as its versions coexist, such as on branches.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Draft: Rework
    Checked --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Checked --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the procedure |
|---|---|
| Draft | is being formed or changed; its new and changed content is not yet checked |
| Checked | has passed the checks below and each review required of it, no problem left open |
| Baselined | is entered into the baseline, or into the line of the code the project releases from; the testing of its test item follows this version |
| Superseded | is replaced by a later version baselined; kept as a record, retrievable under its version |
| Retired | is not in force and no longer worked on; kept as a record |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the decision opening a test that no procedure of the project carries yet, such as an explicit request naming it, or a verification action the verification strategy or plan sets that lacks its procedure | the first version in the place the project keeps its tests, with its identification and the test cases known |
| Check | the agent; those conducting a review of the procedure, where the verification plan or a rule of the project requires one | each element whose condition holds stands in the version | the checks below passed and recorded, and each review required passed and recorded, no problem left open |
| Rework | the agent | a change of a version not yet baselined is needed or decided, whatever raised it, such as a problem found in the procedure itself, not in the test item, or a new baseline of a work product the procedure is built to that the version no longer meets, such as the requirements, the design or the test plan | the problem or the change recorded, and the parts of the procedure it concerns open to change |
| Baseline | the agent, through the configuration management process | the version is checked, and the requirements, the design properties and the interfaces it tests are accepted | the version in the baseline, or in the line of the code the project releases from where the project keeps the procedure with the code, identified by its version, and passed to its receivers |
| Revise | the agent | a change of a baselined version is decided, whatever raised it, such as a change request, a problem report on the procedure, an explicit request, or a new baseline of a work product the procedure is built to that it no longer meets | a new version in Draft, taken from the baselined version and holding the change, the change named; the baselined version stays in force until the new version is baselined |
| Supersede | the agent, through the configuration management process | a later version is baselined in its place | the version kept as a record, retrievable under its version |
| Retire | the agent, on the decision that retires the procedure or the version | the procedure or a version of it ceases to apply, such as when the software it tests is retired or replaced, the requirements it tests are removed, another procedure takes over its test cases, or the work the version serves is stopped by a decision | each version concerned that is not superseded marked no longer in force and kept where the project keeps its records |

## Work

Do the work on the procedure by the tasks of `verification`; the steps below add what forming and keeping the procedure need.

| Step | What the agent does |
|---|---|
| Early forming | You may form the procedure during the analysis of the software requirements, the detailed design or the construction of the software, before its test item can be run |
| State | Where the means the project keeps the procedure in do not show the state of a version, record the state with it, such as in its change |

## Checks

Check the procedure by the criteria below, whatever process forms it.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the procedure, complete as Content states |
| Coverage | Check that each requirement, design property and interface the procedure names under Requirements tested is tested by a test case of it |
| Expected results | Check that each expected result follows from the requirement, the design property or the interface its test case tests, and none from the behaviour the test item shows, except in a test named as keeping its current behaviour |
| Sufficiency | Check that the person or the tool the procedure names can set it up, carry it out and evaluate its results from its content and the work products it refers to, without further information |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the software requirements specification; the system requirements; the interface requirements | hold the requirements the procedure tests, which its test cases trace to |
| the software design description | holds the design properties and the interfaces a procedure of unit or integration testing tests |
| the source code | holds the software units a procedure of unit testing tests |
| the software item; the software product | are the test items of the procedures of integration and qualification testing |
| the test item transmittal report | passes the test item, with its version, to the testing the procedure carries |
| the verification strategy; the verification plan | set the verification actions the procedure carries out, their methods and their schedule |
| the software test plan; the unit test plan; the software integration test plan | set the scope, the approach and the schedule of the testing whose tests the procedure carries |
| the regression test plan | names the test cases of the procedure repeated after a change |
| the test design specification | holds the test conditions the test cases of the procedure are derived from |
| the test case specification | holds the test cases the procedure runs, with their input values and expected results, where the project keeps them apart |
| the test data | holds the data the preconditions and the test cases take, where the project keeps them apart |
| the test log | records each run of the procedure and its results |
| the test incident report | records an anomaly a run meets, as the Problem resolution of the procedure provides |
| the problem report | records a problem found in the procedure itself, which starts the transition Rework or Revise |
| the verification results | hold the conclusions drawn from the runs of the procedure |
| the change request | carries a decided change of the procedure, or of what it tests |
| the traceability record | records the traces between the test cases and the requirements they test |
| the review minutes | record a review of the procedure that completes the transition Check |
| the configuration item | holds each baselined version of the procedure |

## Example

Where you form the procedure or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
