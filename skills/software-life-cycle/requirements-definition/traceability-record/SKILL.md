---
name: traceability-record
description: Forms and keeps the traceability record - which requirement comes from which need and is met by which design, code and test, and back -, such as a traceability matrix, the links between issues, changes and tests, or a report made from them, what it holds, its states, how it is checked, and an example. Use when requirements are linked to code or tests; when a traceability or coverage matrix is asked for, updated or audited; when it is asked what a changed requirement affects, which requirement has no test, or why a piece of code exists. Not for writing the requirements themselves, for tracing a fault through a running program, nor for how much code the tests run through.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# Traceability record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the traceability record - "the record" below: the traces between the requirements and the items they come from and are met by, through the whole life cycle, and, where a process asks for them, between other items; also called a traceability matrix.
It takes the form the project keeps its traces in, such as links in a tracker, references in changes and tests with a report made from them, or a table.
The requirements specification, the design description and the verification report are other work products; a trace that one of them holds is a part of the record and stands there once.
The terms and the tasks of `requirements-definition` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `requirements-definition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record shows that each need is met and that each thing made serves a need, and tells what a change touches.
It serves the outcome traceability established, of this process and of each process whose work products it links.
It is read by whoever changes a requirement or what meets it, by those who approve a release, and by those who evaluate the work.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
In a small project, references from the changes and the tests to the requirement can be the whole record.

| Element | Required where | Complete when it holds |
|---|---|---|
| Subject | always | the product and the version, the release or the baseline the traces hold for; where the record is a table or a report, its date too, its state where it is not plain, and an identifier where the project gives one |
| What is traced | always | which requirements are traced, to which kinds of items, such as needs, architecture, design, code, tests and delivered parts, and which are not, with the reason |
| Items | always | each item under the identifier it is found by where it is kept, and its version where the trace holds for that version only |
| Traces up | always | for each requirement the need or the requirement above it, or that it is derived, with the decision it comes from |
| Traces down | always | for each requirement the items that meet it and those that show it met |
| Other traces | a process has items traced of which none is a requirement, such as a design element to the architecture, a result of an analysis to the choice it supports, or a version to the environment it is installed in | each, in both directions |
| Kind of trace | it does not follow from the kinds of the items | what the trace says, such as derived from, meets or shows met |
| Part met | an item meets or shows only a part of the requirement | which part |
| Result | the verification or the validation has a result | the reference to it, and whether the requirement is shown met |
| Gaps | a need is met by no requirement, a requirement has no trace up, or has no item that meets it or shows it met, or an item serves no requirement | each one, with the reason or with who decides on it |
| In doubt | an end of a trace has changed since the trace was last confirmed | a mark on the trace |
| Place | the traces stand in several places | where each kind is kept, and which place is right where they differ |
| Making | the record is made from other places | from what, how, and when it was last made |
| Responsible | several people keep it | who keeps which part |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Current: Establish
    Current --> Current: Extend
    Current --> InDoubt: Item changed
    InDoubt --> InDoubt: Extend
    InDoubt --> InDoubt: Item changed
    InDoubt --> Current: Confirm
    Current --> Current: Fix
    InDoubt --> InDoubt: Fix
    Current --> Closed: Close
    InDoubt --> Closed: Close
    Closed --> [*]
    state "In doubt" as InDoubt
```

| State | The record |
|---|---|
| Draft | is being formed, and is not yet to be relied on |
| Current | holds the traces of the items as they stand |
| In doubt | holds at least a trace with an end that has changed, not yet looked at; the other traces hold |
| Closed | is kept as it was, as the product is no longer changed |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | requirements are to be traced and no record holds them | what is traced and where is set, and the first traces are entered |
| Establish | the agent | the draft passes the checks below | those who change the items know where a trace is entered |
| Extend | whoever adds an item | a requirement, a design element, a unit of code or a test is added | its traces entered, or the item named among the gaps |
| Item changed | whoever changes an item | an item with traces is changed or removed, and its traces are not looked at with the same change | each trace of the item marked |
| Confirm | the agent, or whoever knows both ends | traces are in doubt | both ends of each read, the trace confirmed, changed or removed, and none left in doubt |
| Fix | the agent | a release or a baseline is made | the state of the record kept with it, under its identifier |
| Close | the agent | the product is retired | the last state kept for as long as the records of the product are |

## Work

Do the work on the record by the tasks of `requirements-definition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From what is there | You should make the record from the references the project already keeps, such as those of the changes to the issues and of the tests to the requirements, rather than keep a table by hand beside them |
| With the change | You should enter a trace in the change that adds its item, and look at the traces of an item in the change that alters it |
| No references yet | Where the items hold no references, enter the traces in the record, and propose where references are to be written; change the items only where that is asked for |
| Question | Answer a question such as why a piece of code exists from the traces there are, down to the change and its issue, and say where none is found; form no record for it |
| Both ends read | Enter a trace only after you have read both items and seen that the lower serves the upper; that names or numbers match is not enough |
| What can be found | Trace to an item that can be found and judged by itself, such as a test case, and not to a whole folder or to a line number that moves |
| No requirement above | Where a piece of code or a test serves no requirement, name it as a gap, and do not write a requirement to fit it |
| Test in name only | Enter a test as showing a requirement only where it fails when the requirement is not met |
| What a change touches | Before a requirement or an item that meets it is changed, follow its traces in each direction, and name what has to be looked at, and which items hold no traces, so that the list may lack something |
| Requirement gone | Where a requirement is dropped, propose the removal of what serves it alone |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Downwards | Check that each need traced leads to a requirement, and each requirement to what meets it and to what shows it met, or stands among the gaps |
| Upwards | Check that each item of the kinds traced leads to a requirement, and each requirement to a need, to a requirement above it or to the decision it is derived from, or stands among the gaps |
| Ends exist | Check that each identifier leads to an item that is there, in the version named |
| True | Read both ends of some traces, the most critical requirements first, and check that the trace says what is so |
| Up to date | Check that no trace is in doubt where the record is fixed for a release, or that those who approve it know of it |

## Relations

| Work product | Relation to the record |
|---|---|
| the stakeholder requirements; the requirements specification | hold the requirements, and may hold their traces up |
| the architecture description; the design description | hold which element meets which requirement |
| the source code; the change request | hold the references of a change to its requirement |
| the software test procedure; the system test procedure | hold which case shows which requirement |
| the verification report; the validation report | hold the results |
| the analysis report | gives the ground of a value or a choice; the record holds the trace between them |
| the configuration record | holds the versions of the items, and the changes the traces follow |
| the product release approval record | may rest on it, to see that each requirement of the release is shown met |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
