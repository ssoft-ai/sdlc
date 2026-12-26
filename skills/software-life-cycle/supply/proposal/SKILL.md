---
name: proposal
description: Forms and keeps the proposal - what a supplier offers to someone who asked for it, with the solution, the price, the dates and what they rest on -, such as a quote, a bid, an offer, an estimate for a customer or the answer to a tender, what it holds, its states, how it is checked, and an example. Use when a customer asks what something would cost or how long it would take; when a tender or a request for proposal is answered; when an offer is changed after a talk. Not for judging whether an offer may go out, for asking others for offers, for the agreement that follows, for a proposal to change the product or a decision among colleagues.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Proposal

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the proposal: what the project offers in answer to a request, before anything is agreed.
It takes the form the request asks for, or else one the acquirer is used to, such as a mail or a document.
Between parts of the same organization, a few lines are often enough.
The request for proposal, the contract, the project plan and the decision record are other work products.
The terms and the tasks of `supply` apply to it; the rules below add what concerns the proposal itself.

## Before the work

1. Where the rules of `supply` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The proposal lets the acquirer decide whether to have the work done by the project, and for the project it is what the agreement will be made from.
It serves the outcome response given.
It is read by whoever decides at the acquirer, and by those who plan the work once it is accepted.

## Content

Hold in the proposal each element below whose condition holds, complete as its last column states.
For a small job, a mail is enough.
Where only a part is asked for, such as a price for a change, hold the elements that part needs.
Where the request sets the content and the form of the answer, follow it, and add what is missing of the elements below.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what is offered, to whom and by whom, its date or version, its state, and until when it holds |
| Need | always | what the acquirer wants to reach, in the words of the one who offers |
| Solution | always | what is offered and how it meets the need |
| Requirements | the request states requirements | for each, whether it is met, met otherwise or not met, with the reason and what could be done instead |
| Scope | always | what is a part of the offer, and what is not |
| Deliverables | always | what is handed over |
| Way of working | the acquirer takes part in the work or has to trust how it is done | how the work goes, and what the acquirer sees of it |
| Dates | always | the beginning, the milestones and the end |
| Price | always | the price, what it includes, for each part where the acquirer has to choose or to compare, and when it is paid |
| Assumptions | always | what the price and the dates rest on, unclear requirements with the reading taken among it |
| What the acquirer gives | the work needs something of the acquirer | what, by when, and what follows where it is not given |
| Risks | always | those the acquirer should know of, and how they are met |
| Experience and people | the acquirer does not know the supplier | what shows that it can do the work, and who will do it |
| Work of others | others do a part | which part, and who answers for it |
| Changes proposed | the supplier proposes to change the request or a term | which, why, and what it proposes instead |
| Next step | always | what the acquirer does to accept it, and whom to ask |
| Approval | always | who has approved it for the supplier, with the signature where the parties sign |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Sent: Send
    Sent --> Draft: Change
    Draft --> Dropped: Drop
    Sent --> Accepted: Accept
    Sent --> Declined: Decline
    Sent --> Withdrawn: Withdraw
    Dropped --> [*]
    Accepted --> [*]
    Declined --> [*]
    Withdrawn --> [*]
```

| State | The proposal |
|---|---|
| Draft | is being formed or changed, and promises nothing |
| Sent | is with the acquirer, and binds the supplier as far as it says |
| Dropped | was given up before it was sent |
| Accepted | is what the agreement is made from |
| Declined | was not taken, or has run out |
| Withdrawn | was taken back before it was accepted |

## Transitions

Move the proposal between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | it is decided to answer a request | a draft holding the elements known, with each estimate marked as one |
| Send | whoever may bind the project | the draft passes the checks below and is approved | the proposal with the acquirer, and the date and the version recorded |
| Change | the agent, with the consent of whoever approved it | the acquirer asks for something else, or a mistake is found | a new version in Draft, and the acquirer told whether the earlier one still holds |
| Drop | the agent, on the decision that drops it | the project does not want to offer after all | the reason recorded, and the acquirer told where it waits for an answer |
| Accept | the acquirer | the proposal suits it | the acceptance recorded, and the agreement begun |
| Decline | the acquirer, or the agent, who records that the time has run out | another is chosen, or the time has passed | the reason recorded, as far as it is known |
| Withdraw | whoever approved it | the project can no longer do what it offers | the acquirer told before it has accepted |

## Work

Do the work on the proposal by the tasks of `supply`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Answer what was asked | Go by the order and the numbers of the request |
| Not more than can be done | Offer nothing that is not there or planned without saying so |
| Estimate | Take the price and the dates from an estimate of the work, and leave it to whoever approves how much is put on top |
| Own costs stay inside | Leave out what only the project should know, such as its own costs or its doubts on the acquirer; name them to the user |
| Bad news in front | Say what is not met where the requirement stands, and not in a footnote |
| Short | You should say what the acquirer gets, by when and for how much at the beginning |

## Checks

Check the proposal by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the proposal, complete as Content states |
| Every requirement | Check that each requirement and each question of the request has an answer |
| Adds up | Check that the parts of the price add up, and that the dates fit each other |
| Can be done | Check that the people it names have the time on these dates |
| Rules of the request | Check the form, the length and the date the request asks for |

## Relations

| Work product | Relation to the proposal |
|---|---|
| the request for proposal | is what it answers |
| the contract | takes over what was accepted |
| the contract review record | holds why it was decided to answer, and on which terms |
| the project plan | is formed from it once it is accepted |

## Example

Where you form the proposal and the project sets no form of its own, read `references/example.md` and follow its form.
