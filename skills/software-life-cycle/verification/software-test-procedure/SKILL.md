---
name: software-test-procedure
description: Forms and keeps the software test procedure - the instructions for setting up, running and evaluating the tests of software against its requirements, such as a test procedure, test design or test case specification or a test script -, what it holds, its states from draft through check and baseline to retirement, how it is checked, and a typical form of it. Use when tests of software - unit, integration, system or qualification tests, run by hand or as a test script - or their test cases, test data and steps are written, ordered, reviewed, baselined, revised, disabled or retired; when a test case or an expected result of it would be added, changed or removed; when a test depends on the clock, the order or another test, uses a mock, a stub or a fake, or passes without proving anything; when what it must hold or its state is in question. Not for running the tests, recording or reporting their results, planning the testing, the tests of a system with its devices, or the tests of an installation.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Software test procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the software test procedure - "the procedure" below: the detailed instructions for setting up, running and evaluating the tests of a software element against its requirements, the system included where the software is the system: the test cases it runs in their order of execution, the actions that set up their preconditions and those that wrap up after the run.
It takes the form the project keeps its tests in, such as a document, a test procedure specification, or a test script a tool runs, whose code, names and comments hold its elements or refer to them.
The test design specification, the test case specification and the test data may stand in the procedure or apart from it.
Kept apart, each is this work product for its scope, and holds the elements that scope needs.
It is the same work product whatever process forms it, such as the implementation process for the tests of the units or the integration process for those of a software item.
The system test procedure, by which a system holding other elements, such as hardware or manual operations, or an installation is tested, is another work product.
The terms and the tasks of `verification` apply to it; the rules below add what concerns the procedure itself.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The procedure sets out how the software is tested against its requirements, so that every run of a test, by a person or a tool, sets it up, carries it out and evaluates its results alike, the results give objective evidence of the conformance of the software, and the tests are repeated after a change under the regression strategy.
It serves the outcomes approach defined, element verified and evidence provided.
It is read by the people and the tools that run it, by those who evaluate its results and review it, and by the processes that receive it.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.
An element the project records for its procedures together, such as in the plan of the tests, its rules or the settings of the tool that runs them, need not stand in each of them.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier and a name no other test procedure of the project carries, naming the test it carries, and the version, as the means the project keeps the procedure in identify it, such as a revision of its version control |
| Description | always | the test item - the software element tested, such as a software unit, a software item or the software product -, the level of testing, such as unit, integration or qualification testing, where the folder, the name or the plan of the tests does not show it, and the objective of the test |
| Requirements tested | always | each requirement, design property or interface the procedure tests, referred to where it is recorded |
| Approach | always | how the test item is checked within its requirements, such as the test design technique the test cases are derived by and the coverage items they cover, or the ground they are selected on, such as the risks or the regression strategy; and whether the procedure is run by hand or by a tool, and which |
| Schedule | always | when the procedure is run, such as at each build or before each release, and the date by which the testing it carries is to be completed; or a reference to where the project records them, such as the verification plan |
| Responsible | always | who carries out and completes the procedure, a person or a role, or the tool that runs it with whoever answers for its runs; or a reference to where the project names them |
| Preconditions | always | what holds before the first step, such as the environment, the configuration of the test item, the enabling systems, the test data and the state of the test item, and the actions that set up each of them |
| Conduct | the test is a qualification test | the general requirements for conducting it, such as who attends, what stays unchanged during the run and what is kept of it |
| Test data | the test takes data prepared for it | the values, or where they stand; the limits within which they are valid; and the test cases that take them |
| Test cases | always | each test case the procedure runs, in its order of execution, with an identifier and what it tests, as Requirements tested names it; its input values and its expected results held in the procedure, or referred to in the test case specification that holds them |
| Needs of a test case | a test case needs more than the procedure sets up for all, or rests on another | its preconditions, its environment, its special handling and the test case it depends on |
| Steps | always | each step, numbered or ordered as the script runs it, with the action of the tester or the tool and the result expected of it, and the test case it carries out |
| Evaluation | always | how a result is evaluated: the criteria by which a test case and the procedure as a whole pass or fail, such as a result matching the expected one within a tolerance |
| Wrap-up | a run leaves what is to be restored or removed, such as data, a state of the test item or a resource held | each action after the run that restores or removes it |
| Potential problems | a problem is foreseen in carrying out the procedure | each problem, such as an enabling system shared with other work or a result that depends on timing, with how to deal with it |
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
| Project rules | Where a rule of the project on tests disagrees with a rule of this skill, follow the rule of the project |
| Existing tests | Reuse what the existing tests provide, such as suites, fixtures, helpers and test doubles |
| Patterns not to copy | Report, rather than copy, a pattern of the existing tests that breaks a rule of this skill |
| Behaviour | Give each behaviour a test case of its own, with as many evaluations as the behaviour needs |
| Name | You should name a test case by the condition and the outcome expected under it |
| Order | You should set up the preconditions, act and evaluate the result in this order, apart from each other |
| Same steps | You should write test cases that differ only in their values as the same steps over a table of values |
| Interface | Reach the test item through the interface its requirement describes, and through its internals only where that interface shows no result, reporting it |
| Evaluated result | Evaluate the whole expected result, not a sign of it, such as that a value is present or differs from the earlier value |
| Unspecified results | Evaluate nothing the requirement, the language or the platform leaves unspecified, such as the order of an unordered collection or the wording of a library's message |
| Test doubles | Replace a collaborator of the test item by a test double only where the real one keeps the test from being run, repeated or evaluated, or has an effect the test must not have, such as one that is slow, not deterministic or sends a message |
| Kinds of doubles | Choose the test double by the need: a dummy fills a parameter that is not used, a stub gives inputs, a spy records outputs for the evaluation, a mock checks the calls expected, a fake works in a simpler way |
| Place of doubles | Put a test double behind an interface the project owns |
| Passing a double | Pass a test double to the test item as a parameter |
| No such parameter | Where the test item takes no test double as a parameter, report it and propose one |
| Faithful doubles | Have a test double give only the results and the failures the real collaborator can give |
| Verified calls | Evaluate a call the test item makes only where the requirement names that call as the outcome |
| Varying inputs | Give each input that varies between runs and affects the result a known value, such as the clock, the random seed or the locale, or evaluate what holds for every value of it |
| Independence | Where a tool runs the test cases, have each give the same result alone, in any order and in parallel |
| Own state | Where a tool runs the test cases, have each set up the state it needs |
| Shared resources | Where a tool runs the test cases, have none change a resource another may use at the same time |
| Restoring | Where a tool runs the test cases, have each restore what it changes, even where it fails |
| Waiting | Where a test waits for a result, wait by its condition with a time limit that holds in the slowest environment supported, never for a fixed time |
| Proof of absence | Where a test shows that something does not happen, you should replace the clock rather than wait for a fixed time |
| Test item unchanged | Add to the test item no logic that only its tests need, except a parameter or an interface through which a test supplies an input or observes an output |
| Skipped tests | Where a tool runs the test case, skip it in an environment it cannot run in by the means of the tool, on a check at run time of what is missing, stating the reason |
| Disabled tests | Where disabling a test case is decided, disable it by the means of the tool, with the reason, never by turning it into a comment |
| Seen failing | Where a tool runs the test case, see each new test case, and each with a change that can alter its result, such as of its inputs, preconditions or evaluation, fail in its evaluation for the defect it is to detect |
| Way to the failure | Reach that failure by a run on the test item before the change or with a small part of it changed, such as a condition, a value or a call, not with the whole function removed, as a weak evaluation fails then too |
| Seen passing | After that failure, see the test case pass on the test item restored |
| Failing on arrival | Where a new test case fails on the test item unchanged, and the work makes no change that is to make it pass, check its expected result against the test basis |
| Confirmed failure | Where the basis confirms that expected result, keep it and report the defect with any assumption it rests on |
| Baseline of the failure | Where a new test case fails on the test item unchanged and the test basis confirms its expected result, leave to a decision how it enters the baseline |
| Seen by the user | Tell the user how each new or changed test case was seen failing, or that it was not run |
| Test first | Where the project has chosen test-driven development, write each test case and see it fail before writing the code that makes it pass |

