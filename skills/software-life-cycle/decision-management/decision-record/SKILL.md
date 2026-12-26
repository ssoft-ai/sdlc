---
name: decision-record
description: Forms and keeps the decision record, the record of a decision with the alternatives weighed, its rationale and assumptions - what it holds, its states from proposed to withdrawn, or through accepted to superseded or retired, how it is checked and changed, and a typical form of it. Use when a decision record, an ADR or a decision noted on a change request is written, proposed, accepted, withdrawn, updated, superseded or retired; when what it must hold or its state is in question. Not for weighing the alternatives or taking the decision itself.
metadata:
  sdlc-refines: decision-management
  sdlc-level: work-product
---

# Decision record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `decision-management` for its work product, the decision record - "the record" below: the record of a decision `decision-management` requires, in the form the project keeps its decisions in, such as a document, a file of its own beside the work, a comment on the change request that opened the work or an entry of the tracker.
The decision making criteria, such as the criteria for a selection, are a part of it or stand apart.
The terms and the tasks of `decision-management` apply to it; the rules below add what concerns the record itself, in whatever form it takes.

## Before the work

1. Where the rules of `decision-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record keeps a decision with the grounds it was taken on, so that the work the decision opens is done to it, a later decision on its subject builds on it or changes it knowingly, and an audit or a lesson can be drawn from it.
It serves the outcomes alternatives evaluated, course selected and rationale recorded.
It is read by the decision maker while the decision is prepared, by the receivers `decision-management` names for the decision record, and by whoever takes a later decision on its subject.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier no other decision record of the project carries, and a title naming the decision and what it concerns |
| Circumstances | always | the problem, the adverse trend or the opportunity that requires the decision, with its category where the strategy sets one, as the step Circumstances of `decision-management` names them, and how it was resolved once the step Tracking reports on the decision |
| Criteria | the decision needs an analysis of alternatives | each criterion the alternatives are evaluated against, such as a technical limit, an effect on the surroundings, a risk or the cost over the whole life; with how its value is obtained, its acceptable values, and the desired value and the weight the step Desired values and weights gives it; or a reference to the decision making criteria where they are recorded apart |
| Comparison | the alternatives are compared by more than one criterion | how the values are combined, such as by a weighted sum |
| Alternatives | the decision needs an analysis of alternatives | each alternative considered, with its evaluation against each criterion; where no other alternative is real, the reason the step Other alternatives gives |
| Recommendation | an alternative is recommended | the alternative recommended, with its grounds |
| Decision | the decision is taken | the alternative selected and the course of action it sets |
| Decision maker | the decision is taken | who selected the alternative |
| Rationale | the decision is taken | why the alternative selected is preferred, by the criteria and the evaluation where the alternatives are analysed |
| Assumptions | the evaluation or the decision rests on an assumption | each assumption, each criterion value the step Estimates presents as an estimate or an assumption among them, with its basis |
| Unresolved actions | the decision leaves an action unresolved, such as a change request passed to another process or an analysis still due | each such action, marked resolved once it is resolved |
| Earlier decision | the decision changes a decision taken | a reference to the record of the decision it changes |

## States

Where the project records a changed decision in the record of the earlier one, take the version before the change as the earlier record, superseded by the version after it, and keep it: the history of the record gives its identifier, its mark as superseded and the reference to the later record.

```mermaid
stateDiagram-v2
    [*] --> Proposed: Propose
    [*] --> Accepted: Accept
    Proposed --> Accepted: Accept
    Proposed --> Withdrawn: Withdraw
    Accepted --> Accepted: Update
    Accepted --> Superseded: Supersede
    Accepted --> Retired: Retire
    Withdrawn --> [*]
    Superseded --> [*]
    Retired --> [*]
```

| State | The record |
|---|---|
| Proposed | holds a decision prepared for the decision maker and not yet taken |
| Accepted | holds a decision taken and in force; the work the decision opens is done to it |
| Withdrawn | holds a decision never taken, as it is no longer needed or the decision maker declines it; kept as a record |
| Superseded | holds a decision a later decision changes; no longer in force, kept as a record |
| Retired | holds a decision no longer in force with no later decision in its place; kept as a record |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Propose | the agent | a decision is ready for the step Presentation of `decision-management` and is to be presented in its record | the record in the place the project keeps its decisions, holding each element whose condition holds before the decision is taken, presented to the decision maker |
| Accept | the decision maker, who selects the alternative; the agent, who records the selection | the decision maker selects an alternative | the record in the place the project keeps its decisions, holding each element whose condition holds, and passed to the receivers `decision-management` names for it |
| Update | the agent | an unresolved action of the record is resolved, or the step Tracking reports on the decision | the action marked resolved, or the resolution recorded under Circumstances, and no other element changed |
| Withdraw | the decision maker, who drops the decision; the agent, who records it | the circumstances no longer require the decision, or the decision maker declines to take it | the record marked withdrawn with the reason, kept where the project keeps its decisions |
| Supersede | the agent | a later decision record that changes the decision is accepted | the record marked superseded, with a reference to the later record, kept where the project keeps its decisions |
| Retire | the agent | the decision ceases to apply and no later decision takes its place | the record marked no longer in force with the reason, kept where the project keeps its decisions |

## Work

Do the work on the record by the tasks of `decision-management`; the steps below add what forming and keeping the record need.

| Step | What the agent does |
|---|---|
| Place | Keep the record where the project keeps its decisions |
| Proposal | You may form the record before the decision is taken and present the decision in it |
| State | Where the means the project keeps the record in do not show its state, record the state with it |
| Change | Where a decision taken is changed, record the change in a new record and keep the earlier record |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Retrieval | Check that the record is found under its identifier in the place the project keeps its decisions |

## Relations

| Work product | Relation to the record |
|---|---|
| the decision making strategy | names the decision maker the record names, and the categories its circumstances take |
| the problem report | raises the problem the decision resolves |
| the decision making criteria | the alternatives in the record are evaluated against them |
| the alternative solution | is considered and evaluated in the record |
| the analysis report | holds the analysis the evaluation in the record rests on |
| the AI model description | holds the experiments a choice between models rests on, and gives the reason of the choice in short |
| the portfolio record | lists the decisions on which projects are carried out, and may refer to the record |
| the change request | passes a change the decision makes to an accepted output of another process |
| the configuration item: the architecture baseline | holds the decision records on the architecture |
| a later decision record | changes the decision, refers to the record and supersedes it |

## Example

Where you form the record or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
