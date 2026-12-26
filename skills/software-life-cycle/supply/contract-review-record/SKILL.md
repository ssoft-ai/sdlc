---
name: contract-review-record
description: Forms and keeps the contract review record - whether a side can take on a contract as it stands, what differs from what was asked or offered, what cannot be kept, what is risky, unclear or missing, what was reached on each point and what was decided -, such as the notes on a customer's draft or the look at an offer before it goes out (proposal review record), what it holds, its states, how it is checked, and an example. Use when a draft contract, an order with its terms, a change of an agreement or an offer is gone through before it is signed, sent or agreed; when it is weighed whether to answer a request for an offer; when remarks on a contract are collected and answered; when it is asked why a term was accepted, or who looked at it; when an agreement in force provides for a review of it. Not for writing the contract or the offer itself, for comparing the offers of several suppliers, for the minutes of a technical review, nor for closing a contract.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Contract review record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the contract review record - "the record" below: what was found when a contract was looked at before the project binds itself, and what became of each finding.
The side that orders reviews an agreement by this skill too.
There the tasks of the acquisition process hold in place of those of the supply process.
It takes the form the project keeps such notes in, such as a page beside the draft or a comment on the issue of the offer.
The proposal review record, which holds the same on a request for an offer before it is answered and on the project's own offer before it goes out, is this work product too.
The contract, the proposal, the review minutes and the risk record are other work products.
The terms and the tasks of `supply` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `supply` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record keeps the project from promising what it cannot do, and tells later why a term was accepted.
It serves the outcomes response given and agreement established.
It is read by whoever decides on the signature, by those who have to do the work, and by those who negotiate the points.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
A point without a finding needs a word only.
For a small order, the answers to whether it is what was offered, whether it can be done and what is risky are enough, with the decision.
Where only a change is reviewed, hold the elements the change touches.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which contract, offer or request, between whom, which version of the text with its annexes, and the state of the record |
| Occasion | always | why it is reviewed, such as before an offer goes out, before the signature, for a change, or as the agreement provides, and by when the answer is due |
| Reviewers | always | who looked at it, when, and at which part |
| Subject | always | in short, what is to be done or delivered, for what, and whether the requirements are complete and clear |
| Differences | an earlier text is at hand, such as the request or the offer | each place where the text says something else than it, or leaves something out |
| Ability | always | for each group of requirements and each date, whether the project can meet it and by what one knows this, such as the people, their time and the equipment |
| Ability of the other side | always | whether the other side can do its part, such as to pay, to deliver what the work needs and to decide in time, and by what one knows this |
| Money | always | whether the price covers the work with what can go wrong, and when it is paid |
| Risks | always | what can happen under these terms, what it would cost, and what is done about it |
| Fit | always | whether the work suits what the project or the organization wants to do |
| Confidential | always | what each side learns of the other, how it is protected, and whether this can be kept |
| Subcontracted work | others do a part of the work | which part, who answers for it, and whether the terms can be passed on to them; or that the text forbids it |
| Wording | always | each term that can be read in more than one way, with the reading agreed |
| Terms | always | whether the text settles the acceptance, the rights in the result, the liability, changes, delay and the end, and whether each can be accepted |
| Points | something is to be changed or asked | each point with its place in the text, why it matters, whether the signature depends on it, what was proposed, and what came of it |
| Decision | always, once it was taken | whether the project binds itself, on which text, who decided and when, and which risks were accepted with it |

## States

```mermaid
stateDiagram-v2
    [*] --> InReview: Begin
    InReview --> PointsOpen: Ask
    PointsOpen --> InReview: Answer
    InReview --> Decided: Decide
    Decided --> InReview: Review again
    InReview --> Withdrawn: Withdraw
    PointsOpen --> Withdrawn: Withdraw
    Withdrawn --> [*]
    Decided --> [*]
    InReview: In review
    PointsOpen: Points open
```

| State | The record |
|---|---|
| In review | is being formed, and the project has not bound itself |
| Points open | holds points the other side, or someone inside, has yet to answer |
| Decided | says whether the project binds itself and on which text, and is kept |
| Withdrawn | was given up, as nothing is agreed or offered, and is kept with the reason |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent, at the request of the user, or where a text that binds the project is about to be signed or sent | the text is at hand with its annexes | the version, the occasion and the reviewers entered |
| Ask | the agent, or whoever speaks with the other side | points are found that need an answer | the points sent as whoever speaks for the project has approved them, with the day an answer is needed |
| Answer | the agent | an answer or a new text has come, or the day named for it has passed | the answer, or that none came, entered with each point, and the new text compared as a whole with the one reviewed before |
| Decide | whoever may bind the project; the agent, who records the decision | the checks below pass, and no point is open on which the signature depends | the decision, the text it holds for and the risks accepted recorded |
| Review again | the agent | the text changes after the decision, or the agreement in force is to be changed or reviewed | the new occasion entered, and what was decided before kept |
| Withdraw | the agent, on the decision that withdraws it | the project or the other side gives up the agreement or the offer | the reason recorded |

## Work

Do the work on the record by the tasks of `supply`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Whole text | Read the text whole, with every annex and every document it refers to |
| Line by line | Hold the text against the request and the offer line by line, and look for what is missing as well as for what differs |
| Those who do it | Have whoever is to do a part say whether it can be done by the date, and do not answer for them |
| Hard case | Go through what each term means where things go badly, such as a late delivery, a failed test, no answer or an early end |
| Few and weighed | Set apart the points on which the signature depends from those one can live with |
| Wording proposed | Give with each point the wording you propose |
| What the text says | Say what the text says and what follows from it for the project; where the meaning in law decides, ask the user to have it looked at |
| New text | Compare a new version as a whole, not only at the points asked for |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Right text | Check that the text decided on is the text signed or sent |
| Everything reviewed | Check that each point of the text and each annex was looked at by someone named |
| Can be done | Check that each date and each requirement has the word of whoever has to meet it |
| Points settled | Check that each point has an answer, and that the text signed holds what was agreed on it |
| Sums | Check that the parts of the price make the whole, and that they are due when the text says |

## Relations

| Work product | Relation to the record |
|---|---|
| the contract | is what is reviewed, and refers to the record where it has to show a review |
| the proposal | is what is reviewed before it goes out |
| the request for proposal | is held against the text |
| the service level agreement; the commitment / agreement | are reviewed in the same way |
| the risk record | takes up the risks accepted with the signature |
| the review minutes | hold the course of a review meeting; the record holds what was found on the agreement |
| the change request | raises a change of an agreement in force |
| the decision record | holds the choice among several offers |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
