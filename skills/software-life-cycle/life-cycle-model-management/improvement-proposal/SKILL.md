---
name: improvement-proposal
description: Forms and follows an improvement proposal - what goes wrong or could go better in how work is done, why, what should be different, what that brings and what it costs to leave it as it is -, such as a suggestion of a team member, an idea from a retrospective, an audit or an assessment, or the idea to take up a new method, tool, technology, process or life cycle model, what it holds, its states, how it is checked, and an example. Use when someone says that the way of working gets in their way or proposes to work otherwise; when such ideas are recorded, collected, judged, accepted, put off, declined or answered. Not for a new function or another change of a product, for correcting a fault, for taking a shared part into a product, or for planning and carrying out an improvement already decided.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Improvement proposal

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the improvement proposal - "the proposal" below: a way in which the work could be done better, put before those who decide on it; also called an improvement opportunity.
It takes the form the project keeps such ideas in, such as an issue with a label of its own, a card on a board or a line in the notes of a retrospective.
The concept of a new process, which tells what a new method, tool or technology could do for the work, is this work product too.
The improvement plan, the change request, the modification request, the product need assessment and the reuse proposal are other work products.
The terms and the tasks of `life-cycle-model-management` apply to it; the rules below add what concerns the proposal itself.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The proposal lets an improvement be found where the work is done and be decided where the rules are set, without being lost in between.
It serves the outcome improvements implemented.
It is read by the party that sets the project rules, by those whose work would change, and by those who plan the improvement.

## Content

Hold in the proposal each element below whose condition holds, complete as its last column states.
As it is raised, a few sentences are enough: what happened and what the proposer thinks; the rest is added before the decision.
For a small change, an element may take a few words.
An element recorded elsewhere, such as in the process assessment report, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a title that says what is wrong or what is wanted, who proposes it, when, and its state |
| Proposal | always | in the first lines, what should be different, so that one can tell whether it has been done |
| Problem | something goes wrong today, or slower or dearer than it has to | what happens, in which cases and how often, and whom it touches |
| Cause | there is a problem | why it happens, and whether this is known or supposed |
| Something new | the proposal takes up what the project does not use yet, such as a tool, a technology, a device, a method, a process or a life cycle model | what it is, what is known of it and from whom, what it needs, and how it can be tried on a small part of the work |
| Benefit | always | what it is expected to bring, for whom, which goal it serves, and by what one could tell |
| Left as it is | always | what goes on or is lost without it |
| Cost | always | the work, the money and the learning it takes, and what others have to do in another way; an estimate named as such |
| Risks | it could do harm, or not work | each, and what would be done about it |
| Reach | always | which processes, teams and rules it touches |
| Other ways | there is another way to the same end | each, and why it is not proposed |
| Asked for | always | who is to decide, and by when, with the reason where it cannot wait |
| Views | others have looked at it | what they said, those whose work would change first |
| Decision | it was decided | what was decided, by whom, when and why; for one accepted, who carries it out and where; for one put off, when or on what it is looked at again |
| Outcome | it was carried out | what was done, and what it has brought or where that is told |

## States

```mermaid
stateDiagram-v2
    [*] --> Raised: Raise
    Raised --> Raised: Complete
    Raised --> Accepted: Accept
    Raised --> PutOff: Put off
    Raised --> Declined: Decline
    Raised --> Joined: Join
    Raised --> Withdrawn: Withdraw
    PutOff --> Raised: Look again
    PutOff --> Joined: Join
    PutOff --> Withdrawn: Withdraw
    Declined --> Raised: Look again
    Accepted --> CarriedOut: Close
    Accepted --> Raised: Look again
    Declined --> [*]
    Joined --> [*]
    Withdrawn --> [*]
    CarriedOut --> [*]
    PutOff: Put off
    CarriedOut: Carried out
```

| State | The proposal |
|---|---|
| Raised | is recorded, and is completed until it can be decided on |
| Accepted | is going to be carried out, by itself or in an improvement plan |
| Put off | is neither accepted nor declined, and waits for a day or an event it names |
| Declined | is not going to be carried out, and is kept with the reason |
| Joined | goes on in another proposal it names, with its cases |
| Withdrawn | was taken back by whoever raised it, or no longer has an object |
| Carried out | has changed the way of working, and is kept with what came of it |

## Transitions

Move the proposal between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Raise | anyone who sees that the work could go better; the agent, where the user agrees | something goes wrong because of the way of working, or someone sees a better one | it recorded with what is known where such ideas are kept, and whoever looks after them told |
| Complete | the agent, with whoever raised it | an element needed for the decision is missing, or those concerned have something to say | the element added, or that it is not known |
| Accept | the party that sets the project rules; the agent, who records the decision | the proposal passes the checks below and is presented for the decision | the decision recorded with who carries it out and by when, the proposal entered in the improvement plan where it needs one, and whoever raised it told |
| Put off | the party that sets the project rules; the agent, who records the decision | it cannot be decided now, or something else comes first | the reason recorded, with the day or the event it is looked at again, and whoever raised it told |
| Decline | the party that sets the project rules; the agent, who records the decision | it is not worth its cost, does not answer the problem, or goes against a goal | the reason recorded, and whoever raised it told |
| Join | the agent | another proposal asks for the same or answers the same cause | its cases added to the other, each naming the other, and whoever raised it told |
| Withdraw | whoever raised it; the agent, who records it | it is no longer wanted, or what it was about is gone | the reason recorded |
| Look again | the agent | the day or the event has come, a new case or fact is known, or what was accepted cannot be carried out | what is different since the decision added, and the proposal before those who decide |
| Close | the agent | the change is in force | what was done recorded, with what it has brought or when that is looked at, and those concerned told |

## Work

Do the work on the proposal by the tasks of `life-cycle-model-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Raised at once | Record an improvement when it is noticed, with what is known, rather than wait until it is complete |
| What is behind it | Where someone comes with a remedy, find out what went wrong without it |
| From a case | You should begin with a case that has happened |
| Decided by itself | Keep improvements apart that can be decided apart |
| Seen before | Look whether the same has been proposed, a declined proposal included, before you add another |
| Smallest remedy | You should propose the smallest change that removes the cause, and what can be left out before what is to be added |
| The other side | Ask those whose work would change what it would cost them |
| Always an answer | See that each proposal gets a decision with its reason, and that whoever raised it hears of it |
| Looked at together | You should go through the open proposals at set times, so that they are weighed against each other |

## Checks

Check the proposal by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the proposal, complete as Content states |
| Remedy fits the cause | Check that what is proposed removes the cause named, or say that the cause is only supposed |
| Can be decided | Check that whoever decides can say yes or no without asking further |
| Both sides | Check that the cost for everyone concerned stands beside the benefit |
| About the way of working | Check that it asks for another way of working; pass a wish for the product on as a change of the product |
| Someone waits for it | Check that a proposal put off names a day or an event, and that someone watches for it |

## Relations

| Work product | Relation to the proposal |
|---|---|
| the improvement plan | plans the improvements accepted, where they need more than a small change |
| the process improvement report; the process assessment report; the evaluation report; the incident report; the problem report | show what calls for an improvement |
| the problem report | asks for a fault to be corrected; the proposal asks that it does not come back by the way of working |
| the change request; the modification request | ask for a change of an item or of the software |
| the product need assessment | puts forward an idea for a product |
| the reuse proposal | asks to take a shared part into a product, or to offer it to others |
| the process description; the life cycle policy and procedure | are changed by a proposal carried out |
| the decision record | holds the decision where it was weighed at length |

## Example

Where you form a proposal and the project sets no form of its own, read `references/example.md` and follow its form.
