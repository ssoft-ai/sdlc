---
name: information-security-plan
description: Forms and keeps the information security plan - what a project protects and from what, who may reach which data and systems, how access, secrets, personal data and suppliers are handled, how misuse is noticed and what is done then -, also called a security policy, a security concept or a data protection concept, what it holds, its states, how it is checked, and an example. Use when a project or a service is to say how it keeps its data and systems secure; when the rules on access, secrets or personal data are set or changed; when a customer asks how their data is protected. Not for finding a vulnerability in code, nor for the report of an incident.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Information security plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the information security plan - "the plan" below: how a project or a service keeps its information and the systems that hold it from loss, misuse and unauthorized eyes.
It holds the policy and the procedures of information security where the project keeps them in it.
The risk record, the security requirements of a specification, the problem management plan, the recovery plan and the incident report are other work products.
The terms and the tasks of `information-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan lets everyone who handles the information know what they may do with it, and lets those whose information it is judge how it is protected.
It serves the outcome information available, to those authorized and to them only.
It is read by those who work on the project, by those who operate the system, by the acquirer and those whose data is held, and by an auditor.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
In the answer to a question, such as how a customer's data are protected, hold only what the question needs.
Answer from what is in effect, and name to the user what is asked for and not done.
Where only a part is asked for, such as the handling of secrets, hold the elements that part needs.
An element recorded elsewhere, such as in a rule of the organization or the design, needs only a reference.
What would help an attacker stands in a place with narrower access, and the plan refers to it.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the version of the plan or its date, its state, who decides on it, and what changed since the version before |
| Scope | always | the information, the systems and the places the plan covers, and those another party protects |
| Aims | always | what is to stay confidential, unchanged and available, and why, with the obligations the records name, such as an agreement or a law |
| Commitment | the plan serves as the policy of the organization | what the organization undertakes for the security of its information and of the systems that hold it |
| Information | always | the kinds of information held, where each is, whose it is, and how closely it is guarded |
| Threats | always | what could happen to it, by whom or by what, and which measure answers it, or the reference to the risk records |
| Weighing | always | how threats are found and weighed, how the protection is set against its cost, and who decides that a threat is accepted |
| State of the measures | always | whether each measure is in effect, or from when it will be, and who runs it and keeps it up |
| Means | a measure needs money, people, a tool or a skill not at hand | each, with who provides it and by when |
| Access | always | who may reach what, who grants it, how a person or a program proves who it is, and when an access is reviewed and withdrawn |
| Secrets | the project uses passwords, keys or tokens | where they are kept, who can read them, how they are changed, and what is done when one gets out |
| Transfer and storage | always | how information is protected on its way, where it lies, in copies and backups, and when it is deleted |
| Personal data | information about persons is held | which data, for what purpose, for how long, who receives it, and how a person's request about their data is answered |
| Development | the project makes software | what a change goes through so that it opens no hole, such as a review or a check of the dependencies |
| Places and devices | information is held on devices or in rooms the project answers for | how they are protected, a lost device included |
| Suppliers | another party holds or reaches the information | what it may do, what it has agreed to, and how that is looked at |
| Noticing | always | what is recorded and watched, who looks at it, by what misuse is noticed, and how one sees a trend |
| When it happens | always | whom one tells, how and how fast, what is done first, and who informs those affected, or the reference to the problem management plan |
| Procedures | protecting takes the same steps again and again, such as for granting an access or changing a key | what starts them, each step in its order with who takes it, and what they leave |
| Reporting a weakness | someone outside may find a weakness | where they report it, and what they can expect |
| People | always | what each person who gets an access has to know, a customer included, and how they are told and reminded |
| Keeping to it | always | who answers for the plan being kept to, who may allow a departure from it, and where that is recorded |
| Looking again | always | when the measures and the plan are checked, by whom, and what came of it the last time |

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
| In force | is what those who handle the information keep to |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where the project has none | a draft holding the elements known, with what is so and what is only intended told apart |
| Put in force | the party that answers for the information; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those who keep to the plan informed |
| Revise | the party that answers for the information; the agent, who records the decision | a change of the plan passes the checks below and is presented for the decision, such as after an incident, a new kind of information or a new supplier | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns informed |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the information is no longer held, or another plan takes the place of this one | the end recorded with its date |

## Work

Do the work on the plan by the tasks of `information-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the information | Begin with what is held and what its loss or disclosure would do, not with the measures |
| As it is | Take what the plan states of the present from the system and its settings, not from what was intended |
| Gap | Name to the user each place where the system does not do what the plan says |
| Least | Propose for each person and program the smallest access their work needs |
| Not collected | You should propose not to hold information nobody needs |
| No secret in it | Write into the plan where a secret is kept, never the secret |
| What the law requires | Take a duty under a law from the request, the requirements or the records, and name to the user a question they leave open |
| Can be kept to | Write a rule so that the people it binds can keep to it in their daily work |
| Extent | You should give the plan the extent the information calls for, such as a page for a small service |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Nothing left out | Check that each place where the system holds or passes on information stands in the plan, logs, copies, backups and test data included |
| Measure for each threat | Check that each threat named has a measure, or a decision to accept it |
| In effect | Check in the settings, as far as you can reach them, that each measure the plan states as present is there |
| Someone does it | Check that each measure carried out by people names who and when |
| Agreement | Check the plan against the agreements, the rules of the organization and the requirements it answers |

## Relations

| Work product | Relation to the plan |
|---|---|
| the risk record | holds a threat that needs a decision |
| the software requirements specification | states what the product has to do for security |
| the software design description; the architecture description | show how the product does it |
| the problem management plan | says how an incident is handled |
| the incident report | tells what happened, and what the plan lacked |
| the recovery plan | brings back what was lost |
| the information management plan | says which information is kept, where and for how long |
| the contract; the service level agreement | hold what is promised to those whose information it is |
| the evaluation report | holds the result of a check of the measures |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
