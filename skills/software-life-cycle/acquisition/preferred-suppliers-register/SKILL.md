---
name: preferred-suppliers-register
description: Forms and keeps the preferred suppliers register - which suppliers and subcontractors the project may buy from or could ask, what each provides, by what it has shown that it can, how it did so far, and which are to be avoided and why -, such as a list of approved suppliers, a vendor list or a table of the services and firms a company depends on, what it holds, its states, how it is checked, and an example. Use when a supplier is entered, approved, put on hold or taken off the list; when it is asked whom to ask for an offer, who has done such work before or how a supplier has done; when the suppliers are looked through at the turn of a year; when a contract with a supplier has ended and what was learned is to be kept. Not for the rules of choosing and watching suppliers, for comparing the offers of an order, for the contract itself, nor for a list of the libraries a product is built from.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Preferred suppliers register

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the preferred suppliers register - "the register" below: the suppliers the project knows, with what it knows of each.
It takes the form the project keeps lists in, such as a table with a page for a supplier much depends on.
The supplier management procedure, the evaluation report on a supplier, the acquisition plan and the contract are other work products.
The terms and the tasks of `acquisition` apply to it; the rules below add what concerns the entry itself.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The register spares the project from finding out anew who can do a thing, and from asking again whoever has failed it.
It serves the outcome supplier selected.
It is read by whoever needs something from outside, by those who decide on it, and by those who watch over the suppliers.

## Content

Hold in the entry each element below whose condition holds, complete as its last column states.
Each supplier has an entry with the rows from Supplier down to Reason.
A supplier little depends on needs a line only.
An element recorded elsewhere, such as in the contract, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whose register it is, the date of its last change, and who keeps it |
| Scope | always | which suppliers belong in it and which do not |
| Way on and off | no procedure in force says it | who enters, approves and removes a supplier, by which criteria |
| Supplier | always | its name, how it is reached, and who there answers for what the project gets |
| Provides | always | what it does or could do for the project, and for what it is approved |
| Standing | always | whether it could be asked, is approved, is on hold or was removed, since when, and by whose decision |
| Our side | the project works with it | who speaks with it, and who does so when they are away |
| Qualification | always | what it has shown that it can do, by what, such as work seen, a trial, references or a certificate, who judged it and when, and until when that holds; or that nothing was looked at yet |
| History | always | what it has done for the project, how it kept to it, and what went wrong with what became of it; or that there is none |
| Weight | the project depends on it | what stops when it fails, and who could take its place |
| Agreement | there is one | where it is, until when it binds, and by when it can be ended |
| Limits | it is not approved for everything | what it may not be given, or up to which sum, and why |
| Next look | it is approved or on hold | when it is looked at again, and by whom |
| Reason | it is on hold, was removed or was not taken | what happened, in facts, and what would change it |

## States

The states below belong to an entry, not to the register, which is kept as long as the project buys anything.

```mermaid
stateDiagram-v2
    [*] --> Potential: Enter
    Potential --> Approved: Approve
    Potential --> Removed: Remove
    Approved --> Approved: Confirm
    Approved --> OnHold: Put on hold
    OnHold --> Approved: Take back
    OnHold --> Removed: Remove
    Approved --> Removed: Remove
    Removed --> Potential: Consider again
    Removed --> [*]
    OnHold: On hold
```

| State | The entry |
|---|---|
| Potential | names a supplier that could be asked and has not yet shown that it can |
| Approved | names a supplier one may order from, within the limits given |
| On hold | names a supplier from whom nothing new is ordered until a matter is settled |
| Removed | names a supplier no longer asked, and is kept with the reason |

## Transitions

Move an entry of the register between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Enter | the agent, or whoever has found the supplier | a supplier could do something the project needs, or has made an offer | what it could provide and where that is known from entered |
| Approve | whoever the procedure names; the agent, who records the decision | the qualification was looked at by the criteria and meets them | the decision, its grounds, the limits and the next look recorded |
| Confirm | whoever keeps the register, with those who work with the supplier | the time for the next look has come, or a piece of work has ended | the history, the qualification and the agreement brought up to date, with the date |
| Put on hold | whoever the procedure names; the agent, who records the decision | the supplier has missed what was agreed, or its qualification has run out | the reason and what has to happen recorded, and those told who order from it |
| Take back | whoever the procedure names; the agent, who records the decision | what had to happen has happened, and was looked at | the evidence and the decision recorded |
| Remove | whoever the procedure names; the agent, who records the decision | the supplier has failed, has given up what it provided, or is no longer wanted | the reason recorded, the entry kept, and the work under way with it settled |
| Consider again | whoever keeps the register | the reason of the removal no longer holds | the new facts entered beside the former reason |

## Work

Do the work on the entry by the tasks of `acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Facts | Enter what was seen, with its date and where it is recorded, such as days late or failures, and no opinion on people |
| As if they read it | Word each entry so that the supplier could read it |
| Good and bad | Enter what went well as you enter what failed |
| After each piece of work | Bring the entry up to date when a piece of work ends, not only at the yearly look |
| Also those not taken | Keep those asked and not taken, with the reason, for the next choice |
| For what | Approve a supplier for a kind of work, not as such |
| No choice by itself | For an order, compare offers as the procedure asks also where a supplier is approved |
| Dead entries | Remove at each look whoever no longer exists or no longer does this |

## Checks

Check the entry by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in each entry, complete as Content states |
| Complete | Check the register against the bills and the contracts of the last year |
| Grounds | Check that each approval names what it rests on |
| Up to date | Check that no next look, no qualification and no term of notice has passed unnoticed |
| Weight | Check that for each supplier the project cannot do without, someone is named who could take its place |
| Reasons | Check that each entry on hold or removed says why, in facts |

## Relations

| Work product | Relation to the entry |
|---|---|
| the supplier management procedure | says how a supplier gets on the register and off it, and how it is watched |
| the supplier selection criteria | say what a supplier has to show |
| the evaluation report | holds the evaluation of a supplier an entry rests on |
| the proposal; the decision record | show who was asked, who was taken and why |
| the contract; the service level agreement | hold what was agreed with a supplier |
| the agreement closure record | gives the experience when an agreement ends |
| the acquisition plan; the request for proposal | take from the register whom to ask |
| the risk record | takes up the risk of depending on a supplier |

## Example

Where you form the register or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
