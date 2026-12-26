---
name: supplier-management-procedure
description: Forms and keeps the supplier management procedure - how a project or a company chooses those it buys from, works with them, watches what they deliver, settles disputes and parts from them -, such as a vendor management policy, rules for choosing suppliers or a page on what is done when a hosting provider fails, what it holds, its states, how it is checked, and an example. Use when it is laid down in general how suppliers are chosen, rated, contacted or replaced; when a dependence on a provider is to be kept in hand. Not for a single purchase, for entering, approving or looking up a certain supplier, for the contract with a supplier, or for the choice of a library.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Supplier management procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the supplier management procedure - "the procedure" below: how suppliers are dealt with in general, beyond the single order.
It takes the form the organization keeps its rules in, such as a page of a handbook.
The supplier selection policy and the supplier selection procedure, which say how suppliers are chosen, may be a part of it or stand apart.
The acquisition plan, the contract, the service level agreement and the problem management plan are other work products.
The terms and the tasks of `acquisition` apply to it; the rules below add what concerns the procedure itself.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The procedure lets everyone who works with a supplier do it in the same way, and lets the organization go on when a supplier fails or leaves.
It serves the outcomes request prepared, supplier selected and obligations satisfied.
It is read by those who order, by those who work with a supplier, by the infrastructure management process, and by those who run a service that rests on a supplier.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.
For a small company, a page is enough.
Where only a part is asked for, such as how suppliers are chosen, hold the elements that part needs.
An element recorded elsewhere, such as in a contract, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | its title, its version or date, its state, and who has decided on it |
| Scope | always | which suppliers and purchases it holds for, and which it leaves out |
| Other rules | a plan or another procedure touches the same work | which, and which of them comes first where they meet |
| Suppliers at hand | always | where the list of them is, how a supplier gets on it and off it, what each provides, who speaks for the organization with each, and how much depends on it |
| Choice | no other document says how suppliers are chosen | the steps of the choice in their order, who decides from which amount, what a supplier has to show, by which criteria offers are compared and with which weight, and what is recorded |
| Degree of control | always | how closely a supplier is watched, by what depends on it |
| Agreement | always | what has to be agreed with every supplier, and in which form |
| Contact | always | who speaks with the supplier on what, how often and by which way, on both sides |
| What is watched | always | which data on what a supplier delivers are collected, by whom, how often, and against what they are held |
| Reports | someone other than those who watch has to know | who tells whom what, and when |
| Leading and further suppliers | a supplier works with others | who answers for whom, and what the organization has to know of them |
| Failure | always | what is done when a supplier misses what was agreed, and from when on who is called in |
| Disputes | always | the steps by which a disagreement is settled, and who takes part in each |
| Changes | always | how a change at the supplier or of the agreement is received and judged |
| Parting | always | how an agreement is ended, what has to come back or be deleted, and how the work passes to another supplier |
| Records | always | what is kept, where and for how long |

## States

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

| State | The procedure |
|---|---|
| Draft | is being formed, and is not followed yet |
| In force | is followed |
| Dropped | was given up before it came into force |
| Superseded | is replaced by a later version |
| Ended | is no longer followed, and nothing replaces it |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the organization depends on suppliers and nothing says how they are dealt with | a draft holding the elements known |
| Revise | the agent | a supplier has failed in a way the procedure had no answer to, or the way of working has changed | a new version in Draft; the version in force stays so until then |
| Put in force | whoever answers for the purchases; the agent, who records the decision | the draft passes the checks below | the decision recorded, those who work with suppliers told, and the earlier version superseded |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | whoever answers for the purchases; the agent, who records the decision | the organization has no supplier it holds for, or a wider rule replaces it | the reason recorded, and those concerned told |

## Work

Do the work on the procedure by the tasks of `acquisition`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the dependence | Begin with what stops when a supplier fails, and set the effort for each by it |
| From what is done | You should write down how the organization deals with its suppliers now, and change only what has failed |
| What the agreement gives | Set nothing a supplier would have to do that its agreement does not ask of it; name what the next agreement has to add |
| Two people | You should name for each supplier much depends on a second person who knows how to reach it |

## Checks

Check the procedure by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the procedure, complete as Content states |
| Every supplier | Check that each supplier at hand falls under a degree of control |
| Parting | Check for a supplier much depends on that the steps for parting could be carried out today |
| Persons | Check that each person or role named exists and knows of it |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the contract; the service level agreement | hold what a supplier has promised |
| the acquisition plan | applies the procedure to a purchase |
| the preferred suppliers register | holds the suppliers known, where each stands and what is known of it |
| the supplier evaluation report | tells how a supplier did |
| the recovery plan | says how the service goes on when a supplier fails |
| the risk record | holds the risk a supplier brings |
| the information security plan | says what a supplier may see of the information |

## Example

Where you form the procedure and the project sets no form of its own, read `references/example.md` and follow its form.
