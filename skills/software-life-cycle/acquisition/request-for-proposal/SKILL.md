---
name: request-for-proposal
description: Forms and keeps the request for proposal - what a project tells possible suppliers of the work it wants done, and what they are to answer -, such as a request for a quote, a tender, a call for bids or a mail to freelancers, what it holds, its states, how it is checked, and an example. Use when offers for a product, a service or development work are asked for; when a brief for an agency or a contractor is written; when questions of bidders are answered or a request is changed. Not for working out what a service has to do, for the answer to such a request, for the agreement that follows, or for the plan of the purchase.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Request for proposal

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the request for proposal - "the request" below: what possible suppliers are told and asked, so that each can make an offer and the offers can be compared.
It takes the form suppliers of the kind are used to, such as a mail, a document or the form of a tender platform.
Where a form is set, such as by a public body, use it.
The acquisition plan, the proposal, the contract and the product requirements are other work products.
The terms and the tasks of `acquisition` apply to it; the rules below add what concerns the request itself.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The request lets a supplier who knows nothing of the project judge whether it can do the work, at what price and by when.
It lets the project compare the answers.
It serves the outcomes request prepared and supplier selected.

## Content

Hold in the request each element below whose condition holds, complete as its last column states.
For a small job, a mail is enough.
Where only a part is asked for, such as the instructions for the answer, hold the elements that part needs.
An element that stands in another document given with the request needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what is asked for, by whom, the date or the version, its state, and whom to ask |
| Background | always | what the acquirer does and what it needs the product or the service for, as far as a supplier needs it |
| Scope | always | what the work includes, and what it does not |
| Requirements | always | each by a number, those on quality included, in a form that can be checked, with those that must be met told from the others |
| What is delivered | always | each thing to be handed over, documents and source code included |
| Constraints | something limits the way the work is done | each, such as a process to be followed, the environment, a technology, a standard or a rule on data |
| Work of others | others take part in the work or support it | who does what, so that a supplier can say how it will work with them |
| What the acquirer gives | the work needs something of the acquirer | what, such as access, data or answers, and when |
| Dates | always | when the work is to begin and to be done, and the milestones at which it is looked at |
| Acceptance | always | the criteria by which the result is accepted, and how they are checked |
| Terms | always | those the acquirer expects to be agreed, such as the kind of price, the payment, the rights to the result, secrecy and support |
| Subcontractors | always | whether parts may be given to others, and what has to be told of them |
| What the answer holds | always | what each proposal has to say, and in which form |
| How to answer | always | by when and to whom, until when questions are answered, and how everyone hears the answers |
| Choice | always | the criteria, their weight where they have one, and when the suppliers hear the result |
| Cost | the acquirer names a limit or an expected price | the limit or the price |
| Changes | the request was changed after it was sent | what changed, and whether there is more time to answer |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Sent: Send
    Sent --> Sent: Change
    Draft --> Dropped: Drop
    Sent --> Closed: Close
    Sent --> Withdrawn: Withdraw
    Dropped --> [*]
    Closed --> [*]
    Withdrawn --> [*]
```

| State | The request |
|---|---|
| Draft | is being formed, and no supplier has it |
| Sent | is with the suppliers, who can ask and answer |
| Dropped | was given up before it was sent |
| Closed | has run out: the time to answer has passed and the suppliers know the result |
| Withdrawn | was taken back after it was sent, and the suppliers know it |

## Transitions

Move the request between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | offers are to be asked for | a draft holding the elements known, with what the project has to decide marked |
| Send | whoever speaks for the acquirer | the draft passes the checks below and is approved by whoever decides on the acquisition | the request with each supplier at the same time, and the date recorded |
| Change | whoever speaks for the acquirer | an answer to a question concerns everyone, or the request has to change | the change or the answer with every supplier, and more time given where they need it |
| Drop | the agent, on the decision that drops it | offers are no longer wanted | the reason recorded |
| Close | whoever speaks for the acquirer | a supplier is chosen, or none | each supplier told the result with the reasons |
| Withdraw | whoever speaks for the acquirer | the work is no longer wanted or is obtained in another way | each supplier told, with the reason |

## Work

Do the work on the request by the tasks of `acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| As an outsider | Read the request as someone who knows nothing of the project, and explain or replace each word only insiders know |
| What, not how | You should say what is needed and leave the solution to the supplier, except where the way matters to the project |
| Two readings | Remove each requirement that could be read in two ways, such as "fast", by a value or an example |
| No secrets | Leave out what a supplier who is not chosen should not know, such as access data, real data of customers or a weakness |
| Equal treatment | Tell every supplier the same, and at the same time |
| Effort of the answer | You should ask only for what the choice needs |

## Checks

Check the request by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the request, complete as Content states |
| Can be priced | Check that a supplier could name a price and a date from the request and what it gives alone |
| Comparable | Check that the answers, given as asked, can be compared by the criteria for the choice |
| Agrees with the plan | Check that the scope, the dates and the terms are those the acquirer has decided on |
| Decided | Check that nothing in it promises what no one has decided |

## Relations

| Work product | Relation to the request |
|---|---|
| the acquisition plan | says how the acquisition is done, and what of it the request tells |
| the product requirements; the service requirements; the stakeholder requirements; the data requirements | are what the request asks to be met |
| the proposal | is the answer to it |
| the supplier selection criteria | are told in it |
| the contract | takes over its scope, requirements and terms |

## Example

Where you form the request and the project sets no form of its own, read `references/example.md` and follow its form.
