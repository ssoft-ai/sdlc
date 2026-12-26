---
name: integration-plan
description: Forms and keeps the integration plan - in which order the parts of a system are put together, what is checked at each step and what stands in for a part that is not ready, such as a stub or a mock -, what it holds, its states, how it is checked, and an example. Use when several parts have to work together, such as services, modules, a client and a server, or a third-party system, and someone asks in which order to combine them or how to connect them step by step; when parts made by different people or at different times come together; when such a plan is reviewed, approved, revised or dropped. Not for planning the tests of a part alone, merging branches, nor for installing the finished system.
metadata:
  sdlc-refines: integration
  sdlc-level: work-product
---

# Integration plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `integration` for its work product, the integration plan - "the plan" below: how the elements are combined into a software item or a system, step by step, with what is checked at each step.
An element combined by the plan is "a part" below.
It takes the form the project keeps its plans in, such as a section of an issue or a document.
The integration strategy may stand in the plan or apart from it.
The verification plan, a test plan of the integration included, the release plan and the project plan are other work products.
The terms and the tasks of `integration` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `integration` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets a fault show itself at the step that brings it in, while few parts are new, and lets the work go on where a part is late.
It serves the outcome approach defined.
It is read by those who make the parts, those who combine and test them, and by the project planning and the verification processes.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
An element recorded elsewhere, such as in the verification plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the plan is kept | what is integrated, the version or the date of the plan, its state, and who decides on it |
| Parts | always | each part combined, and whether it is made, bought or reused; for a part not at hand, who supplies it and when it is expected |
| Making of the parts | a part is still to be made, bought or reused for the integration | the tasks for it, its design included, with their dates and their means; and the process, the technology, the tools and the equipment it is made by, with what limits them |
| Interfaces | always | which parts meet at which interface, and where the interface is described |
| Steps | always | each step in its order: the parts it adds, and what has to be ready before it |
| Ground of the order | the order could reasonably be another | why this order, such as the riskiest interface first |
| Checks | always | what is checked at each step before the next begins, with the result expected and, where there is one, the requirement it shows met |
| Stand-ins | a step needs a part that is not ready or cannot be used | what stands in for the part, how far it behaves like it, and at which step the part itself takes its place, or what stays unchecked |
| Finding a fault | it would not be plain which part is at fault | how the fault is narrowed down, such as by the record of the calls at each interface |
| Repeated checks | a later step can break what worked | which checks are repeated, and when |
| Means | a step needs something that is not at hand, such as an environment, data, a tool, an access, a skill or money | what is needed, how much where it is money, who provides it and by when |
| Way back | a step replaces a part that works, or changes what is in use | how it is undone |
| Schedule | a date depends on the integration, or the integration on a date | the dates of the steps |
| Duties | more than one person or team takes part | who performs each step, who corrects a fault of each part, and who is told of the results, when and by what way |
| Assumptions and risks | the plan rests on something not certain | each such thing, with what is done if it proves wrong |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Approved: Approve
    Approved --> Approved: Revise
    Approved --> Completed: Complete
    Draft --> Dropped: Drop
    Approved --> Dropped: Drop
    Completed --> [*]
    Dropped --> [*]
```

| State | The plan |
|---|---|
| Draft | is being formed, and no part is combined by it |
| Approved | is in force, and the parts are combined by it |
| Completed | is finished, and is kept with its results |
| Dropped | is no longer carried out, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or parts are to be combined in more than a step whose order nothing in force sets, such as a plan, the project's rules or the request | a draft holding the elements known |
| Approve | the party that decides on the integration; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the integration; the agent, who records the decision | a change of the approved plan passes the checks below and is presented for the decision, such as where a part comes late | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the last step has passed its checks | the plan referring to the record of the results |
| Drop | the agent, on the decision that drops it | the integration is no longer to be done by the plan | the reason recorded |

A plan carried out whole within the work that forms it needs no transition: present it with the output of that work.

## Work

Do the work on the plan by the tasks of `integration`; the steps below add what forming and keeping the plan need.

| Step | What the agent does |
|---|---|
| Interfaces first | Before you set the order, read each interface as each side has it, in its description or its code |
| Disagreement | Where the sides describe an interface differently, name the difference to the user before a step rests on it |
| Working after each step | You should have each step leave something that works and can be shown |
| Few new parts | You should add as few parts in a step as let a fault be traced to its part |
| Risk early | You should combine early the parts whose working together is least certain |
| Late part | Where a part can come late, you should order the steps so that the others go on without it |
| Stand-in no proof | Do not count the check of a stand-in as a check of the part |
| Others' part | Before the plan counts on a part made by others, establish what is delivered, in which form and when, from the agreement with the supplier or from what the supplier publishes |
| Size | You should keep the plan as short as the parts allow, such as a list of the steps with a check for each |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Every part | Check that each part enters at a step, and each stand-in leaves at a step or is named as staying |
| Every interface | Check that each interface named is checked at a step with the parts themselves on both sides, or is named as not checked |
| Order | Check that no step needs what a later step brings |
| Requirements | Check that each requirement that only the combined parts can meet is checked at a step or in the verification plan |

## Relations

| Work product | Relation to the plan |
|---|---|
| the architecture description; the interface description; the interface requirements | give the parts and the interfaces the plan combines |
| the integration strategy; the regression strategy | set the order and its ground, and what Repeated checks holds, where they stand apart |
| the project plan | holds the dates the plan has to fit |
| the verification plan, an integration test plan included | gives the test requirements and the software integration schedule the plan builds on, and holds how the checks are performed |
| the implementation procedure | builds a part, or combines parts by a build |
| the build list | names the versions of the parts each step combined |
| the verification report; the test log | hold the results of the checks |
| the problem report | records a fault found at a step |
| the release plan | plans the release of what the plan has combined |

## Example

Where you form a plan that is kept or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
