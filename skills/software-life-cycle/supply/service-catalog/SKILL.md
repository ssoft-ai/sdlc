---
name: service-catalog
description: Forms and keeps the service catalog - which services customers can have, what each does for them, when it runs, how they get it, whom they turn to and what it depends on -, such as the list of services of a company, an IT department or a platform team, or a page on what it offers, what it holds, its states, how it is checked, and an example. Use when the services on offer are listed for customers or for other teams; when a service is added to the offer, changed or withdrawn; when it is asked who answers for a service, how one gets access to it, when it is available, or what stops when it fails. Not for the levels agreed on a single service with their measurement, for how a service is run inside, for the rules of answering requests, for the functions of a product or an interface, nor for a list of devices and licences.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Service catalog

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the service catalog - "the catalog" below: the services the project or its organization offers, each described for those who may use it.
It takes the form its readers use, such as a page for the customers, with the part only those inside need kept apart.
The service level agreement, the service management plan, the customer support procedure, the contract and the user documentation are other work products.
The terms and the tasks of `supply` apply to it; the rules below add what concerns the catalog itself.

## Before the work

1. Where the rules of `supply` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The catalog lets a customer see what there is, whether it suits and how to get it, and lets those inside see what hangs on what.
It serves the outcomes response given and agreement established.
It is read by customers and those who advise them, by those who answer requests, and by those who run and change the services.

## Content

Hold in the catalog each element below whose condition holds, complete as its last column states.
Each service the catalog lists has an entry with the rows from Service down to Dependencies.
What is alike for all services needs to stand only once.
For a single service, or for a team with a few, a page is enough.
An element recorded elsewhere, such as in the agreement, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whose services they are, the date from which the catalog holds, its state, who keeps it, and when its entries are confirmed again |
| Scope | always | for whom the catalog is, and what customers could expect in it and will not find |
| Service | always | its name, what it does for those who use it, in their words, and what it does not do |
| Users | always | who can have it |
| Standing | always | whether it is offered, being prepared or ending, and from when or until when |
| Responsible | always | who answers for it, and who provides it, where that is someone else |
| Hours | always | when it is available, when it is not, such as during planned work, and how its users hear of an interruption |
| Targets | always | the levels promised, in short, with the reference to the agreement that holds them; or that none is promised |
| Getting it | always | how one orders it or begins to use it, how long that takes, and how one gives it up |
| Access | always | who is let in and by what, and what those who use it have to do for its protection |
| Asked of the user | the service needs something on the side of those who use it | what, such as a device, a version or a network |
| Price | always | what it costs, that it costs nothing, or where this is agreed |
| Contacts | always | where to ask for help and where to report a failure, with the times |
| Dependencies | always | the services and the components it rests on, who provides them, and the services that rest on it |

## States

The states below belong to the catalog; where a service stands is told under Standing.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Published: Publish
    Published --> Published: Update
    Published --> Published: Confirm
    Draft --> Dropped: Drop
    Published --> Withdrawn: Withdraw
    Dropped --> [*]
    Withdrawn --> [*]
```

| State | The catalog |
|---|---|
| Draft | is being formed, and offers nothing |
| Published | is what customers choose by |
| Dropped | was given up before it was published |
| Withdrawn | no longer holds, and is kept as a record |

## Transitions

Move the catalog between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for a catalog, or agrees to one where customers ask what there is or nobody can say what hangs on a service | a draft with the services in use, and what is not known of each marked |
| Publish | the party that answers for the offer; the agent, who records the decision | the draft passes the checks below, and whoever answers for each service has confirmed its entry | the decision recorded, and the catalog where its readers look |
| Update | the agent, on the word of whoever answers for the service | a service is added, changed or withdrawn, or something its entry says no longer holds | the entry right from the day the change holds, the catalog with its new date, and the users of the service told of what they will notice |
| Confirm | whoever answers for each service; the agent, who asks them | the time set for it has come | each entry confirmed or corrected, with the date |
| Drop | the agent, on the decision that drops it | the catalog is not wanted | the reason recorded |
| Withdraw | the agent, on the decision that withdraws it | nothing is offered any more, or another catalog takes its place | the catalog marked, with the reference to what replaces it, and its readers told |

## Work

Do the work on the catalog by the tasks of `supply`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Only what is there | List as offered only what someone runs and supports today; what is being prepared stands apart, with its day only where it is certain |
| As the customer sees it | Tell what the customer can do with a service, not which programs provide it |
| From the agreement | Take hours and targets from the agreement in force, and say no more than it does |
| Word of the responsible | Enter nothing on a service before whoever answers for it has agreed |
| Down to the outside | Follow what a service rests on until a party outside, and name that party |
| Inside part | Keep out of the part for customers what only those inside need or what helps an attacker, such as the names of servers |
| With the change | Change the entry as a part of the work that changes the service |
| Ending | Leave a service that ends in the catalog, with its last day and what can take its place, until nobody uses it |

## Checks

Check the catalog by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the catalog, complete as Content states |
| Can be chosen by | Read each entry as a customer, and check that one can tell whether it suits and what to do to get it |
| Agrees with the agreements | Check hours, targets and prices against the agreements and the published terms |
| Contacts answer | Check that each contact exists and is attended at the times given |
| Both directions | Check that a dependency named with a service stands with the other one too, where that is in the catalog |
| Complete | Check the list against what customers use and pay for, and against what is running |
| Public part | Check that the part for customers holds nothing meant for those inside only |

## Relations

| Work product | Relation to the catalog |
|---|---|
| the service level agreement | holds the levels of a service with their measurement; the catalog gives them in short |
| the service management plan | says how a service is run, and has a new one entered in the catalog |
| the contract | says what a customer has taken of the offer, and for what price |
| the customer support procedure | says what becomes of a matter brought to the contacts |
| the customer request | asks for a service of the catalog, or for something it does not hold |
| the configuration record | holds the versions and the relations of the items the services consist of |
| the user documentation | says how a service is used |

## Example

Where you form the catalog or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
