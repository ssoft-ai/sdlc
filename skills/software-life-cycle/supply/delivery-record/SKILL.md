---
name: delivery-record
description: Forms and keeps the delivery record - what was handed over to whom, where, when and how, who confirmed that it arrived, and which responsibility, rights or access passed with it -, such as a delivery note, a proof of delivery, a handover protocol of source code, accounts or the running of a service (record of transfer), or the lines on a published release, what it holds, its states, how it is checked, and an example. Use when a release, a device, documents, code or data are sent, uploaded, published or handed over to a customer, another team or a new owner; when a receipt is confirmed or something is missing, damaged or sent again; when it is asked who got which version and when. Not for giving a build to those who test it, for whether the thing is accepted, for approving a release, for how a delivery is carried out, nor for installing it.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Delivery record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the delivery record - "the record" below: the evidence that something was handed over and arrived.
Other processes keep it by this skill too, such as where an element of the infrastructure is given to those who use it.
There the tasks of that process hold in place of those of the supply process.
It takes the form the parties use, such as a note that is signed, a message with its answer or a comment on the issue of a release.
The record of transfer, which tells what passed into the hands of another for good, is a part of it, or stands apart where the transfer comes later.
The delivery instructions, the product release approval record, the acceptance record and the installation record are other work products.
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

The record settles later who had what from when on, without anyone having to remember it.
It serves the outcomes product provided and responsibility transferred.
It is read by both sides, by those who pay or bill for the delivery, and by those who look for who runs which version.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For a release published for anyone, a few lines are enough.
Where only a part is asked for, such as the transfer of an account, hold the elements that part needs.
An element recorded elsewhere, such as in the instructions for the delivery, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was delivered, by whom, under which agreement or order where there is one, a number or a date to find it by, and its state |
| Items | always | each thing delivered, the documents included, with its version, its number of pieces where it has one, and a mark by which it can be told from another, such as a tag, a checksum or a serial number |
| Not delivered | something agreed or expected is not in it, or differs | what, why, and when it follows |
| Release | someone has to approve before it goes out | who approved it and when, or the reference |
| Addressee | always | the organization and the person it went to; for a published product, who can get it |
| Address | always | where it was brought, such as a house, a repository, a registry or an account |
| Way | always | how it was brought there, and how it was kept from being changed or read on its way |
| Dates | always | when it was sent and when it arrived |
| Receipt | always | who confirmed that it arrived, when, and in which condition; for a published product, who saw it in its channel; or that the confirmation is still missing |
| Problems | something was lost, damaged, missing or refused | what, who told whom, and what was done about it |
| Transfer | responsibility, rights, access or the running passes to the other side | each of them, from whom to whom, from which moment, and by which term or act |
| What stays | something passes to the other side | what the giver still answers for, still holds, such as a copy or an access, and until when |
| Corrections | an entry was corrected after the record was concluded | what, why, when and by whom |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Begin
    Open --> Sent: Send
    Sent --> Open: Not arrived
    Sent --> Received: Confirm
    Received --> Sent: Send the rest
    Received --> Concluded: Conclude
    Open --> Cancelled: Cancel
    Concluded --> Concluded: Correct
    Cancelled --> [*]
    Concluded --> [*]
```

| State | The record |
|---|---|
| Open | holds what is to be delivered, and nothing has gone out |
| Sent | says that the delivery is on its way or lies ready, and that nobody has confirmed it |
| Received | holds the confirmation, and something is still to come, such as a missing part or the transfer |
| Concluded | is complete, and is kept as evidence |
| Cancelled | was given up, as the delivery did not take place, and is kept with the reason |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent, or whoever delivers | something is to be delivered or handed over | the items, the addressee and the address entered |
| Send | whoever delivers | the delivery is approved where it has to be, and is ready | the items entered as they went out, with the date and the way, and the addressee told that it comes |
| Not arrived | whoever delivers | the delivery is lost, comes back or is refused, or the time for it has passed | what happened noted, and settled whether it is sent again or cancelled |
| Confirm | the addressee; the agent, who records the answer; for a published product, whoever looks into its channel from outside | the delivery has arrived | who confirmed what and when recorded, and what is missing or damaged named |
| Send the rest | whoever delivers | something is missing, damaged or to follow by agreement | the further items entered with their date |
| Conclude | whoever delivers | all of it is confirmed, and what was to pass has passed | both sides have the record, and those who bill, support or track versions told |
| Cancel | whoever delivers, on the decision that cancels it | the delivery is no longer wanted | the reason recorded, and what had gone out taken back or accounted for |
| Correct | the agent | an entry proves wrong | the right entry beside the former one, and the other side told |

## Work

Do the work on the record by the tasks of `supply`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the thing | Take the items from what lies at the address, such as the package in the registry, not from the plan of the delivery |
| Word of the other side | Take the receipt from whoever received it; that it was sent shows no arrival |
| Arrived is not accepted | Say of the receipt that it confirms the arrival, and leave to the acceptance whether the thing is as agreed |
| At once | Write the record on the day of the delivery |
| No secrets | Write that a key or a password was handed over and how, and never the key or the password |
| Both hands | For a transfer, name each thing with someone who has it from then on, and have the giver's access end or say until when it stays |
| Moment | Name the moment from which the other side answers for the thing, by the agreement, and ask where the agreement does not say it |
| Many receivers | You may keep a single record for a delivery to many, with the list of those who got it |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Can be found again | Check that each item can be told from every other version of it by its mark |
| Compared | Check the items against the agreement or the release approved, and that each difference is named |
| Confirmed | Check that the receipt names a person and a day |
| No gap | For a transfer, check that at no time nobody or both sides answer for the thing without having agreed to it |
| Nothing left over | For a transfer, check that no access, key or copy remains with the giver that the record does not name |

## Relations

| Work product | Relation to the record |
|---|---|
| the delivery instructions | say how the delivery is carried out; the record says that it was |
| the product release approval record | allows the release to go out |
| the test item transmittal report | hands an item to those who test it, before it is delivered |
| the acceptance record | says whether what arrived is what was agreed |
| the installation record | tells that it was put into operation |
| the contract | says what is delivered, when and what passes with it |
| the agreement closure record | rests on the record for the deliveries and the transfer |
| the configuration record | refers to the record for where a release was brought |
| the asset register | holds from then on what was handed over inside the organization |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.
