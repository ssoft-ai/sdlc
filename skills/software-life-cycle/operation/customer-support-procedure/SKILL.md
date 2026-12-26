---
name: customer-support-procedure
description: Forms and keeps the customer support procedure - how the users of a product get help, from whom, by which channel and how fast, and how their questions, requests and complaints are answered -, such as a support page, a help section of a readme or the handbook of a support team, what it holds, its states, how it is checked, and an example. Use when it is to be said where users ask for help and what they get help with; when a support channel, its hours or its answers are set up or changed; when requests go unanswered or it is unclear who answers; when complaints need a way of their own. Not for answering a particular request, the way of a bug inside the project, nor for how the product is used.
metadata:
  sdlc-refines: operation
  sdlc-level: work-product
---

# Customer support procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `operation` for its work product, the customer support procedure - "the procedure" below: how those who use the product get help and are answered.
It takes the form its readers use, such as a page for the users, with the part for those who answer kept apart where it is not for the users.
A complaint procedure is a part of it.
The problem management plan, the user documentation, the contract, the product operation guide and the customer satisfaction survey are other work products.
The terms and the tasks of `operation` apply to it; the rules below add what concerns the procedure itself.

## Before the work

1. Where the rules of `operation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The procedure lets a user or an operator know where to turn and what to expect, and lets each request end in an answer.
It serves the outcomes services delivered and customer supported.
It is read by the users and the operators, by those who answer them, and by the transition and the supply processes, which pass it on with the product.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as a line on support in a readme, hold the elements that part needs.
An element recorded elsewhere, such as in the contract, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the procedure is kept | its version, as the means the project keeps it in identifies it, such as a revision of its version control, and who decides on it |
| Scope | always | for whom the support is, and for which products and versions, with what is not supported |
| Channels | always | where one turns, for each kind of matter where they differ, and when the channel is attended |
| What to send | an answer depends on facts the user has | which facts, and how the user finds them |
| Answer | always | when an answer can be expected, by the kind or the urgency of the matter where it differs, or that no time is promised |
| Cost | the support or a part of it is paid for | what it costs, and what is free |
| Urgent matters | a matter cannot wait for the usual answer | what counts as urgent, and where one turns then |
| Security | users can meet a vulnerability | where it is reported in confidence |
| Way of a request | someone else than the reader of the channel may have to act | how a request is recorded, how it is sorted and what goes first, who answers it and what they can help with, to whom it is passed, what becomes of it where the one who should answer does not, and when it counts as closed |
| Record of a request | a request is recorded | what is kept of it, such as the customer and how to reach them, what is asked, the product with its version and configuration, the systems affected, the effect, the urgency, the answer expected and the material sent |
| Means | those who answer need a tool or an environment | each, with how it is used, such as for recording requests, reporting their state, reproducing the environment or the problem of a customer, or analysing what was sent |
| Complaints | someone other than the one who answered can look into a complaint | what counts as a complaint, who receives, records and looks into it, which goes first, who decides and by when, what the customer is told, when it is closed, and to whom the customer can turn next |
| Answers often needed | the same questions come again | where their answers are found |
| Languages | users write in different languages | in which they are answered |
| Personal data | a request can carry data of persons or secrets | what is not to be sent, and who sees what is sent |
| End of support | the support of a version or a product ends | when, as the maintenance strategy sets where there is one, and what the user can do then |
| Looking back | the requests show what the product lacks | how often they are looked at together, by whom, and where the result goes |

## States

The states below belong to a version of the procedure.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The version of the procedure |
|---|---|
| Draft | is being formed or changed, and promises nothing |
| In force | is what users are told and those who answer work by |
| Dropped | was given up before it came into force |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, as the support has ended, and is kept as a record |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or the user agrees to form one where the product has none | a draft holding the elements known |
| Revise | the agent | a change is asked for, or what the procedure says no longer holds or does not work | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | the party that answers for the support; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, the channels working, and the users and those who answer informed |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is put in force | the version retrievable as a record |
| End | the agent, on the decision that ends the support | the support ends | the users told, and the open requests answered or passed on |

## Work

Do the work on the procedure by the tasks of `operation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Promise what holds | Promise the users only what those who answer have agreed to keep |
| Few channels | You should offer only the channels someone attends |
| Words of the user | Write the part for the users without the names of internal teams, tools and states |
| Easy to find | You should have the product itself point to the channel, such as in its messages |
| Link to the problems | Where the project has a problem management plan, say how a request that shows a problem enters its steps |
| Tried | You should try each channel as a user would |
| Extent | You should give the procedure the extent the support needs, such as a few lines for a small product |

## Checks

Check the procedure by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the procedure, complete as Content states |
| Channels attended | Check that each channel exists and has someone who attends it at the times stated |
| No dead end | Where someone else can take a request up, check that the procedure says when and by whom that is done |
| Agreement | Check the times and the scope against the agreements with the customers |
| Public part | Check that the part for the users holds nothing meant for those who answer only |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the problem management plan | takes over a request that shows a problem |
| the customer request | is received and answered by the procedure |
| the modification request | carries a request that needs a change of the product |
| the contract | sets the level of support owed, where there is one |
| the maintenance strategy | says which versions are supported and until when |
| the user documentation | answers how the product is used |
| the product release information | names the versions supported |
| the customer satisfaction survey | asks how well the support served |

## Example

Where you form the procedure or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
