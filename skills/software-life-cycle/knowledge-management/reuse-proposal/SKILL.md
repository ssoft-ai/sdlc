---
name: reuse-proposal
description: Forms and keeps the reuse proposal - the request to take a shared library, component, design, template or other reusable part into a product, or to offer a part of a product to other teams, with what it is for, how far it fits, what it needs, what it costs and who decides -, what it holds, its states, how it is checked, and an example. Use when someone proposes to build on an existing in-house part instead of writing a new one; when it is judged or decided whether a shared part suits a product; when a module, a script or a template is offered to become shared; when such a request is answered, changed or withdrawn. Not for how the organization reuses in general, for the description of the part itself, for an offer to a customer, nor for buying something from a supplier.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Reuse proposal

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the reuse proposal - "the proposal" below: it asks to reuse an asset in a product, or offers an element of a product to be reused by others.
It takes the form the project keeps its requests in, such as an issue, a page or a section of a design under review.
The reuse plan, the asset specification, the decision record and the proposal of a supplier are other work products.
The terms and the tasks of `knowledge-management` apply to it; the rules below add what concerns the proposal itself.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The proposal lets someone who knows the asset and someone who answers for the product judge a reuse before work rests on it.
It serves the outcomes strategy defined and knowledge available.
It is read by those who judge the asset, by the one who decides, and later by those who ask why the product uses it.

## Content

Hold in the proposal each element below whose condition holds, complete as its last column states.
For a small asset, a few lines in an issue hold all of it.
What the asset specification says needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a title that names what is to be reused and by whom, its date, its state, and an identifier where the project gives one |
| Request | always | whether an asset is to be taken into a product or an element is offered to others, and by when an answer is needed |
| Project | always | the project and the product it is for or comes from, and who answers questions |
| Goals | always | what the reuse is to bring, such as time saved, a mistake not made again or the same behaviour in several products |
| Assets | always | each asset proposed, with its version and where it is found; for an element offered, where it stands now and who made it |
| Use | always | what the asset is to do in the product; for an element offered, who is going to use it and for what |
| Fit | always | what of the need is met as the asset is, what is not and how that is met then, and how this was found out, such as by a trial |
| Changes | the asset or the product has to be changed for it | what is changed, by whom, and whether the change goes back into the asset |
| Needs | always | the hardware, the software, the resources and the other reusable elements the asset asks for, and whether the product has them; or that it asks for none |
| Issues and risks | always | each open question and each risk, such as a maintainer nobody can stand in for or a tie to the product it comes from, with what is done about it; or that none is known |
| Alternatives | another way to meet the need is open | each, such as writing it or buying it, with why it was not taken |
| Cost | always | what taking the asset in and following it costs, beside what it saves, and what the estimate rests on |
| Upkeep | always | who maintains the asset, and who follows its versions in the product |
| Conditions | the proposal holds only for a time or under a condition | the time or the condition |
| Approval | always | who approves the proposal, and once it is decided, the decision with its date and its reason |
| Evaluation | the asset has been evaluated for the use | whether it suits the use, within which limits, who judged it and when |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Submitted: Submit
    Submitted --> Draft: Rework
    Submitted --> Evaluated: Evaluate
    Evaluated --> Draft: Rework
    Evaluated --> Approved: Approve
    Evaluated --> Declined: Decline
    Approved --> Draft: Rework
    Approved --> Completed: Complete
    Draft --> Withdrawn: Withdraw
    Submitted --> Withdrawn: Withdraw
    Evaluated --> Withdrawn: Withdraw
    Approved --> Withdrawn: Withdraw
    Declined --> [*]
    Withdrawn --> [*]
    Completed --> [*]
```

| State | The proposal |
|---|---|
| Draft | is being formed or reworked |
| Submitted | waits for the judgement of those who know the asset |
| Evaluated | holds whether the asset suits the use, and waits for the decision |
| Approved | may be carried out, and work can rest on it |
| Declined | was not taken, and is kept with the reason |
| Withdrawn | was taken back, and is kept with the reason |
| Completed | has been carried out, and is kept as the ground of the reuse |

## Transitions

Move a proposal between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an asset could meet a need of the project, or the project has made an element others can use | a draft holding the elements known |
| Submit | the agent | the draft passes the checks below | the proposal with those who judge the asset, and the one who decides told of the date |
| Rework | the agent | the judgement or the decision asks for more, or something the proposal rests on has changed, such as the version of the asset or the requirement | what is asked for or has changed noted in the proposal, and those who already rely on it told |
| Evaluate | the asset manager, or the maintainer of the asset where there is none | the proposal is submitted | the evaluation recorded in the proposal and returned to the one who proposed: for an asset, whether it suits the use; for an element offered, whether it meets the criteria for assets |
| Approve | the one named under Approval; the agent, who records the decision | the evaluation leaves nothing open that could turn the decision | the decision recorded, and the work it calls for given to someone |
| Decline | the one named under Approval; the agent, who records the decision | the asset does not suit the use, or another way is better | the reason and the way taken instead recorded, and the one who proposed told |
| Withdraw | the agent, on the word of the one who proposed | the reuse is no longer wanted, or what was approved turns out not to work | the reason recorded, and those who judge it, decide on it or rely on it told |
| Complete | the agent | the asset works in the product, or the element stands in the store with its specification | the use entered in the asset use data, and what came out otherwise than proposed noted, such as the cost |

## Work

Do the work on the proposal by the tasks of `knowledge-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Tried in its place | Judge the fit from the specification of the asset and from a trial where it is to be used, not from its name |
| What comes along | Follow what the asset itself needs, down to what the product does not have yet |
| As it is | You should propose to take the asset unchanged, and ask its maintainer for a change rather than change a copy |
| What speaks against it | Name what speaks against the reuse as plainly as what speaks for it |
| Named user | Offer an element only where you can name someone else who is going to use it |
| Maintainer agreed | Name a maintainer only after they have agreed |
| Same person | You may have the evaluation and the decision given together where the same person gives both |

## Checks

Check the proposal by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the proposal, complete as Content states |
| Fit shown | Check that for each part of the need the proposal says whether it is met and how this is known |
| Needs met | Check each need of the asset against the place it is to be used in |
| True | Check the version, the state, the limits and the terms of use of the asset against its specification |
| Can be decided | Check that the one who decides can do so without asking back |
| Cost whole | Check that the cost holds the upkeep, and not only the first use |

## Relations

| Work product | Relation to the proposal |
|---|---|
| the reuse plan | says when a project has to propose a reuse and what the organization wants of it |
| the asset management plan | holds the criteria an element offered has to meet |
| the asset specification | describes the asset proposed; for an element offered, it is formed once the offer is approved, or goes along with it |
| the requirements; the architecture description; the design description | hold the need, and name the asset once the proposal is approved |
| the decision record | holds the choice where it was made among several ways and binds the product for long; the proposal then refers to it |
| the analysis report | holds a trial or a comparison the proposal rests on |
| the asset use data | take up the use once the proposal is completed |
| the acquisition plan | is formed in its place where the element has to be bought or ordered |

## Example

Where you form the proposal and the project sets no form of its own, read `references/example.md` and follow its form.
