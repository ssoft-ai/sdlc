---
name: modification-request
description: Forms and keeps the modification request, the request to correct or enhance software in use, such as a feature request, an enhancement request or a request to update a dependency - what it holds, its states from open through analysed, approved and confirmed to closed, how it is checked, and a typical form of it. Use when such a request is filed as an issue or a request, or is triaged, prioritised, approved, rejected, confirmed or closed; when what it must hold or its state is in question. Not for reporting a problem found, analysing the modification, deciding on it or making it.
metadata:
  sdlc-refines: maintenance
  sdlc-level: work-product
---

# Modification request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `maintenance` for its work product, the modification request - "the request" below: a request to modify the system in use, from the acquirer, a user or a process, such as a feature request or a request to update a dependency, which the steps of `maintenance` analyse and decide on.
A request is a correction or an enhancement; a problem found in the system is recorded in a problem report, as `maintenance` states.
A project may call the request a change request; the change request `maintenance` passes to configuration management is another work product, carrying what an approved modification changes.
The request takes the form the project keeps its modification requests in, such as an issue of a tracker, an entry of a register or a document.
The terms and the tasks of `maintenance` apply to it; the rules below add what concerns the request itself, in whatever form it takes.

## Before the work

1. Where the rules of `maintenance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The request carries a need to modify the system in use into maintenance, and holds what its analysis, the decision on it and its tracking to closure need: the modification asked for and the need it serves, who asks and what they expect, and, as the work goes on, the analysis, the decision and the outcome, so that its state is known at any time and its requester receives the response expected.
It serves the outcome needs reported.
It is read by those who analyse the request and decide on it, by those who carry out the modification, and by its requester.

## Content

Hold in the request each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier no other modification request of the project carries, with the tracking information the means the request is kept in hold for it, and a title naming the modification asked for and what it concerns |
| Requester | always | the company or the person who initiated the request, or the process that passed it, and how to reach them |
| Dates | always | the date the request was opened; the date it was assigned, where it is; and the date of each later transition, the confirmation and the closure among them |
| State | always | the state of the request, under the name States gives it or under the name the means the request is kept in give the same state |
| Responsible | the request is assigned | the person or the group responsible for the request |
| Classification | always | a correction or an enhancement, the type of maintenance - corrective, adaptive, perfective or preventive -, and what the request concerns, such as the software, its operation or its documentation, by the categories the project sets; set when the request is submitted, and confirmed or corrected by the step "Analysis of the kind" of `maintenance` |
| Priority | always | the priority of the request on the scale the project sets, such as a priority or a severity; set when the request is submitted, and confirmed or corrected by the analysis |
| Description | always | the modification asked for, and the need or the purpose it serves |
| Configuration | always | the release and the version of the system in use the request concerns, and the configuration of the requester's installation where it bears on the request |
| Affected systems | always | the systems, the elements of the system and the interfaces with other systems the request concerns |
| Impact | always | the impact the requester expects on the work of the existing systems, of making the modification and of leaving it unmade |
| Criticality | always | how critical the request is to the requester, such as for the performance, the safety or the security of their work, and why |
| Expected response | always | the response the requester expects and the requirements for closing the request, such as the date the modification is needed by or the condition under which the requester accepts it |
| Requirements | always | the requirements and the standards the modification is to meet, each referred to where it is recorded, and, once the request is analysed, the firm requirements the analysis sets for the modification |
| Attachments | information on the request stands outside it, such as a request for proposal, a log or a sketch | each item, attached or referred to |
| Related | the request relates to a problem report, another request or a change request | a reference to each, such as the problem report the request relates to, the related modification requests and the change requests passed for the modification |
| Workaround | the request is a correction | the means of working around the problem until the modification is in use, provided to the operator or the users, or the finding that none exists; or a reference to the problem report that holds it |
| Analysis | the request is analysed | the results of the steps from Analysis to Options of `maintenance`, as the step Record of analysis records them, the options evaluated among them; or a reference to the analysis report where it holds them |
| Recommendation | the request is analysed | the approval of an option or the rejection of the request recommended, with its grounds |
| Decision | a decision on the request is taken | each decision taken on it, such as the option approved, the rejection of the request or the stop of its modification, with who decided, when and why; or a reference to the configuration record or the decision record that holds it |
| Planned release | the modification is planned for a release | the release |
| Confirmation | the modification is confirmed | the date of the confirmation, and a reference to the test results it rests on |
| Closure | the request is closed | the date, and how the request was closed: completed, with a reference to the acceptance record and the release or the version that carries the modification; by the decision the Decision records; or consolidated, with a reference to the request kept |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Submit
    Open --> Analysed: Analyse
    Analysed --> Approved: Approve
    Approved --> Confirmed: Confirm
    Confirmed --> Approved: Return
    Confirmed --> Closed: Complete
    Analysed --> Open: Rework
    Approved --> Open: Rework
    Confirmed --> Open: Rework
    Analysed --> Closed: Reject
    Approved --> Closed: Reject
    Confirmed --> Closed: Reject
    Open --> Closed: Consolidate
    Analysed --> Closed: Consolidate
    Closed --> [*]
```

