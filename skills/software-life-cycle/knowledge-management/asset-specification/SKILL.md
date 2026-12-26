---
name: asset-specification
description: Forms and keeps the asset specification - the description of a part made to be reused, such as a shared library, a component, a design, a template, a data set offered to other teams or an agent skill, by which others decide whether it suits them and use it right -, such as the README of a shared package, a component page or a catalog entry, what it holds, its states, how it is checked, and an example. Use when an in-house part is prepared for other projects or teams; when its users keep asking what it does, what it needs, what they may change or where it does not fit; when a shared part gets a new version, a grade, a known fault or an end. Not for the design of a part inside a single product, for the full description of an API, for the rules by which shared parts are let in and dropped, nor for the request to use one.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Asset specification

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the asset specification - "the specification" below: what a reusable asset is, for whom, and how it is used.
It takes the form in which users find assets, such as a page beside the package, the first lines of a template or an entry of a catalog.
The record of a reusable object in the store is a form of it.
The interface description, the design description, the asset management plan and the reuse proposal are other work products.
The terms and the tasks of `knowledge-management` apply to it; the rules below add what concerns the specification itself.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The specification lets someone who has never met the makers decide in minutes whether the asset suits them, and use it without asking.
It serves the outcomes strategy defined, taxonomy defined, knowledge developed and knowledge available.
It is read by those who look for something to reuse, by those who use the asset, and by those who judge and maintain it.

## Content

Hold in the specification each element below whose condition holds, complete as its last column states.
For a small asset, a page or the first lines of a file are enough.
What stands elsewhere, such as in the documentation of the interface or in the changelog, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the name of the asset, an identifier where the name alone could mean another, the version described, its date and its state |
| Solution | always | the task that comes up again and again and that the asset solves, what it does for it, and what sets it apart from other assets for the like |
| Context | always | where it is used, such as in the design, in the build, in tests or in a running system, and in which kinds of products |
| Parts | always | the work products that make up the asset, such as requirements, a design, code, tests, models or documents, and where each is |
| Limits | always | where the asset does not fit, what it takes for granted, and its known faults, or that none is known |
| Use | always | how it is obtained, put in place and used, with the rules to keep and an example that can be followed |
| Interfaces | it is joined to other elements | what it offers and what it expects, and what it does when something fails, or the reference to the description of the interface |
| Adapting | a product can adapt it | what may be set, extended or changed and how, and what has to stay as it is |
| Needs | always | the hardware, the software, the settings and the other assets it needs, with the versions it was tried with; or that it needs none |
| Characteristics | its users rely on a property, such as its speed, its reliability or its protection | each property with its value, and how this was shown |
| Evidence | always | by which criteria it was accepted and certified, by whom, when and for which use, and the reviews and the tests that show it |
| Classification | always | the classes or the tags it is sorted by, its domain included where it has one |
| Domain | it serves a domain with a model | which part of the model or the architecture it fills, and which of the variations it covers |
| Origin | always | who made it and for what, and which ties to its first product are left |
| Terms of use | its use is not free to everyone who can find it, or it comes from outside | who may use it for what, and under which licence or agreement |
| Compatibility | an earlier version is in use | whether it can take the place of the earlier version as it is, and what a user has to do where it cannot |
| Upkeep | always | who maintains it, where users turn, which versions are supported and until when |
| Users | always | which products use which version, or the reference to the asset use data |
| End | it is to be retired | since when, why, until when it is supported and what to take instead |

## States

The states below belong to the specification of a version of the asset.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Offered: Accept
    Draft --> Rejected: Reject
    Offered --> Offered: Correct
    Offered --> Offered: Judge anew
    Offered --> Ending: Announce the end
    Ending --> Ending: Correct
    Ending --> Retired: Retire
    Offered --> Retired: Withdraw
    Ending --> Retired: Withdraw
    Rejected --> [*]
    Retired --> [*]