## Checks

Check the procedure by the criteria below, whatever process forms it.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the procedure, complete as Content states |
| Coverage | Check that each requirement, design property and interface the procedure names under Requirements tested is tested by a test case of it |
| Expected results | Check that each expected result follows from the requirement, the design property or the interface its test case tests, and none from the behaviour the test item shows, except in a test named as keeping its current behaviour |
| Work | Check that the test cases the change writes or changes follow the steps of Work |
| Failure seen | Where a tool runs the test cases, check that it is reported how each test case the step Seen failing names was seen failing |
| Sufficiency | Check that the person or the tool the procedure names can set it up, carry it out and evaluate its results from its content and the work products it refers to, without further information |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the software requirements specification; the system requirements specification; the interface requirements | hold the requirements the procedure tests, which its test cases trace to |
| the software design description | holds the design properties and the interfaces a procedure of unit or integration testing tests |
| the source code | holds the software units a procedure of unit testing tests |
| the software item; the software product | are the test items of the procedures of integration and qualification testing |
| the system test procedure | tests the system the software belongs to, with its devices and its people, or an installation |
| the test item transmittal report | passes the test item, with its version, to the testing the procedure carries |
| the verification strategy; the verification plan, a test plan included | set the actions the procedure carries out, their scope, their methods and their schedule, and what is repeated after a change |
| the test design specification | holds the test conditions the test cases of the procedure are derived from, where the project keeps them apart |
| the test case specification | holds the test cases the procedure runs, with their input values and expected results, where the project keeps them apart |
| the test data | holds the data the preconditions and the test cases take, where the project keeps them apart |
| the test log | records each run of the procedure and its results |
| the test incident report | records an anomaly a run meets, as the Problem resolution of the procedure provides |
| the problem report | records a problem found in the procedure itself, which starts the transition Rework or Revise |
| the verification report | holds the conclusions drawn from the runs of the procedure |
| the change request | carries a decided change of the procedure, or of what it tests |
| the traceability record | records the traces between the test cases and the requirements they test |
| the review minutes | record a review of the procedure that completes the transition Check |
| the configuration item | holds each baselined version of the procedure |

## Example

Where you form the procedure or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
