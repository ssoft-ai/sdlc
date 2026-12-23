---
name: change-request
description: Forms and keeps the change request, the recorded proposal of a change to a configuration item or an accepted output, such as a request for change or an engineering change proposal - what it holds, its states from submitted through evaluated, approved and verified to closed, how it is checked, and a typical form of it. Use when a change to code, a requirement, a design, a plan, an agreement or a controlled document is proposed, filed, evaluated, approved, rejected, deferred, verified or closed as a change request; when a merge request or a pull request is opened, described, updated or merged; when what a change request must hold or its state is in question. Not for asking to modify software in use, reporting a problem or asking to accept an item that departs from its requirements, nor for evaluating, deciding or making the change.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Change request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the change request - "the request" below: a recorded, formal proposal of a change to a configuration item or to an accepted output of a process, such as the code, a requirement, the design, a plan, an agreement or a document, also called a request for change.
It identifies a problem to correct, a need for maintenance or an improvement desired that requires the change, which may add, alter or remove an item, a service or a function, and passes the change for evaluation and decision and, once approved, for its implementation and its entry into a baseline, by the steps Request to Traced of `configuration-management`.
It takes the form the project keeps its change requests in, such as an issue of a tracker, an entry of a register, a document, or a merge request whose description and review hold its elements or refer to them.
A request for variance, to accept an item as it departs from its requirements or its recorded configuration, changes neither and is another work product; so is a request for a standard change that a decision in force approves in advance, such as a change a maintenance procedure sets, which is a service request.
The modification request and the problem report are other work products too, and each may need a change request to carry the change it calls for.
The terms and the tasks of `configuration-management` apply to the request; the rules below add what concerns the request itself, in whatever form it takes.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| a change is offered for review and merge by a merge request | `references/merge-requests.md` | the transitions Submit, Verify and Complete |

## Purpose

The request carries a proposed change to the party that decides it, and holds what its evaluation, the decision on it and its tracking to closure need: the change asked for, why and by whom, what it affects and, as the work goes on, its evaluation, the decision, its implementation and its release, so that each change of a baseline traces to its reason and its authority and the state of the request is known at any time.
It is what starts the change, the change of an agreement included.
It serves the outcome changes managed.
It is read by those who evaluate and decide the request, by the performer and the processes that make and verify the change, by its requester, and by the receivers `configuration-management` names for the change request.

## Content

Hold in the request each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier no other change request of the project carries, with the tracking information the means the request is kept in hold for it, and a title naming the change and what it concerns |
| Requester | always | who raised the request - a person, a party such as the acquirer or a supplier, or the process that passed it - and how to reach them |
| Dates | always | the date the request was opened, and the date of each later transition, the approval and the closure among them |
| State | always | the state of the request, under the name States gives it or under the name the means the request is kept in give the same state, such as "new", "accepted" or "rejected" |
| Description | always | the change asked for and its purpose: the new or the changed item, service or function, the removal of an item, or the problem to be corrected |
| Rationale | always | the problem, the need for maintenance or the improvement desired that requires the change, and the benefits the change brings |
| Scope | always | each configuration item or accepted output the change adds, alters or removes, such as a contract, a system element, a service, hardware, software, an interface, an asset or documentation, with the version or the baseline it changes; and each system the change affects |
| Priority | always | the priority of the request on the scale the project sets |
| Criticality | always | how critical the request is, such as for the operation, the safety or the security of the systems it affects, and why; and the date by which the change is needed, where it is |
| Assumptions and constraints | always | each assumption the request rests on, with its basis, and each constraint the change is bound by, such as a date, a cost or an interface to be kept; or the finding that none holds |
| Impact | always | the impact the requester expects of the change on the operation of the existing systems and on the related documentation, each stated "none" where it has none; and, where the requester estimates it, on the schedules, the costs, the products and the testing |
| Related | the request reflects or relates to another request, a report or a decision | a reference to each, such as the problem report whose response needs the change, the modification request whose approved option it carries, the decision or the review that calls for it, a request of a customer or a user for assistance or advice that it reflects, and the related change requests |
| Category | the request is evaluated | the category the step Evaluation of `configuration-management` gives the request, on the scheme the project sets, such as by the kind and the extent of the change |
| Evaluation | the request is evaluated | the results of the steps from Evaluation to Need against impact of `configuration-management`: the analysis of the change; each item and product it affects and the resources it needs; its impact on the project's plans, costs, benefits, risks, quality and dates, each stated "none" where it has none, with the risks forecast and the analysis of the process as a system; and the comparison of the need for the change with its impact, where it is made |
| Responsible | a performer is assigned | the performer responsible for presenting and implementing the change, as the step Performer assigns it |
| Decision | a decision on the request is taken | each decision taken on it, such as its approval, its rejection or its deferral, with who decided, when and why, and, for an approval, the items the change is approved for and each baseline or release it is to enter; or a reference to the configuration record or the decision record that holds it |
| Implementation | the change is implemented in an item | each item changed, with the version that holds the change and where it was made, such as a merge request; the verification of the change, with a reference to its results; each baseline or release that carries the change, once it enters it; and each finding that returned the change to its implementation |
| Closure | the request is closed | the date, and how the request was closed: completed; or rejected, by the decision the Decision records |

## States