```

| State | The version of the asset |
|---|---|
| Draft | is being described and judged, and is used by others at their own risk |
| Offered | is accepted, and can be taken into a product within the limits stated |
| Ending | is still supported, but is taken into no further product |
| Rejected | was not accepted, and stays with the project it comes from |
| Retired | is no longer supported; its specification is kept as long as a product contains it |

## Transitions

Move the specification of a version between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, or whoever makes the asset | an element is to be offered for reuse, or an asset in use has no specification | a draft holding the elements known, and what still ties the element to its product named |
| Revise | the agent, or whoever maintains the asset | a new version of the asset is made | a draft for the new version that tells it from the former one; the former stays as it is until its own end |
| Accept | the asset manager, or who else the asset management plan names | the draft passes the checks below, and the asset meets the criteria for assets | the version baselined with its specification, its grade entered, and the version found in the store |
| Reject | the one who decides on the acceptance; the agent, who records the reason | the asset does not meet the criteria, and is not going to be changed to meet them | the reason recorded, and whoever offered or awaits it told |
| Correct | whoever maintains the asset | the specification is wrong or lacks something, such as a fault found in use, while the asset stays the same | the specification corrected, and the users told where they may have relied on what was wrong |
| Judge anew | the asset manager | a set time has come, or a fault or a change around the asset puts its grade in doubt | the grade confirmed or changed in the specification, and the users told of a change; or the end announced |
| Announce the end | the asset manager, after asking the users | the asset meets a criterion for retirement, or a later version takes its place | End filled in, and the users and those who engineer the domain told |
| Retire | the asset manager | the time given to the users is over | the version out of what is offered, and its specification marked |
| Withdraw | the asset manager, or the maintainer where it cannot wait | the version must not be used any longer, such as for a fault that does harm | the version marked in the store with the reason, and each user told at once what to do instead |

## Work

Do the work on the specification by the tasks of `knowledge-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the asset | Take what the specification says from the asset itself, such as its code and its tests, and not from what it was meant to do |
| The question of a stranger | You should begin with what someone asks who does not know the asset: does it do what I need |
| Say where not | Name the uses it was not made for, above all those that seem to work |
| Ties cut | Look in the asset for names, addresses and settings of its first product, and have them removed or name them under Origin |
| Example tried | Run or follow the example of the use in a place where the asset has not been before |
| Shown, not claimed | State a property only as far as it has been shown |
| With the change | Change the specification in the same change as the asset |

## Checks

Check the specification by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the specification, complete as Content states |
| Used without help | Have someone who did not make the asset, or an agent with the specification alone, put it to use |
| Agrees with the asset | Check the interfaces, the settings and the needs against the asset in the version named |
| Parts there | Check that each part named is found where the specification says |
| Limits real | Try a case just outside the limits, and check that the specification has told what happens |
| Found | Check that a search by the task the asset solves leads to it |
| Users warned | Check that a fault known to the maintainer stands under Limits |

## Relations

| Work product | Relation to the specification |
|---|---|
| the asset management plan | sets the criteria, the classes and the grades the specification uses |
| the reuse proposal | asks to use the asset in a product, and rests on the specification |
| the domain model | says which place the asset has in its domain |
| the interface description; the software design description | describe the interface and the inside of the asset, to which the specification refers |
| the user documentation | tells how a product is used; for an asset, the specification says it or refers to it |
| the configuration record | holds the versions of the asset and their baselines |
| the asset use data | hold who uses which version |
| the problem report; the change request | ask for a correction or a change of the asset |
| the product release information | tells what a new version changes |
| the data set description | tells where the data of a reusable data set come from and what was done with them, to which the specification refers |
| the AI model description | tells how a reusable model was built and what it can do, to which the specification refers |
| the asset register | holds what the organization owns and where it is, not how it is reused |

## Example

Where you form the specification and the project sets no form of its own, read `references/example.md` and follow its form.
