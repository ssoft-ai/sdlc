---
name: acquisition-plan
description: Forms and keeps the acquisition plan - what a project obtains from others, why that way, from whom, by when, for how much and how it is accepted -, such as a make-or-buy paper for a need already decided on, a procurement or sourcing plan or a few lines on a tool to be bought, what it holds, its states, how it is checked, and an example. Use when it is planned to buy, order or have something built; when it is laid down how a supplier will be chosen, watched and paid; when it is worked out what an order costs and how it is paid. Not for the request sent to suppliers, for the agreement with one, for the comparison of libraries for a small need, or for the plan of the project as a whole.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Acquisition plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the acquisition plan - "the plan" below: how the project obtains something from others, from the need to the end of the agreement.
It takes the form the project keeps such plans in, such as a page, an issue or a part of the project plan.
The acquisition strategy is a part of it: the way chosen, and why.
The supplier selection criteria are a part of it too.
The request for proposal, the contract, the acceptance plan and the supplier management procedure are other work products.
The terms and the tasks of `acquisition` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets those who give the money decide, and those who carry the acquisition out know what comes when and who does it.
It serves the outcome request prepared.
It is read by the project planning process, by whoever decides on the money and by those who will run and support what is obtained.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
For something small, a few lines are enough.
Where only a part is asked for, such as the way to choose a supplier, hold the elements that part needs.
An element recorded elsewhere, such as in the requirements or the project plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what is to be obtained, the version or the date of the plan, its state, and who has decided on it |
| Need | always | what it is for, who will use it, and what happens without it |
| Requirements | always | what it has to do and to keep to, or where this stands |
| Setting | what is obtained becomes a part of a system or a site | the system, its parts at hand, and where it will run, now and later |
| Ways compared | the way was open | each, such as buying, making, ordering, extending what is there or a combination, with its cost, its risk and its benefit |
| Way chosen | always | the way, and why |
| Suppliers | always | who comes into question, or where they are looked for |
| Criteria for the choice | suppliers or products are to be compared | each, such as on the profile and the ability of the supplier, its logistics, the way it develops, what it does itself and what it gives to others, and how far it meets the requirements; and how each is evaluated |
| Kind of agreement | something is ordered | such as a fixed price or payment by the hour, and why |
| Cost | always | what is expected to be spent, running costs included, and who has granted it |
| Steps and dates | always | each step from the request to the end of the agreement, by when |
| Looks at the work | something is ordered | when and how the work of the supplier is reviewed or audited |
| Acceptance | always | by which criteria and in which way it is accepted, and by whom |
| Life afterwards | always | who runs it, maintains it and helps with it, for how long, and what of this is a part of the order |
| Work to be done | something is developed for the project | the life cycle model followed, which life cycle processes are needed, and which of them the supplier carries out |
| Those who take part | always | who pays, who decides, who speaks with the supplier, and who will use and support it |
| Means | the acquisition needs something not at hand, such as a method, a tool or a skill | each, with who provides it and by when, training included |
| Risks | always | each, with what is done about it, such as a supplier that gives up |
| Changes | the plan has an earlier version | what changed from it, and why |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Dropped --> [*]
    Completed --> [*]
    Stopped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and nothing is asked for or bought by it |
| In force | is being carried out |
| Dropped | was given up before it came into force, and is kept with the reason |
| Completed | has been carried out: what was to be obtained is accepted, paid for, and in the hands of those who run it |
| Stopped | was given up on the way, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | something is to be obtained and the way is not laid down yet | a draft holding the elements known |
| Put in force | whoever decides on the money and the supplier; the agent, who records the decision | the draft passes the checks below | the decision recorded, and those who take part told |
| Revise | whoever put the plan in force; the agent, who records the decision | the plan has to change, such as when no offer keeps to the cost | the change recorded with its reason, and the earlier text retrievable |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Complete | the agent | what was obtained is accepted, paid for, and in the hands of those who run it | the plan compared with what came of it, and what was learned recorded |
| Stop | the agent, on the decision that stops it | the need has gone, or no way remains to meet it | the reason recorded, and what is owed under an agreement named |

## Work

Do the work on the plan by the tasks of `acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Need before way | Settle the need and the requirements before you look at products and suppliers |
| As small as the matter | You should fit the plan to what is at stake, by the cost, the time it binds and how hard it is to leave the supplier |
| Way out | You should think of the end before the beginning: how the project gets its data, its code or another supplier |
| Own work counted | Count the work of the project itself, such as answering questions, reviews and acceptance |
| Prices | Say of each price where and when it was found, or that it is an estimate |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Way and reasons | Check that the way chosen follows from the comparison |
| Adds up | Check that the costs add up, and that each has a source |
| Dates | Check that each step has the time it needs, that of the supplier included |
| Acceptance | Check that each requirement can be checked in the way named |

## Relations

| Work product | Relation to the plan |
|---|---|
| the product need assessment | says which kind of solution the need asks for |
| the project plan | holds the dates and the money of the project the acquisition is a part of |
| the service requirements | say what a service has to do that is to be acquired |
| the request for proposal | asks the suppliers for offers by the plan |
| the contract | holds what is agreed with the supplier chosen |
| the acceptance plan | holds how what is delivered is checked |
| the supplier management procedure | says how suppliers are chosen and dealt with in general |

## Example

Where you form the plan and the project sets no form of its own, read `references/example.md` and follow its form.
