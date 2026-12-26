---
name: problem-report
description: Forms and keeps the problem report, the report of a problem or a nonconformity found, such as a bug report, a defect report, a test incident report, a list of defects, a nonconformance report or a corrective action request - what it holds, its states from open through analysed and resolved to closed, how it is checked, and a typical form of it. Use when a bug, a defect or a nonconformity is filed as an issue or a report, or such a report is triaged, updated, deferred, resolved, merged as a duplicate or closed; when what it must hold or its state is in question. Not for analysing the problem, deciding the response to it or making the fix.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Problem report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the problem report - "the report" below: the report of a problem or of a nonconformity, such as a bug report or a vulnerability report, also called a nonconformance report or a corrective action request, in which the step Problem recorded of `quality-assurance` records the problem; a report may consolidate other problem reports.
It takes the form the project keeps its problem reports in, such as an issue of a tracker, an entry of a register or a document.
A defect report, a list of defects and a test incident report, which reports an anomaly met in a test, are forms of it.
The terms and the tasks of `quality-assurance` apply to it; the rules below add what concerns the report itself, in whatever form it takes.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The report carries a problem into the problem resolution process and holds what its resolution needs, from its detection through its investigation, analysis and resolution to its closure: the state of the problem is known from it at any time, the problem is tracked to its closure by it, and duplicates, trends and lessons for preventing problems are drawn from it.
It serves the outcomes evaluations performed and results provided.
It is read by those responsible for resolving the problem, by the stakeholders kept informed of its status, by whoever reported it, and by the receivers `quality-assurance` names for the problem report.

## Content

Hold in the report each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier no other problem report of the project carries, with the tracking information the means the report is kept in hold for it, and a title naming the problem and where it lies |
| Reporter | always | who reported the problem, and how to reach them |
| Dates | always | the date the report was opened; the date and the time the problem occurred, where known; and the date of each later transition, the resolution and the closure among them |
| State | always | the state of the report, under the name States gives it or under the name the means the report is kept in give the same state |
| Description | always | the problem as observed, and its nature |
| Requirement not met | the problem is a defect or a nonconformity | the requirement of the intended or the specified use that is not fulfilled, or the clause of the agreement, the standard or the rule of conformance that is not met, each referred to where it is recorded |
| Location | always | where the problem lies: the configuration item of the system, the software product or the information, or the activity; and the components of the product it affects |
| Configuration | the problem lies in a product | the release and the version of the software product, and the configuration the problem was found in, such as the system software, the hardware and the environment |
| Occurrence | the problem arose in a test or in operation | the steps that lead to the problem, an action in each, the inputs, the expected results, the actual results, the anomalies, the date and the time, the step of the procedure, the environment, the attempts to reproduce the problem with their results, and the observers |
| Severity | always | the severity of the problem on the scale the project sets, such as critical, major or minor, and its impact |
| Classification | the problem is classified by the scheme of categories and priorities or by other attributes | the category and the priority the scheme gives the problem, and each other attribute it is classified by |
| Related | the problem relates to another report, a request or a fix, or the report consolidates other problem reports | a reference to each: the similar problems reported earlier, the related defect reports, customer requests, recurring problems and fixes, the change requests passed for the problem, and each problem report the report consolidates |
| Known error | the cause is found or a way around is known, and the problem stays for now | that it is a known error, since when, and the way around where there is any, or the reference to it |
| Additional information | information on the problem stands outside the report, such as a log or a file | each item, attached or referred to; a dump of a process, which holds its data, named by where its owner keeps it and never attached |
| Analysis | the problem is analysed | the cause found, with the evidence that confirms it, such as an experiment, or marked as unconfirmed, the impact evaluated, the response options where the analysis names them, and the response decided with the resolution or the corrective action recommended, with what the organization's internal analysis adds; or a reference to the analysis report where it holds them |
| Prevention | the problem is analysed | the lessons learned for preventing problems of its kind, or why none is recorded |
| Responsible | the problem is assigned to someone | the person or the group responsible for analysing it, for correcting it and for checking the resolution, as far as each is assigned; and, where the project estimates this, how hard the analysis and the correction are |
| Corrective actions | a corrective action is determined | each corrective action, the person or the organization responsible for it, its due date and its state |
| Planned resolution | the resolution is agreed | the release or the releases the problem is to be fixed in, where a release carries the fix, and the expected date of closure |
| Closure criteria | the resolution is agreed | the criteria the evaluation of the resolution applies to the problem, and the actions that check the resolution again, such as the tests run again, with who performs them and by when |
| Solution | a solution is applied, temporary or permanent | each solution, marked temporary or permanent; the change it made, where it changes the product, and the release or the version that carries it; who is responsible for it, with the evidence that shows it approved and implemented |
| Temporary solution | a temporary solution is given to those who use the product | the releases it fits; the limits of its use; what it adds to the operation; its steps, with those to install it, to back up before it and to take it back; and how one checks that it works |
| Deferral | a decision has deferred the resolution | the decision, who took it and its reason, and the release, the date or the condition on which the resolution resumes; once resumed, the reason |
| Closure | the report is closed | the date, and how the report was closed: resolved, with a reference to the evaluation report; without its resolution, with the decision, who took it and its reason; or consolidated, with a reference to the report kept for the problem |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Report
    Open --> Analysed: Analyse
    Analysed --> Deferred: Defer
    Deferred --> Open: Resume
    Analysed --> Resolved: Resolve
    Analysed --> Open: Rework
    Resolved --> Open: Rework
    Resolved --> Closed: Close
    Analysed --> Closed: Close without resolution
    Deferred --> Closed: Close without resolution
    Open --> Closed: Consolidate
    Analysed --> Closed: Consolidate
    Deferred --> Closed: Consolidate
    Closed --> [*]
