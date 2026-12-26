---
name: product-configuration
description: Forms and keeps the product configuration - how a product is put together and set, with its elements and their place in it, their connections, its hardware, its network and the values of its settings -, such as the reference configuration of a system, the parts and settings a product goes to its users with, a table of parameters with their values or the description a device is assembled and set up by, what it holds, its states, how it is checked, and an example. Use when it is to be written down or asked what a product has to be assembled from, how its parts are connected or what a parameter has to be set to; when an element, a setting or a connection changes; when an installation is set up, compared with what it should be, or found to differ; when variants of a product are told apart. Not for why a product is divided as it is, for which version is running where or how far the changes are, for the history of a single item, for what a build was made from, nor for the steps of installing.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Product configuration

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the product configuration - "the configuration" below: the product as it is meant to be put together and set, in a version or a variant.
It takes the form the project defines, such as a page, a table, a model or the files that describe an environment in the repository.
Where such files hold an element, they are the configuration, and the page refers to them.
The architecture description, which says how the product is divided and why, the configuration status report, which tells what is there at a given time, and the configuration record of an item are other work products.
The terms and the tasks of `configuration-management` apply to it; the rules below add what concerns the configuration itself.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The configuration lets someone assemble, set up or check the product and end with the same product as everyone else.
It serves the outcomes items managed and baselines established.
It is read by those who install, operate or test the product, by those who change it, and by whoever looks for the cause when an installation behaves differently.

## Content

Hold in the configuration each element below whose condition holds, complete as its last column states.
In the answer to a question about a part or a setting, give its value with the version of the product it holds for, and say where the installation at hand was seen to differ.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product, the version or the variant the configuration holds for, its own version or date with its state, and who decides on it |
| Overview | always | what the product consists of at a glance, such as a picture or some lines, and where it ends |
| Elements | always | each element with its kind, its version or model, its maker where it is bought, and its place in the product: the part or the level it belongs to, in agreement with the architecture |
| Number | an element is there more than once, or can be left out | how many, or when it is left out |
| Interfaces | always | each connection the product depends on, between its elements and to the outside, with its kind, its version and what it carries, or where it is described |
| Network | the product uses a network | what goes on in it as far as someone who sets it up has to know it, such as addresses, names, ports, directions, encryption and what must not be reachable |
| Hardware | hardware belongs to the product or is asked for by it | each device with its model, its equipment and how it is connected, or the least it has to offer |
| Settings | always | each parameter whose value matters to how the product works, with its value, its meaning where the name does not tell it, and which values are allowed or that it is not to be changed |
| Values of the place | a value differs from installation to installation | which, who sets it and by what, and where the values of each installation stand |
| Secrets | a setting is secret | where its value is kept, and never the value |
| Outside the product | the product rests on something it does not bring | what, in which version, and who provides it |
| Variants | the product exists in more than one form | what each has that others do not, and for whom |
| Compatible | elements work together only in certain versions | which go together, and which are known not to |
| Reading back | always | how one sees on an installation which elements and values it has |
| Changes | an earlier version went out | what changed in elements, connections and values since then, and why |

## States

The states below belong to a version of the configuration.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Baselined: Baseline
    Baselined --> Baselined: Correct
    Baselined --> Replaced: Replace
    Baselined --> Retired: Retire
    Draft --> Dropped: Drop
    Replaced --> [*]
    Retired --> [*]
    Dropped --> [*]
```

| State | The version of the configuration |
|---|---|
| Draft | is being worked out; an installation made by it is a trial |
| Baselined | is what installations of this version of the product are made and compared by |
| Replaced | gave way to a later one, and is kept as long as an installation runs by it |
| Retired | belongs to a product that is no longer used, with nothing in its place |
| Dropped | was given up before anything was installed by it, with the reason |

## Transitions

Move a version of the configuration between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the elements of a product are settled, or somebody has to assemble or set it up and nothing says how | a draft holding the elements known, with what is not settled marked as such |
| Baseline | the party that decides on the product, through the change control of the project; the agent, who records it | the draft passes the checks below, and an installation made by it works | the decision with its date, and the version with those who install, operate and test the product |
| Revise | the agent, on a change decided through the change control of the project | an element, a connection or a value is to change | a new draft from the baselined version, with the change named |
| Replace | the agent | a later version is baselined | the earlier version marked, and for each installation settled whether and when it follows |
| Correct | the agent | a baselined version says something else than was decided, such as a mistyped value | the correction visible as one, and those told who may have installed by it |
| Retire | the party that decides on the product; the agent, who records it | the product is no longer installed or operated | the version marked and kept as long as the records of the product |
| Drop | the party that decides on the product; the agent, who records it | the product or the variant is not made | the reason recorded |

## Work

Do the work on the configuration by the tasks of `configuration-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| In one place | Keep each value in one place, and have the page refer to the file that sets it, where a file does |
| Seen, not remembered | Take versions and values from the product as it was assembled and tried, not from the order or the plan |
| Why this value | Say with a value somebody could want to change what it rests on, such as a measurement |
| Default values | Name a default the product depends on as you name a value that was set, since a new version may bring another |
| Found otherwise | Where an installation differs from the configuration, find out which of them is meant, and have that one changed on a decision; change neither without telling |
| For one place only | Record a value agreed for a single installation with that installation, and leave the configuration of the product as it is |
| Made from the source | You should produce the configuration from the files the product is built and set up by, where they hold it |
| Extent | You should leave out what every reader takes from the element itself, such as the inner parts of a bought device |

## Checks

Check the configuration by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the configuration, complete as Content states |
| Like the product | Compare it with an installation made by it, by the means Reading back names, and account for each difference |
| Like the architecture | Check that each element has its place in the architecture, and that no part of the architecture is missing |
| Can be made | Check that someone who has the elements could assemble and set the product by it, together with the installation guide |
| Nothing secret | Check that no password and no key stands in it |
| Fits together | Check that the versions named are those that were tested together |

## Relations

| Work product | Relation to the configuration |
|---|---|
| the architecture description | says how the product is divided, and why; the configuration says with which parts and values it is made |
| the system element description | describes a single element; the configuration names it with its version |
| the interface description | holds what a connection carries |
| the configuration status report | tells which versions are there and how far the changes are, at a given time |
| the configuration record | holds the history of an item and where it is in use |
| the build list | lists what a build was made from, and in which order |
| the installation guide | says how a product is brought into this configuration |
| the installation record | records the values set at one installation, and how it differs |
| the change request | carries the decision to change an element or a value |

## Example

Where you form the configuration and the project sets no form of its own, read `references/example.md` and follow its form.
