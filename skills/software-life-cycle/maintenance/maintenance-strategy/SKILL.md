---
name: maintenance-strategy
description: Forms and keeps the maintenance strategy, or maintenance plan - which versions of a product are kept up and until when, what is corrected or changed in them, by which criteria, when, by whom and with what -, such as a support policy, a section on supported versions or a yearly plan, what it holds, its states, how it is checked, and an example. Use when it is to be said how long a version is supported, whether corrections are carried back to it, how dependencies are kept current or what preventive work is due when; when a product is handed over to those who maintain it. Not for a particular fix, planning a release, how users get help, nor for ending a product.
metadata:
  sdlc-refines: maintenance
  sdlc-level: work-product
---

# Maintenance strategy

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `maintenance` for its work product, the maintenance strategy - "the strategy" below: how a product in use is kept able to serve; also called a maintenance plan or a maintenance concept.
It takes the form the project keeps its rules in, such as a page for the users on the versions supported and a page for those who maintain the product.
The release plan, the problem management plan, the maintenance procedure, the software retirement plan and the customer support procedure are other work products.
The terms and the tasks of `maintenance` apply to it; the rules below add what concerns the strategy itself.

## Before the work

1. Where the rules of `maintenance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The strategy lets the users know what they can count on, and lets those who maintain the product decide alike from case to case.
It serves the outcomes elements available and needs reported.
It is read by those who maintain and operate the product, by its users and the acquirer, and by the disposal process.

## Content

Hold in the strategy each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the versions supported, hold the elements that part needs.
An element recorded elsewhere, such as in the agreement or the configuration of a tool, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the strategy is kept | the product it is for, its version, as the means the project keeps it in identifies it, and who decides on it |
| Goals | always | what maintenance has to keep, such as an availability or a time in which a known vulnerability is closed, with the source of each |
| Ways weighed | more than one way of maintaining the product was open | each, the criteria they were weighed by, and why this one |
| Supported versions | users can have different versions | which versions are kept up, until when or that no end is set, and what each still receives |
| Kinds of change | always | which corrections, adaptations, improvements and preventive work are made, by which criteria, and what is not done |
| Way of a change | always | where a need is reported and tracked, who analyses and decides it, what its requester is told, what is recorded, how the change is reviewed, tested and accepted, and how it reaches the users |
| Results | always | what the maintenance leaves, such as corrected versions, records and reports, and who receives each |
| Move | the project runs the product | how a move to another environment is managed |
| Carrying back | a correction can be needed in an older version too | to which versions it is carried, and by which criteria |
| Dependencies | the product rests on software or services of others | how they are watched, and when they are updated or replaced |
| Preventive work | something has to be renewed, serviced or replaced before it fails | what, how often, by which method or procedure, and how the use goes on meanwhile |
| Windows | work can disturb the use | when it is done, and how the users are told |
| Means | always | who maintains the product, with what environments, tools and access, how these depend on each other, and how what has to be bought or renewed is obtained, such as hosting or licences |
| Spare parts | an element is replaced by one held ready | which are kept, how many, where and under what conditions, how fast they are used up, how they are renewed, what is recorded of their storage, and how counterfeits are kept out |
| Special conditions | the work has to keep to something particular, such as a standard or a law the records name, safety, access rights, the control of documents or a warranty | what, and for which work |
| Knowledge | the product is maintained by others than those who made it, or by few | what they have to know, and how they come to know it |
| Risks | something can keep the maintenance from its goals, such as an event or a constraint | each, with what is done about it |
| Cost | someone decides on it | what the maintenance costs, and what drives it |
| Measures | the project wants to see whether the maintenance does its work | what is measured, and what it is compared with |
| End | the end of the product can be foreseen | when, or by what it is decided |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The strategy |
|---|---|
| Draft | is being formed, and promises nothing |
| In force | is what users are told and the project works by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer applies, and is kept as a record |

## Transitions

Move the strategy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a strategy is asked for, or the user agrees to form one where the product in use has none | a draft holding the elements known |
| Put in force | the party that answers for the product; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the preventive work scheduled, and those concerned informed |
| Revise | the party that answers for the product; the agent, who records the decision | a change of the strategy is asked for or needed, passes the checks below and is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable, and those concerned informed |
| Drop | the agent, on the decision that drops it | the strategy is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the product is retired, or another strategy takes the place of this one | the end recorded with its date, and what is still open passed on |

## Work

Do the work on the strategy by the tasks of `maintenance`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| What is in use | Establish first which versions are in use and by whom, or name to the user that it is not known |
| Promise what holds | Promise only what those who maintain the product have agreed to keep |
| Few versions | You should keep up as few versions as the users can live with |
| Dates, not wishes | Give the end of support as a date or as an event the users can see, or say that none is set |
| Watched by a machine | You should have a tool tell of dependencies that are outdated or vulnerable, and of what is about to expire |
| Small and often | You should update dependencies in small steps rather than once in years |
| By the causes of failure | You should consider reliability-centred maintenance: find the causes of failures, such as by an analysis of failure modes, their effects and their criticality or of fault trees, and plan cost-effective tasks that keep the important functions |
| By the condition | You should consider condition-based maintenance: service an element when its state calls for it |
| Extent | You should give the strategy the extent the product needs, such as a table of versions for a small one |

## Checks

Check the strategy by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the strategy, complete as Content states |
| Decides alike | Check that different people would treat the same need for a change alike by it |
| Someone does it | Check that each piece of work named has someone who does it |
| Agreement | Check the strategy against the agreements, the warranty and what the users were told before |
| Fits together | Check that it agrees with the release plan, the customer support procedure and the product release information |

## Relations

| Work product | Relation to the strategy |
|---|---|
| the release plan; the product release strategy | say when the corrections reach the users |
| the problem management plan | says how a problem is sorted and how fast it is taken up |
| the modification request; the problem report | bring the needs the strategy decides on |
| the product release information | tells the users which versions are supported |
| the installation plan | leaves servicing to be done, which the strategy schedules |
| the maintenance procedure | holds the steps of the work the strategy names |
| the customer support procedure | tells the users where to turn |
| the software retirement plan | takes over where the end takes steps, such as a shutdown or a move of the users |
| the user notification | tells the users of the changes and ends the strategy brings |

## Example

Where you form the strategy or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