| State | The request |
|---|---|
| Open | carries a request to modify the system in use, recorded; its analysis is not complete |
| Analysed | holds the analysis, the options and the recommendation; no approval of an option of its current analysis is recorded |
| Approved | holds the option approved; its modification is not confirmed |
| Confirmed | holds a modification carried out and confirmed; the approval of its completion is not obtained |
| Closed | is no longer worked on: the modification is completed, or the request rejected or its modification stopped, or another request carries it; kept as a record |

## Transitions

Move the request between its states only by the transitions below, recording with each its new State and its date.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Submit | the agent, or whoever else records the request, such as its requester | a request to modify the system in use reaches maintenance from the acquirer, a user or a process, such as an explicit request of the user or the analysis of a problem that calls for an enhancement | the request in the place the project keeps its modification requests, holding each element whose condition holds, and the requester given the feedback the procedures for the requests set |
| Analyse | those who analyse the request, the agent among them | the steps from Analysis to Options of `maintenance` are complete for the request, and the step Record of analysis has recorded their results | the Classification and the Priority confirmed or corrected by the analysis, the Analysis and the Recommendation recorded, and the request presented to those who decide on it |
| Approve | the party that approves the option; the agent, who records the approval | the approval of an option of the request is obtained as the step Approval of `maintenance` requires | the Decision recorded |
| Confirm | the agent, with the verification process | the modification is carried out, and the step Confirmation of `maintenance` shows its criteria met, with each requirement for closing the request that the Expected response holds | the Confirmation recorded |
| Return | the agent | the modified system is found not to meet the option approved, by the step Integrity review of `maintenance` or by the refusal of the approval of the completion of the modification | the finding recorded in the Confirmation as its revision, and the work under the option approved resumed |
| Complete | the party that approves the completion of the modification; the agent, who records it | the approval of the satisfactory completion of the modification is obtained, as the step Completion of `maintenance` requires | the Closure recorded |
| Rework | the agent | a decision returns the request to analysis or makes the option approved no longer hold, such as the rejection of a change request the modification needs; or, before an option is approved, the analysis no longer holds | the reason recorded in the Analysis as its revision, and the analysis, the options and the recommendation open to revision; a Decision recorded earlier kept |
| Reject | the party that decides on the options of the request; the agent, who records the decision | a decision rejects the request, approving none of its options, or stops the modification approved for it before its completion is approved, such as where its need is to be met by a new project of development | the Decision and the Closure recorded |
| Consolidate | the agent | the request is found to ask for the modification another request that is not closed asks for, and that request is kept | what the request holds and the other lacks recorded in the other, which refers to the request, and the Closure recorded |

## Work

Do the work on the request by the tasks of `maintenance`; the steps below add what forming and keeping the request need.

| Step | What the agent does |
|---|---|
| Place | Keep the request where the project keeps its modification requests, under the procedures the step Problem procedures of `maintenance` defines |

## Checks

Check the request by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the request, complete as Content states |
| Retrieval | Check that the request is found under its identifier where the project keeps its modification requests |

## Relations

| Work product | Relation to the request |
|---|---|
| the customer request | the broader request of a customer, such as for new development or for information; its request to modify the system in use is a modification request |
| the problem report | records a problem the request relates to, such as one it corrects or whose analysis raised it, and is referred to under its Related |
| the maintenance procedure | sets how the requests are received, recorded and tracked and how their requesters receive feedback, with the schemes of identifiers, categories and priorities the request takes |
| the configuration item | holds the release and the version the request concerns, and takes the modification |
| the analysis report | holds the request with the results of its analysis, its options and the chosen solution, where the project records the analysis apart from the request |
| the configuration record | records the decision on the option, as the step Decision record of `maintenance` requires |
| the decision record | holds the decision on the request, where the project records it apart |
| the change request | passes what the approved modification changes to configuration management, or a change in an accepted output to the process that owns it; its rejection starts the transition Rework |
| the system requirements; the software requirements specification | hold the requirements an approved enhancement changes, which the request refers to |
| the system test plan | holds the tests and the evaluation criteria the confirmation of the modification applies |
| the acceptance record | records the approval of the completion that starts the transition Complete |
| the product release information | brings the modification to the parties it affects, the requester among them |

## Example

Where you form the request or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