```mermaid
stateDiagram-v2
    [*] --> Submitted: Submit
    Submitted --> Evaluated: Evaluate
    Evaluated --> Approved: Approve
    Approved --> Verified: Verify
    Verified --> Approved: Return
    Verified --> Closed: Complete
    Evaluated --> Submitted: Rework
    Approved --> Submitted: Rework
    Verified --> Submitted: Rework
    Evaluated --> Closed: Reject
    Approved --> Closed: Reject
    Verified --> Closed: Reject
    Closed --> [*]
```

| State | The request |
|---|---|
| Submitted | carries a proposed change, recorded; the evaluation of the change as the request now holds it is not complete |
| Evaluated | holds the evaluation and the category of the change, submitted to the party that decides it; no decision on its current evaluation approves or rejects it |
| Approved | holds a change a decision in force approves; its implementation, as it now stands, is not verified |
| Verified | holds a change implemented and verified; the change is not yet in each baseline or release the Decision places it in |
| Closed | is no longer worked on: the change is in each baseline or release the Decision places it in, or the request is rejected; kept as a record |

## Transitions

Move the request between its states only by the transitions below, recording with each its new State and its date.
Record a decision on the request that neither approves nor rejects it, such as a deferral to a later release, under Decision, the request keeping its state.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Submit | the agent, or whoever else records the request, such as its requester | a change of a configuration item or of an accepted output is sought, such as a problem report reaching Analysed with a response that needs the change, a modification request reaching Approved, a decision, a review, an explicit request of the user | the request in the place the project keeps its change requests, holding each element whose condition holds |
| Evaluate | those who evaluate the request, the agent among them | the request is analysed, evaluated and categorized as the step Evaluation of `configuration-management` requires, and the impact of its change evaluated as the steps from Impact to Process as a system require | the Category and the Evaluation recorded, and the request submitted to the party that decides it, as the step Approval requires |
| Approve | the party that decides the request, such as a configuration control board the strategy names or the process that owns the output the change concerns; the agent, who records the decision | a decision approves the change the request holds | the Decision recorded, and the request passed to the processes that implement the change, among the receivers `configuration-management` names for the change request |
| Verify | the agent, with the verification process | the change is implemented in each item the Decision names, and the verification required before it enters the next baseline the Decision places it in, as the step Verified of `configuration-management` requires, has passed, such as the review of the changed code and its tests | the Implementation recorded, with a reference to the results of the verification |
| Return | the agent | before the change is in each baseline or release the Decision places it in, it is found not to meet the Decision, or its verification no longer holds, such as where a configuration audit or a release criterion fails on it | the finding recorded under Implementation, and the implementation open to change under the Decision in force |
| Complete | the agent, through the configuration management process | the change verified enters each baseline or release the Decision places it in, such as by the merge into the line of development the project releases from and the approval of the release that carries it | the Closure recorded, the change traced to the request, its implementation and its release, as the step Traced of `configuration-management` requires |
| Reject | the party that decides the request; the agent, who records the decision | a decision rejects the request, an approved request included, before its change is in each baseline or release the Decision places it in, such as where the change is no longer needed, as when the problem report it serves is closed without its resolution or the modification request it serves is closed without its completion | the Decision and the Closure recorded |
| Rework | the agent | before a decision on the current evaluation, the change asked for or what its evaluation rests on changes, such as where the requester changes the request; or a decision returns the request to evaluation, such as where its implementation finds that the change approved cannot be made as approved | the reason recorded in the Evaluation as its revision, and the evaluation open to revision; a Decision recorded earlier kept on record, no longer in force |

## Work

Do the work on the request by the tasks of `configuration-management`; the steps below add what forming and keeping the request need.

| Step | What the agent does |
|---|---|
| Place | Keep the request where and as the project keeps its change requests, such as alongside its complaints, service requests, incidents or problems, in the same system and by the same procedure |
| Acceptability | Where the change concerns an accepted output that is to conform to other outputs, such as a system requirement to the stakeholder requirements, you should give in the Rationale the grounds that show the change acceptable, its conformance to those outputs among them |

## Checks

Check the request by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the request, complete as Content states |
| Retrieval | Check that the request is found under its identifier where the project keeps its change requests |

## Relations

| Work product | Relation to the request |
|---|---|
| the configuration item | holds the item the request changes, in the version or the baseline its Scope names, and takes the change once it is approved |
| the configuration management plan | names the party that decides the requests, such as a configuration control board, and sets the procedures for the requests for regular and for urgent changes |
| the problem report | records a problem whose response needs the change, and is referred to under Related |
| the modification request | asks to modify the system in use; the request carries to configuration management what its approved option changes, and refers to it under Related |
| the customer request | a request of a customer or a user, such as for assistance or advice, that the request reflects, referred to under Related |
| the request for variance | asks to accept an item that departs from its requirements or its recorded configuration without changing them, where a change request would change them |
| the service request | carries a standard change that a decision in force approves in advance, in place of a change request |
| the contract | is changed by a request whose Scope names it, and sets how the parties to it raise and decide such changes |
| the decision record | holds the decision on the request, where the project records it apart |
| the configuration record | records the change with its reason, its authority and the decision on it, referring to the request |
| the verification results; the review minutes; the test log | hold the verification of the change that starts the transition Verify |
| the product release approval record | records the approval of the release that carries the change, where the Decision places the change in a release |
| the configuration status report | reports the status of the requests and of the changes they carry |

## Example

Where you form the request or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