```

| State | The report |
|---|---|
| Open | carries a problem reported and entered into the problem resolution process; its analysis is not complete |
| Analysed | holds the analysis of the problem and the response agreed; a temporary solution may stand |
| Deferred | holds a problem whose resolution a decision has deferred |
| Resolved | holds a problem whose resolution is carried out and checked by a review; the evaluation of the resolution is not complete |
| Closed | is no longer worked on: the problem is resolved, closed without its resolution, or carried in another report; kept as a record |

## Transitions

Move the report between its states only by the transitions below.
Consolidate closes no problem: the problem stays in the report kept for it, and is resolved there.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Report | the agent, or whoever else detects the problem | a problem, a nonconformity included, is to be entered into the problem resolution process, and no report of the project that is not closed carries it | the report in the place the project keeps its problem reports, holding each element whose condition holds |
| Analyse | those who analyse the problem, the agent among them; the parties concerned, who agree the response, the agent presenting it for their agreement and recording the answer | the analysis the step Analysis of `quality-assurance` requires is complete, the response determined and its agreement recorded | the Analysis, the Prevention, and each other element whose condition the analysis brings about, recorded in the report |
| Defer | the party that decides on the problem; the agent, who records the decision | a decision defers the resolution of the problem | the Deferral recorded |
| Resume | the agent | the release, the date or the condition the Deferral names is reached, or a decision resumes the resolution | the reason recorded in the Deferral, and the analysis open to revision |
| Resolve | the process that owns what changes, which carries out the actions as the step Response of `quality-assurance` states; the agent, who records the solution | the actions that eliminate the problem are carried out and their implementation is checked by a review, such as the change a change request carries made and verified | the permanent Solution and the state of each corrective action recorded |
| Rework | the agent | the analysis or the response agreed no longer holds, such as where a change request the response needs is rejected, a new occurrence changes the cause or the impact, or the evaluation of the resolution finds a criterion not met | the reason recorded in the Analysis as its revision, and the analysis and the response open to revision |
| Close | the agent | the evaluation the step Evaluation of the resolution of `quality-assurance` requires shows each of its criteria met | the Closure recorded |
| Close without resolution | the party that decides on the problem; the agent, who records the decision | a decision accepts the problem as it is or closes it without its resolution, such as on an analysis that finds no nonconformity | the Closure recorded |
| Consolidate | the agent | the report is found to carry the problem of another report of the project that is not closed, and that report is kept for the problem | what the report holds and the other lacks recorded in the other, which refers to the report among those it consolidates, and the Closure recorded |

## Work

Do the work on the report by the tasks of `quality-assurance`; the steps below add what forming and keeping the report need.

| Step | What the agent does |
|---|---|
| Place | Keep the report where the project keeps its problem reports |
| Duplicates | Before you report a problem, search the reports of the project for a report that carries it; where a report that is not closed carries it, record in that report what the new occurrence adds |
| Keeping | Where the work runs under an agreement, maintain the reports, the closed ones included, as the agreement provides |

## Checks

Check the report by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the report, complete as Content states |
| Retrieval | Check that the report is found under its identifier where the project keeps its problem reports |
| Duplicates | Check that, where the report is not closed, no other report of the project that is not closed carries its problem |

## Relations

| Work product | Relation to the report |
|---|---|
| the problem management plan | records the problem resolution process the report follows: its activities, its categories and priorities, the tracking and the time limits |
| the incident report | records an incident that, raised to a problem, the report carries |
| a defect report or a test incident report kept apart from it | reports a defect, or an anomaly met in a test, that the report carries into problem resolution, and is referred to among its related reports |
| the customer request | raises or relates to the problem, and is referred to among its related requests |
| a problem report it consolidates | is referred to by the report, and is closed with a reference to it |
| the analysis report | holds the analysis of the problem, where it is recorded apart from the report |
| the decision record | holds a decision on the problem, such as to defer it or to accept it as it is, where the project records the decision apart |
| the change request | passes a change the response needs to the process that owns what changes; its rejection starts the transition Rework, its change made and verified the transition Resolve |
| the corrective action register | records the corrective actions of the report with their state; the problem reports form it where the project keeps the actions in them |
| the evaluation report | holds the evaluation of the resolution that starts the transition Close |
| the problem status report | tells the state of all problems of a product, and refers to the report for a single one |
| the configuration item | holds the product the problem lies in, in the release and the version the report names, and takes the change of its solution |
| the quality record | may include the report, as evidence of the evaluation that found the problem |

## Example

Where you form the report or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
