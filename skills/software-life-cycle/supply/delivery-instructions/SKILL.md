---
name: delivery-instructions
description: Forms and keeps the delivery instructions - what a delivery consists of, for which releases and environments it fits, and the steps by which it is packed, sent, checked on arrival and, if need be, taken back -, such as the shipping or publishing steps of a release, the contents list of a release package or the page that goes along with a delivery to a customer, what it holds, its states, how it is checked, and an example. Use when it is written down how a release or a product reaches those who receive it; when a release package is put together and its parts, versions and documents are named; when a customer has to know what they get, how to check it and what to back up first. Not for the plan and the date of a release, for its rollout to an environment the project runs, for how the product is installed and set up, for what a release changes, nor for the evidence that something was delivered.
metadata:
  sdlc-refines: supply
  sdlc-level: work-product
---

# Delivery instructions

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `supply` for its work product, the delivery instructions - "the instructions" below: how a product gets from the project to those who receive it, and what belongs to the delivery.
They take the form those who follow them use, such as a page of the repository, with a part for the receiver that goes along with the delivery.
The list of what a release package contains is a part of them.
The release plan, the installation guide, the product release information, the implementation procedure and the delivery record are other work products.
The terms and the tasks of `supply` apply to it; the rules below add what concerns the instructions itself.

## Before the work

1. Where the rules of `supply` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The instructions let someone who did not make the product deliver it whole, and let the receiver see that it arrived whole and as it left.
They serve the outcome product provided.
They are read by those who deliver, and by those who receive and take the delivery into use.

## Content

Hold in the instructions each element below whose condition holds, complete as its last column states.
For a library published by a pipeline, a few lines beside the job are enough.
An element recorded elsewhere, such as the steps of an installation in its guide, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product and the release they hold for, their version or date, their state, and who approved them |
| Readers | always | who delivers and who receives, and which part is for whom |
| Requirements for the delivery | always | what the agreement or the project asks of it, such as the day, the way, the packaging, the protection on the way, and who may get it |
| Fits | always | for which releases already in use and for which environments the delivery is meant, and what those for whom it does not fit do |
| Contents | always | each part delivered with its version and where it stands, such as the software, devices, scripts, the settings and the commands with their meaning, the documents, the installation guide and the letter that goes along |
| Left out | a receiver could expect something that is not in it | what, and where to get it |
| Before | always | what has to be so before the first step, such as an approval, an access or a tool |
| Steps | always | each step in its order, with who takes it, how, and by what one sees that it worked |
| Check on arrival | always | how the receiver tells that it is complete, unchanged and from the project, and what to do where it is not |
| Backup and restoring | taking the delivery into use can change or lose something the receiver has | what to back up, how, how one sees that the backup can be used, how it is restored, and what is lost then |
| Trouble | a step can fail | what is done then, and up to when the delivery can be taken back |
| Notice | always | who is told that it comes and that it is there, and whose confirmation is awaited |
| Contacts | always | whom those who deliver and those who receive ask, and when they are there |

## States

The states below belong to a version of the instructions.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Approve
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The version of the instructions |
|---|---|
| Draft | is being formed or changed, and nothing is delivered by it |
| In force | is what deliveries are made and received by |
| Dropped | was given up before anything was delivered by it |
| Superseded | was replaced by a later version, and is kept for those who received a delivery by it |
| Ended | no longer holds, as the release is no longer delivered, and is kept as a record |

## Transitions

Move a version of the instructions between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a release or a product is to be delivered and no instructions hold for it | a draft with the contents and the steps, taken from the release and its plan |
| Revise | the agent | the contents, the way or the environment changes, or a step proves wrong | a new version in Draft; the version in force holds until the new one takes its place, except for the step that is wrong, which is stopped at once |
| Approve | whoever answers for the release; the agent, who records the decision | the draft passes the checks below, and its steps were tried | the decision recorded, and those who deliver told |
| Drop | the agent, on the decision that drops it | the release is not delivered | the reason recorded |
| Supersede | the agent | a later version is approved | the version marked, and those told who still have a delivery under way by it |
| End | the agent | the release is no longer delivered | the instructions marked, and the places that point to them changed |

## Work

Do the work on the instructions by the tasks of `supply`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the package | Take the list of the contents from the package as it was built, not from what was planned |
| Tried by another | Have someone who did not write the instructions follow them once, on a machine that has nothing of the project, before they are approved |
| Backup first | Set the backup, and the look whether it can be used, before the first step that changes something |
| Cannot be undone | Mark the step after which there is no way back, before the reader comes to it |
| Secrets apart | Send keys and passwords by another way than the delivery, and say by which |
| Origin | Give the receiver a means to check the origin that does not come along with the delivery itself |
| Each step seen | Say with each step by what one sees that it worked |
| By machine | You should have a step that a pipeline can take taken by it, and let the instructions name the job |

## Checks

Check the instructions by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the instructions, complete as Content states |
| Package alike | Check each part, version and place against the package |
| Agreement met | Check the contents and the way against what the agreement or the published terms promise |
| Followed | Check that a trial by the instructions alone ended with a working product |
| Way back tried | Check that the restoring was tried with a backup made by the instructions |
| Nothing assumed | Check that the receiver needs nothing the instructions do not name |
| No secrets | Check that neither the instructions nor the package holds a key, a password or data of others |

## Relations

| Work product | Relation to the instructions |
|---|---|
| the release plan | says what is released, when and by whose decision |
| the product release approval record | lets the first step begin |
| the product release information | tells what the release changes, and is a part of the delivery |
| the installation guide | says how the product is installed, and is a part of the delivery |
| the implementation procedure | builds the package |
| the delivery record | is the evidence of a delivery made by the instructions |
| the contract | says what is owed to the receiver |
| the user documentation | goes along with the delivery |
| the handling and storage guide | says how the parts are kept until and after they are delivered |

## Example

Where you form the instructions or change their structure and the project sets no form of its own, read `references/example.md` and follow its form.
