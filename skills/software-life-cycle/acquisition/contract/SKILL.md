---
name: contract
description: Forms and keeps the contract - what two parties have agreed on a product or a service, such as what is done, by when, for what, how it is accepted and what holds when things go otherwise -, such as a development or freelance contract, a statement of work, an order, a maintenance agreement or an order by which one team of a company pays another for its work, on the side of the one who orders as of the one who supplies, what it holds, its states, how it is checked, and an example. Use when an agreement is drafted, concluded or changed. Not for judging whether to sign one, for closing one that is over, for the licence of a library, for an offer or a request for one, or for the service levels alone.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Contract

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the contract - "the contract" below: the agreement between an acquirer and a supplier, written down.
Where the project is the supplier, read the skill of the supply process too, and follow its rules on agreements in place of those of the acquisition process.
It takes the form the parties use, such as a document to be signed, an order with its confirmation or an exchange of messages.
Between parts of the same organization it is often called a memorandum of understanding.
The request for proposal, the proposal, the service level agreement and the acceptance plan are other work products.
The terms and the tasks of `acquisition` apply to it; the rules below add what concerns the contract itself.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The contract lets both sides know what each has to do, and settles beforehand what they would otherwise quarrel about.
It serves the outcomes agreement established and obligations satisfied.
It is read by both sides, by the project planning and the project assessment and control processes, and by whoever checks, runs or supports what is delivered.

## Content

Hold in the contract each element below whose condition holds, complete as its last column states.
For a small order, a page is enough.
Where only a part is asked for, such as a clause on changes, hold the elements that part needs.
An element that stands in a document the contract names as a part of it needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | its title, its date or version, its state, and the documents that are a part of it, in the order in which they prevail |
| Parties | always | who they are, who speaks for each, and who may sign |
| Purpose | always | what the acquirer wants to reach by it |
| Work | always | what the supplier does, with whom and by what means where the parties settle it, and what is outside of it |
| Requirements | always | what the result has to meet, the rules of law a party names included, and who works them out further, where that is a part of the work |
| Deliverables | always | each, documents, code and accounts included, and in which way it is handed over |
| Dates | always | the beginning, the milestones, the deliveries and the end |
| Way of working | the parties settle how the work is done | the life cycle model, the processes, the standards and practices, and what of them is adapted |
| Duties of the acquirer | always | what the acquirer gives, such as data, equipment, rooms or the time of its people, what it answers and decides, and by when |
| Price and payment | something is paid | the price, what it includes, and what is paid when and on which event |
| Reports and reviews | the work takes longer than a delivery | how the acquirer follows the progress and the quality, how often, and who holds the reviews and audits |
| Checks and acceptance | always | how the result is verified, validated and accepted, by which criteria, by whom, in which time, and what a silence means |
| Rights | always | who owns the result, the data and the documents, and who may use them how |
| Components of others | the result contains or needs them | that they are listed with their licences, which licences are admitted, and what warranty holds for them |
| Data and secrecy | a party learns or holds something that is not public | what, how it is protected, and what happens to it at the end |
| Subcontractors | always | whether others may do a part, how the work with them goes, and who answers for them |
| Warranty and support | something is owed after the acceptance | what, such as corrections, spare parts or servicing, for how long and how fast; for a service that goes on, its levels, or the service level agreement |
| Risks | risks were found that a side carries | what is agreed on each, such as a limit to the liability |
| Changes | always | how a change is asked for, judged and agreed, and in which form |
| Exceptions | a side may need to depart from a term without changing it | how it asks for this, who grants it, and in which form |
| Problems | always | what holds when a date, a requirement or a payment is missed, and how a dispute is settled |
| End | always | when it ends, who may end it earlier and how, what is then paid and handed over, and to whom |
| Review | a side has to show that it was reviewed before it agreed | who reviewed it for that side and when, or the reference to the contract review record |
| Signatures | the parties sign | who has signed for each side, and when |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Conclude
    InForce --> InForce: Change
    Draft --> Dropped: Drop
    InForce --> Closed: Close
    InForce --> Terminated: Terminate
    Dropped --> [*]
    Closed --> [*]
    Terminated --> [*]
    InForce: In force
```

| State | The contract |
|---|---|
| Draft | is being formed or negotiated, and binds no one |
| In force | binds both sides |
| Dropped | was not concluded, and is kept with the reason |
| Closed | has been carried out by both sides, with no point open |
| Terminated | was ended before it was carried out, and what remains to be done is settled |

## Transitions

Move the contract between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for the side it works for | the parties want to agree on a product or a service | a draft with the points not agreed yet marked |
| Conclude | the persons authorized by each side | the draft passes the checks below and both sides accept it | the acceptance of both recorded, such as by the signatures, and those told who have to carry it out |
| Change | both sides, by the way the contract sets | something agreed has to change | the change accepted by both and recorded with the contract, and its date |
| Drop | the agent, on the word of the side it works for | a side no longer wants the agreement | the reason recorded, and the other side told |
| Close | the agent, on the decision of the side it works for | what each side owed is done and no point is open | the agreement closure record closed, and the other side told |
| Terminate | the side that has the right to, or both | a reason the contract names has come, or both want it | the end declared in the form the contract sets, and what is still owed, returned or handed over listed |

## Work

Do the work on the contract by the tasks of `acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Plain words | Write in words both sides use, and give a word that has a special meaning that meaning once |
| From what was said | Take over the scope, the requirements, the dates and the price from the request and the proposal, as later messages changed them, and name each difference |
| Settled | Take over what the sides have settled in the words agreed, and do not open it again |
| Times | Where the result is needed by a certain day, set each period before it, such as the one for the acceptance or the delay after which a side may end the contract, so that time is left to act on what comes of it; where the dates agreed leave none, tell the user |
| For a side | Say for whom you draft or read, and name what is unfavourable to that side |
| Not for the other side | Keep out of the contract what only the side you work for is to know, such as its limit, and tell it to the user |
| Otherwise | Go through what could go otherwise, such as a late delivery, a failed acceptance, a change of mind or a party that disappears, and see that the contract has an answer to each |
| A change | Leave the text as it was agreed, and record the change beside it, such as in an amendment, with what held before and what holds now |
| What a change touches | Go through the contract point by point, and take into the change each point it makes untrue, also where the sides did not speak of it |
| Form of the house | Where a side has a form of its own, use it, and name what of the elements above it lacks |
| Open points | Mark each point not both sides have agreed to, such as an offer not answered yet, propose a text for it that serves the side you draft for, and state nothing as agreed that is not |
| Not signed by the agent | Leave the conclusion to the persons authorized |

## Checks

Check the contract by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the contract, complete as Content states |
| A single sense | Check that each duty says who does what by when, and can be read in a single sense |
| No contradiction | Check that the documents that are a part of it do not contradict each other, or that it says which prevails |
| Adds up | Check that the parts of the price add up, and that each payment hangs on an event both can see |
| Can be kept | Check that the side you work for can do what it promises |
| Both sides | Check that it says what each side does, and not only the supplier |

## Relations

| Work product | Relation to the contract |
|---|---|
| the request for proposal; the proposal | are what it is made from |
| the service level agreement | holds the levels of a service, as a part of it or beside it |
| the acceptance plan; the acceptance record | carry out what it says on acceptance |
| the change request | asks for a change of it |
| the contract review record | tells how it was checked before it was agreed |
| the agreement closure record | shows that what it asks of both sides is done |
| the project plan | carries out the part of the project |
| the commitment record | holds what is promised inside an organization without a price, such as the time of a person |

## Example

Where you form the contract and the project sets no form of its own, read `references/example.md` and follow its form.
