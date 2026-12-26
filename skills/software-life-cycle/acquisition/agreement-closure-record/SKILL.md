---
name: agreement-closure-record
description: Forms and keeps the agreement closure record - whether everything an agreement asked of both sides is done, what was delivered and paid, what is still open, what came back or was deleted, what goes on afterwards, and who declared it closed -, such as the closing of a contract, an order or a subscription, a notice of completion or the confirmation that a payment has arrived, what it holds, its states, how it is checked, and an example. Use when a contract, an order or a subscription ends, by its term, by being fulfilled or before its time; when it is checked whether anything is still owed; when accesses, data or devices go back to a supplier or a customer; when a payment is confirmed; when a supplier or a customer is told that a contract is done with. Not for accepting what was delivered, for agreeing on or changing a contract, for closing a project, nor for shutting down a system.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Agreement closure record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the agreement closure record - "the record" below: the evidence that an agreement is done with, for both sides.
The side that supplies closes an agreement by this skill too.
There the tasks of the supply process hold in place of those of the acquisition process.
It takes the form the parties use, such as a page with a mail to the other side.
The confirmation of a payment and the notice of completion are parts of it, and may go out alone.
The acceptance record, the delivery record, the contract and the record of the portfolio decision are other work products.
The terms and the tasks of `acquisition` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets both sides stop thinking of an agreement, since nothing is owed that it does not name.
It serves the outcome obligations satisfied.
It is read by both sides, by those who keep the money and the contracts, and by whoever deals with the same party again.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the confirmation of a payment, hold the elements that part needs.
For an order without anything left to give back, a few lines are enough.
An element recorded elsewhere, such as in the acceptance record, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which agreement, between whom, from when, with its changes, and the state of the record |
| Reason | always | why it ends, such as fulfilled, its term over, ended by a side or by both, with the day from which it no longer holds and the term it rests on |
| Deliveries | always | what was to be delivered, and that it was delivered and accepted, or what was agreed in its place |
| Payments | always | each payment owed, its sum, what it was for, when it was made and that it arrived, with the sum of them against the price; or what was agreed in return, or that nothing was |
| Other duties | the agreement asks for more, such as support, a warranty, reports or a notice | each of them, for both sides, and by what one sees that it was done |
| Open points | something is not done or is disputed | each, with who settles it, how and by when, and the consent of both sides |
| Claims | a side asks for something because the agreement was not kept | what, and what was agreed on it; or that it goes on as a dispute |
| Given back | a side holds something of the other, such as devices, documents, data, keys or accesses | each, with when it was given back, deleted or withdrawn, and who confirmed it |
| What goes on | something holds beyond the end, such as secrecy, rights, a licence or a warranty | each, until when, and who looks after it |
| Who takes over | what the agreement provided is still needed | who does it from then on |
| Decision | always, once it was taken | that the agreement is closed, who decided it for each side that has to, and when |
| Notice | always | when and by whom the other side was told, and what it answered |
| Experience | one may deal with this party or make such an agreement again | what one would do again with this party or in such an agreement and what not, and where that was entered |
| Corrections | something came up after the closing | what, when, and what was done |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Begin
    Draft --> PointsOpen: Name what is open
    PointsOpen --> Draft: Settle
    Draft --> Closed: Close
    PointsOpen --> Dropped: Drop
    Draft --> Dropped: Drop
    Closed --> Closed: Supplement
    Dropped --> [*]
    Closed --> [*]
    PointsOpen: Points open
```

| State | The record |
|---|---|
| Draft | is being formed, and the agreement still binds |
| Points open | names what keeps the agreement open, with whoever settles it |
| Closed | says that nothing is owed but what it names, and is kept |
| Dropped | was given up, as the agreement goes on, and is kept with the reason |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | the last duty of the agreement is about to be done, its term is about to end, or a side ends it | each duty of both sides entered from the text of the agreement and its changes |
| Name what is open | the agent | a duty is not done, or a side claims something | each open point entered, both sides told, and agreed how and by when it is settled |
| Settle | whoever the point names; the agent, who records it | the point is done, the side it is owed to has let it go, or the other side does not answer and whoever speaks for the project has decided how to go on | what came of it entered, with the evidence |
| Close | the party that speaks for the project in the agreement; the agent, who records the decision | the checks below pass and no point is open | the decision recorded, the other side told, and those who keep the money, the contracts and the project told |
| Drop | the agent, on the decision that drops it | the agreement is prolonged, or its end is taken back | the reason recorded, with the new term |
| Supplement | the agent | something comes up afterwards, such as a late bill or a copy of data that was found | what it is and what was done added with its date, and the other side told |

## Work

Do the work on the record by the tasks of `acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the text | Go through the agreement and its changes point by point, for the duties of both sides |
| Evidence | Rest each duty done on something that shows it, such as an entry in the account, an acceptance record or an answer of the other side |
| Before the term | Begin long enough before the end that a fault can still be reported and the data still be fetched |
| Data out first | Fetch what the project needs, and check that it can be read, before an access ends or the other side deletes it |
| All accesses | Look for the accesses in the systems themselves, not in the list of what was once given |
| Still running | Look for what goes on by itself, such as a payment order or a renewal, and stop it |
| Nothing let go by itself | Drop a claim or an open point only on the decision of whoever speaks for the project |
| Told plainly | In the notice, say from when it is closed, what still holds, and until when to object |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Both sides | Check that the duties of both sides are there, not only those of the other |
| Sum | Check that the payments make the price agreed, its changes included |
| Shown | Check that each duty done and each thing given back has its evidence |
| No access left | Check that no account, key or copy remains that the record does not name |
| Nothing hanging | For a closed agreement, check that no point is open and no claim is unanswered |
| Told | Check that the other side has the record or the notice |

## Relations

| Work product | Relation to the record |
|---|---|
| the contract; the commitment / agreement; the service level agreement | hold the duties the record goes through |
| the acceptance record | shows that a delivery was accepted |
| the delivery record | shows what was delivered and what passed to the other side |
| the service report | shows whether the levels promised were kept |
| the supplier management procedure | says how the project parts with a supplier |
| the preferred suppliers register | takes over the experience with the supplier |
| the record of the portfolio decision | closes the project the agreement was for, on the grounds of the record |
| the software retirement plan | holds the end of a system, the agreements on it included |
| the communication record | holds what the sides wrote each other about the end |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
