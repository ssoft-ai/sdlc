---
name: asset-management-plan
description: Forms and keeps the asset management plan, or asset management strategy - how an organization takes in, sorts, certifies, stores, supports and retires what others reuse, such as shared libraries, components, templates, patterns or agent skills -, such as the rules of a component catalog or an internal package registry, or a knowledge management strategy, what it holds, its states, how it is checked, and an example. Use when it is set or asked what a shared part has to meet to be let in, who maintains it, how its users hear of a new version, or when and how it is dropped; when a catalog of shared parts is set up or cleaned up, or holds parts nobody looks after; when an organization settles how it gains, keeps and passes on what its people know. Not for which documents, pages and records a project keeps and who approves them, for what is to be reused in which product, for the description of a single shared part, nor for the list of devices and licences an organization owns.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Asset management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the asset management plan - "the plan" below: how the organization keeps what is made to be used again, from the offer to the retirement.
It takes the form the organization keeps its rules in, such as a page beside the list of the shared parts or a chapter of a handbook.
The asset management strategy, the knowledge management strategy and a procedure for reusable assets, such as for retiring one, are parts of it, and may stand apart from it.
The knowledge management plan of a project, which says which knowledge its documents and records hold and how these are kept, is a form of the information management plan and another work product.
The reuse plan, the asset specification, the configuration management plan and the asset register are other work products too.
The terms and the tasks of `knowledge-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets a team take a part made by others without asking whether it is good, who looks after it or how long it stays.
It serves the outcomes strategy defined and taxonomy defined.
It is read by those who offer an asset, those who maintain one, those who use one, and those who run the store.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as how a shared library is retired, hold the elements that part needs.
An element recorded elsewhere, such as in the configuration management plan, needs only a reference.
Where the plan holds the knowledge management strategy, read "asset" also as the knowledge and the skills it covers.
For a small organization, a page is enough.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | whose assets the plan covers, its version or its date, its state, who decides on it, and what changed since the version before |
| Goals | always | which needs of the organization, its people, its fields and its projects the keeping of knowledge and assets serves, and by what one tells whether it does |
| Approach | another way of keeping them was open | the ways considered, what they were judged by, the way taken with the reason, and what limits it |
| Assets | always | what counts as an asset; each asset or kind of asset covered, by its name and a short description, or the reference to the list that holds them; and what is left out |
| Origin | always | how new knowledge and assets come about and come in, such as out of a project, from people who know something, made for the purpose or obtained from outside, and who may offer one |
| Duties | always | who manages the assets, who maintains each, who decides that one is taken in, certified or retired, and what happens where a maintainer leaves |
| Classification | always | the classes or tags by which the assets are sorted and found, with what each means, and who changes them |
| Acceptance | always | the criteria an asset has to meet to be taken in, the steps from the offer to the decision, and what becomes of an asset that does not meet them |
| Certification | always | by which criteria an asset is certified, for which use and which versions this holds, who grants and withdraws it, and where a user sees it; or that acceptance is the certification |
| Store | always | where the assets are kept, how one is put in, found and taken out, what stands beside it so that others can use it, and how one sees that this works |
| Access | always | who may read, take, add and change the assets, restricted ones included, and what guards them against loss and against a change nobody decided on |
| Versions | always | how an asset is placed under configuration management, how its versions are told apart, who decides on a change, and what a user can tell from a new version, such as whether it fits in place of the former |
| Support | always | where a user turns with a question, a problem or a wish, when they get an answer, and which versions are corrected for how long |
| Communication | always | how the users of an asset are known, how they hear of a new version, a problem or a retirement, and how their experience comes back |
| Experts | the plan covers what people know and have not written down | who knows what, or where this is listed, and how people get in touch with them |
| Training | those who contribute assets or use them have to learn something for it | what, who learns it, and how |
| Outside | assets are shared with parties outside or obtained from them | which, with whom, and on which terms |
| Use and worth | always | how the use of the assets is recorded, and when and by whom it is judged whether each still meets the criteria and is worth its upkeep |
| Retirement | always | by which criteria an asset is retired, the steps to it, how long its users have, what they can take instead, and what becomes of the versions in the store |
| Means | the plan needs a tool, a person or money that is not at hand | each, with who provides it |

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

| State | The plan |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the assets are kept by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record, since assets taken in under it can still be in use |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where assets are shared without one | a draft holding the elements known, and the assets already shared, each with its maintainer or with the word that it has none |
| Put in force | the party that decides for the teams it binds; the agent, who records the decision | the draft passes the checks below, was reviewed with those who engineer the domains and those who run the reuse program where there are such, and is presented for the decision | the decision recorded, and those who maintain or use an asset told where the plan stands |
| Revise | the party that decides for the teams it binds; the agent, who records the decision | a change of the plan passes the checks below and is presented for the decision, such as where a criterion lets in what fails in use | the change recorded with its reason and the decision, the earlier text retrievable, it being settled whether the assets already taken in have to meet a new criterion and by when, and those it concerns told |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | assets are no longer shared, or another plan takes the place of this one | the end recorded with its date, and each asset still in use passed to the other plan, given to someone who maintains it, or retired with its users told |

## Work

Do the work on the plan by the tasks of `knowledge-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| What is shared already | Start from what the teams already take from each other, code copied from product to product included |
| Someone keeps it | Let the plan take in no asset without a maintainer who has the time for it |
| Criteria that are checked | Set only criteria that a user needs and that someone is going to check |
| Way out | Settle how an asset is retired before the first is taken in |
| Where people look | You should keep the assets where people already look for such things, such as the registry their build takes its packages from |
| Known by machine | You should have the users of an asset found from what their products name, such as their lists of dependencies, rather than have them report it |
| By the harm | You may set lighter rules for a kind of asset that does little harm where it is wrong, such as a template |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| A life walked through | Follow an asset from the offer to its retirement, and check that at each step the plan says who acts, by what criterion and where it is seen |
| Yes or no | Check that someone who did not make an asset can tell of each criterion whether it is met |
| Found | Check with the words of someone who needs a part that the classification leads to it |
| Everyone reached | Check that for each asset in use its users can be named and told |
| True | Check the assets already shared against the plan, and name those that do not meet it |
| Agrees with the others | Check the plan against the configuration management plan, the reuse plan and the information security plan where there are such |

## Relations

| Work product | Relation to the plan |
|---|---|
| the reuse plan | says what is reused, in which products and by whose effort; the plan says how the assets themselves are kept |
| the information management plan | says which documents and records are kept and how, the knowledge management plan of a project included |
| the asset specification | describes a single asset taken in |
| the reuse proposal | offers an element to the store, or asks to use an asset in a product |
| the reuse evaluation report | tells how the assets are used and what they are worth |
| the domain model | gives the terms and the parts of a field, by which its assets can be sorted |
| the configuration management plan | says how versions, changes and baselines are handled in general |
| the asset register | lists the devices and the software the organization owns, with their place and their licences |
| the knowledge management record | holds a piece of experience, which is kept by the plan |
| the training plan | takes from the plan what those who contribute and use assets have to learn |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
