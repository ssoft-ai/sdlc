---
name: quality-plan
description: Forms and keeps the quality plan, or quality assurance plan - which quality a project aims at, by which checks, reviews and audits it is assured, by whom, at which points and with what record -, such as a section on quality in the rules for contributors or a document for a customer, what it holds, its states, how it is checked, and an example. Use when a project is to say how it assures its quality, what has to pass before a merge or a release, or who may let something through; when a definition of done, quality criteria or quality gates are set or changed; when a customer asks for a quality plan. Not for planning the tests of a release or the single reviews on the way to it, the quality policy of an organization, nor for the result of a check.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Quality plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the quality plan - "the plan" below: how a project assures that its products and its work meet their requirements; also called a quality assurance plan or a quality management plan.
It takes the form the project keeps its rules in, such as a section of the rules for contributors, a page or a document for the acquirer.
The quality assurance strategy and the quality criteria may stand in the plan or apart from it.
The verification plan, the coding standard, the problem management plan and the quality management policy and procedure are other work products.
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

The plan has the project agree before the work what is good enough, who checks it and what happens where it is not.
It serves the outcome procedures implemented.
It is read by those who make the products, by those who evaluate them, by the quality management process and by the acquirer.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as a definition of done, hold the elements that part needs.
An element recorded elsewhere, such as in the quality assurance strategy or the configuration of the pipeline, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the plan is for, its version or its date, its state, and who decides on it |
| Goals | always | each quality the project aims at, in a form by which one can tell whether it is reached |
| Quality criteria | they do not stand apart | what makes a work product good enough, such as its required parts, its completeness and its accuracy; when a task counts as done; what has to hold for a stage or an activity to begin and to end; and the performance and the reliability expected in use |
| Limits | a goal or a criterion is measured | how far a value may fall short before a corrective action is due, what is done then and by whom, and what the values are compared with, such as earlier ones or published ones of others |
| Duties | always | who answers for the quality assurance, and what those who evaluate may do, such as hold back a release or ask for a correction |
| Sources | a requirement on quality comes from outside the project, such as from an agreement, a standard or the organization's policy | each source, with what it asks for, and how and when it is reviewed where it can change |
| Evaluations | always | each check, review or audit, with what it is applied to, its criteria, how it is performed, when, by whom, and the record it leaves |
| Points | something may go on only after an evaluation, such as a merge or a release | each point, with what has to have passed and who lets it through, or where another plan sets this, such as the configuration management plan |
| Exceptions | a point can be passed without what it asks for | who decides, on what ground, and where this is recorded |
| Independence | an evaluation needs someone who did not make the product | which, and how far they are independent |
| Processes | the way of working is evaluated too | which processes or tools, such as configuration management, against what and how often |
| Suppliers | a supplier makes a part of the product | what they assure themselves, and what the project checks of it |
| Means | an evaluation needs something the project does not hold ready, such as money, a tool, a time or a skill | each, with what it costs and who provides it |
| Records | always | how and when the results are gathered, where they are kept, how their changes are controlled, how long they are kept, and who receives them |
| Problems | always | where a problem found goes, such as to the problem management plan, and how the results get back to the work they concern, so that the way of working is corrected too |
| Improvement | the project improves its quality step by step | what is to become better, by when, and how it is measured |
| Coordination | other projects or teams share the evaluations or their results | with whom, and in what |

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
| What is done now | Establish first what the project already checks |
| Taken in | Take into the plan by reference what is already checked |
| Where it hurts | You should take the goals from the problems the project has had and from what its users rely on |
| Each check earns its place | You should name for each evaluation the kind of problem it is to find |
| Machine before person | You should have a tool check what a tool can check |
| Kept in practice | Write only what the project is going to do |
| Left out | Name to the party that decides what the plan leaves out |
| Goal without a measure | Where a goal cannot be measured, say by whose judgement it is reached |
| Extent | You should give the plan the extent the project needs, such as a short list for a small one |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Goals covered | Check that each goal has an evaluation that can show whether it is reached |
| True | Check that what the plan says is done now is what the project does, such as by the settings of the pipeline |
| No way past | Check that each point says whether it can be passed without what it asks for, and by whose decision |
| Agreement | Check the plan against the sources it names |

## Relations

| Work product | Relation to the plan |
|---|---|
| the quality assurance strategy | sets the approach of the plan, where it stands apart |
| the quality management policy and procedure; the quality goals | hold what the plan carries into the project |
| the audit plan | says how the audits are held, with their questions, their auditors and their days |
| the review plan | sets the days, the people and the course of the reviews |
| the verification plan; the validation plan | plan the evaluations of a particular scope |
| the coding standard | holds the rules a review of code is made by |
| the quality criteria; the product release criteria | hold what a product has to meet, where they stand apart |
| the configuration management plan; the release plan | can set what has to have passed before a merge or a release, to which the plan then refers |
| the problem management plan | says what happens to a problem an evaluation finds |
| the quality record | is the evidence left by each evaluation the plan sets |
| the evaluation report | tells the result of an evaluation, an audit included |

## Example

Where you form the plan or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
