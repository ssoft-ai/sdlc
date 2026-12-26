---
name: problem-management-plan
description: Forms and keeps the problem management plan - how a project handles bugs, incidents and other problems from their report to their closure, with severities, priorities, times, duties and escalation -, such as a triage guide, a bug policy or an incident management procedure, what it holds, its states, how it is checked, and an example. Use when a project is to say how bugs are reported, sorted, assigned or closed, what counts as critical, how fast one reacts or who is called at night; when labels or workflow states of a tracker for problems are set or changed; when problems lie unanswered or are sorted differently by everyone. Not for reporting, sorting or resolving a particular problem, nor for the changes of features.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Problem management plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the problem management plan - "the plan" below: how a project handles its problems, incidents included, from their detection to their closure; also called a problem management procedure.
An incident management procedure is a form or a part of it, and so is a procedure for security incidents.
It takes the form the project keeps its rules in, such as a section of the rules for contributors or a page.
The labels, the states and the forms of a tracker carry the plan out.
The problem report, the quality plan, the recovery plan and the customer support procedure are other work products.
The terms and the tasks of `quality-assurance` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan has no problem lost, the worst handled first, and everyone who reported one know what became of it.
It serves the outcome procedures implemented.
It is read by those who report problems, by those who resolve them and by those who decide what is done first.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as the labels of a tracker, hold the elements that part needs.
An element recorded elsewhere, such as in the settings of the tracker, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the plan is for, its version or its date, its state, and who decides on it |
| Scope | always | what counts as a problem; where incidents or service requests arrive too, how they are told apart from a problem and which way each goes; and what goes another way, such as a wish for a feature |
| Reporting | always | where a problem is reported, by whom, and what a report has to hold |
| Confidential problems | a problem can do harm by being known, such as a vulnerability | where it is reported instead, and who sees it |
| Security incidents | the project holds information that has to be protected | who investigates each such incident, which part of the management the result goes to, and who decides on what follows, or the reference to the information security plan |
| Severity | always | each severity, with what tells it from the next, by the effect of the problem |
| Priority | the order of the work does not follow from the severity alone | how it is set, and by whom |
| Category | problems are grouped, such as for looking at their trends | each category, with what tells it from the others |
| Major problem | some problems need an answer that cannot wait for the usual way | what makes a problem one, who is called and how, or when it is taken up where no one is on call, who leads until it is over, and what may be done at once |
| Steps | always | the way of a problem from its report to its closure, with who does each step, and what happens where it is not done |
| Times | someone relies on an answer in time | for each severity, by when there is an answer and by when a remedy, and what happens where the time is exceeded |
| Containment | a problem does harm until its remedy | what is done meanwhile, such as a workaround or a warning, and who is told of it |
| Cause | always | how far the cause is sought, such as by the severity, and what is recorded of it |
| Closing | always | when a problem counts as resolved, who confirms it, and how it is closed without a remedy |
| Feedback | always | who is told what, and when, the state of a problem that is still open included |
| Trends | problems recur or are many | how often they are looked at together, by whom, and what follows |
| Records | always | where the reports are kept, and how the state of each is seen |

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
| In force | is what the project works by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where the project has none | a draft holding the elements known |
| Put in force | the party that sets the rules of the project; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that sets the rules of the project; the agent, who records the decision | a change of the plan passes the checks below and is presented for the decision, such as where a rule of the plan fails in practice | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the project ends, or another plan takes the place of this one | the end recorded with its date, and what is still open passed on |

## Work

Do the work on the plan by the tasks of `quality-assurance`; the steps below add what forming and keeping the plan need.

| Step | What the agent does |
|---|---|
| Way in use | Establish first how the problems reported lately were handled |
| Built on | You should keep of it what worked |
| Told apart by effect | Tell severities apart by what a user or the operation loses or can lose, not by how hard the remedy is |
| Few classes | You should keep only the classes that lead to different actions |
| Tried on real reports | You should sort some past reports by the plan and correct it where they fall between the classes |
| Times that hold | Take a time into the plan only where the people named can keep it |
| Times that do not | Name to the party that decides each time an agreement asks for and the people named cannot keep |
| Tools brought in line | Where the plan changes, bring the labels, the states and the forms of the tracker in line with it, or name to the user what has to be changed |
| Extent | You should give the plan the extent the project needs, such as a few lines for a small one |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| No dead end | Check that from each step a problem comes to a next one or to its closure, also where no one answers |
| Sorted alike | Check that different people would give the same severity to the same problem |
| Someone there | Check that each duty has someone who can perform it at the time the plan asks for |
| Agreement | Check the times against the agreements with those who rely on them |

## Relations

| Work product | Relation to the plan |
|---|---|
| the problem report | carries a problem through the steps of the plan |
| the quality plan | names the evaluations that find problems |
| the maintenance strategy | says in which versions a problem is corrected |
| the corrective action register; the problem status report | show the state of what the plan has set in motion |
| the recovery plan | says how the service is restored in a major problem |
| the information security plan | says how misuse is noticed and what is done first when information is at risk |
| the customer support procedure | receives the problems of the users and passes them on |
| the change request | asks for the change of an accepted output a remedy needs |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
