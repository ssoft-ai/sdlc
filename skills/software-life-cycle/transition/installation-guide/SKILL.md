---
name: installation-guide
description: Forms and keeps the installation guide - the instructions by which a product is installed, configured, upgraded, checked and removed in its environment, such as an install section of a readme, a deployment guide or an installation script -, what it holds, its states, how it is checked, and an example. Use when someone asks how to install, set up, configure, deploy or upgrade a product, or to describe it; when a change of the product alters its requirements, its settings or its upgrade; when an installation fails at a step the instructions leave out; when such instructions are reviewed or retired. Not for building the product from its sources, planning a particular installation, nor for using the installed product.
metadata:
  sdlc-refines: transition
  sdlc-level: work-product
---

# Installation guide

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `transition` for its work product, the installation guide - "the guide" below: the instructions by which anyone entitled to do so installs the product in its environment, again and without its authors.
It takes the form the product is installed by, such as a section of the readme, a document, or a script with the text that goes with it.
A script or a definition a tool runs is a part of the guide, and its text, names and settings hold the elements below or refer to them.
The source code, the implementation procedure, the installation plan, the installation record, the product operation guide and the user documentation are other work products.
The terms and the tasks of `transition` apply to it; the rules below add what concerns the guide itself.

## Before the work

1. Where the rules of `transition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The guide lets a person or a tool that did not make the product bring it into working order, know that it works, and return to the state before where it does not.
It serves the outcome installed and capable.
It is read by those who install and upgrade the product, by those who operate and maintain it, and by the tools that install it.

## Content

Hold in the guide each element below whose condition holds, complete as its last column states.
In the answer to a question, hold only what the question needs.
An element recorded elsewhere, such as in the reference of the settings, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the guide is kept | its version, as the means the project keeps it in identifies it, such as a revision of its version control, and who approves it where an approval is required |
| Scope | always | the product and its versions the guide is for, the environments it covers, and the kinds of installation, such as a new one or an upgrade |
| Requirements | always | what has to be there before the first step, such as hardware, an operating system, other software with its versions, and the rights of the person who installs |
| Components | the product is delivered in several components, programs or documents | each, with what it is for, such as a program that initializes, generates, converts or checks the system, or a document for its users |
| Obtaining | always | where the product is obtained, and, where the means of installing does not check it, how one tells that it is the genuine one, such as by a checksum |
| Steps | always | each step in its order, as a command that can be run or an action that can be done |
| Parts | the product can be installed in part | which parts there are, and the steps each takes |
| Settings | the product has to be configured to work | each setting needed, with its meaning, its default and an example of a value |
| Secrets | a step takes a secret, such as a password or a key | how the secret is made or obtained and where the product reads it, never a value to be used as it stands |
| Start and stop | the product keeps running after its installation | how it and its database are started and stopped, and whether it starts again by itself |
| Check | always | how one tells that the product works, with the result expected |
| Upgrade | a version can be installed over an earlier one | from which versions, the steps that differ, and what happens to the data |
| Conversion | data or settings of another system are taken over | what is taken over, how, and how one checks that it is complete |
| Way back | an installation or an upgrade can fail after it has changed something | what is saved before the first change, how the state before is restored, and the step after which it cannot be |
| Removal | the installation leaves something after it is removed, such as data | how the product is removed, and what stays |
| Known problems | a step is known to fail, or the product has a limit that shows itself at the installation | how it shows itself, and what to do |
| Protection | the installed product can be reached or misused by others until something is done | what to do before it is opened to them |
| Help | the reader may need someone beyond the guide | where to ask, and what to send |

## States

The states below belong to a version of the guide, as its versions coexist, such as for the releases supported.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Draft: Rework
    Checked --> InForce: Put in force
    InForce --> Superseded: Supersede
    Draft --> Retired: Retire
    Checked --> Retired: Retire
    InForce --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
    InForce: In force
```

| State | The version of the guide |
|---|---|
| Draft | is being formed or changed |
| Checked | has passed the checks below and each review required of it |
| In force | is provided with the release it is for |
| Superseded | is replaced by a later version for the same releases, and is kept as a record |
| Retired | no longer applies, and is kept as a record |

## Transitions

Move a version of the guide between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a guide is asked for, or a product is to be installed by others and has none | a draft holding the elements known |
| Check | the agent; those conducting a review, where a rule of the project requires one | each element whose condition holds stands in the version | the checks below passed, and each review required passed |
| Rework | the agent | a change of a version not yet in force is needed | the parts it concerns open to change |
| Put in force | the agent, through the configuration management process | the version is checked and the release it is for is approved | the version provided with the release |
| Revise | the agent | a change of the product alters what the guide says, or the guide is found wrong | a new version in Draft; the version in force stays so until the new one takes its place |
| Supersede | the agent, through the configuration management process | a later version for the same releases is put in force | the version retrievable as a record |
| Retire | the agent, on the decision that retires it | the releases it is for are no longer provided or supported, or the work on the version is stopped | the version no longer offered, and kept as a record |

## Work

Do the work on the guide by the tasks of `transition`; the steps below add what forming and keeping the guide need.

| Step | What the agent does |
|---|---|
| Reader first | Establish who installs the product and what they can be taken to know |
| Shortest way | You should give the shortest way to a working product first, and what few readers need after it |
| Tried | Where you can try a step, write it as it worked when you tried it |
| Not tried | Where you could not try a step, name it to the user |
| Clean environment | You should try the guide in an environment where the product was never installed |
| Destructive step | Before a step that deletes or overwrites something, say in the guide what it destroys |
| Safe defaults | Have the steps leave the product protected as far as it can be before it is opened to others |
| Values to replace | Mark each value the reader has to replace, and say with what |
| Changed with the product | Change the guide in the same change as the requirement, the setting or the step it describes |

## Checks

Check a version of the guide by the criteria below, a changed one in the parts the change affects.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the version, complete as Content states |
| Followed as written | Check that the steps, followed as written, end with the result the guide names under Check, or that each step not tried is named |
| Nothing unsaid | Check that no step rests on something the guide does not name |
| Agrees with the product | Check that the requirements, the settings and their defaults are those of the version the guide is for |
| Way back tried | Check that the way back was tried where the guide holds one, or is named as not tried |

## Relations

| Work product | Relation to the guide |
|---|---|
| the implementation procedure | makes the package the guide installs |
| the delivery instructions | bring the package and the guide to those who install |
| the product release information | tells what a release changes; an upgrade that needs an action refers to the guide |
| the installation plan | plans a particular installation, its go or no-go and its acceptance included, and refers to the guide for its steps |
| the installation record | records an installation carried out by the guide |
| the product operation guide | begins where the product works |
| the user documentation | tells how the product is used |
| the test procedure of the installation | shows that an installation is good, where Check is not enough |
| the problem report | records an installation that fails for a reason not known |

## Example

Where you form the guide or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
