---
name: life-cycle-policy-and-procedure
description: Forms and keeps the life cycle policy and procedure - how a project or an organization develops, releases and maintains its software, as the rules all its work follows -, such as a page "How we work", a contributor guide, a development methodology, a life cycle model, a tailoring guide or the working rules in the instructions to an agent, what it holds, its states, how it is checked, and an example. Use when it is written down, changed or tidied up which stages a piece of work passes, what has to hold before the next and who says so, or how the rules are adapted to a project. Not for the schedule and tasks of a project, for a detailed description of a process, or for the rules on branches, on quality checks or on the style of code.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Life cycle policy and procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the life cycle policy and procedure - "the policy" below: what the organization wants its way of working to reach, and the steps by which work goes from a wish to its end.
It takes the form the project keeps its rules in, such as a page, a guide for contributors or a set of documents.
The life cycle model, the tailoring guideline, the process strategy and the software development method are parts of it, and may stand apart.
Kept apart, each is this work product for its scope.
The process description, the coding standard, the project plan, the configuration management plan and the quality plan are other work products.
The terms and the tasks of `life-cycle-model-management` apply to it; the rules below add what concerns the policy itself.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The policy lets everyone who does the work, a newcomer and an agent included, know how it goes and who decides, without asking each time.
It serves the outcomes rules established, authority defined and processes maintained.
It is read by those who do the work, by those who plan a project by it, and by those who decide at the gates.

## Content

Hold in the policy each element below whose condition holds, complete as its last column states.
Where only a part is asked for, such as a rule in the instructions to an agent, hold the elements that part needs.
For the instructions to an agent or a short guide, hold the rules the reader needs for the work, and leave out what the work never meets.
An element recorded elsewhere, such as in the quality plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the policy is for, its version or date, from when it holds, its state, and who approved it |
| Aims | always | what the way of working is to reach, and for whom |
| Reach | always | which work the policy binds, and which it leaves out |
| Kinds of work | the work goes different ways, such as a correction and a new version | each kind, by what it is told apart, and the way it goes |
| Stages | always | for each way of work, its stages in order, each with its purpose, what is done in it, what it needs and what it gives, and where they overlap, repeat or wait for each other |
| Gates | always | for each stage, what has to hold before it begins and before it ends, and who decides |
| Quality checks | always | at which points the quality of the results is checked |
| Processes | the work is divided into processes that are described | each process that applies, with the reference to its description, and what it waits for from another |
| Roles | always | who performs, who checks, who decides and who sees that the policy is followed, with what each answers for, and who stands in for them |
| Choice and adaptation | more than one project or kind of work follows the policy | by what a life cycle model is chosen, how a project takes it into use, what may be adapted, by whom, and what may not be left out |
| Introduction of the processes | a process is to be taken into use where it is not followed yet | which process, in which part of the organization and when, the goals of defining, performing and improving it, and the support this needs |
| Steps | a part of the work has to go the same way each time | its steps in order, with who takes each, what it needs and what it gives |
| Method and tools | the project has settled on some | each, with what it is used for |
| When it does not work | always | what to do where a step fails or the policy does not fit the case, and who may permit a departure |
| Changing the rules | always | who may propose a change, who decides, and where the change is made known |
| Outside rules | something from outside binds the way of working, such as an agreement or a standard | each, with what it asks for |
| Support | the policy asks for something its readers do not have at hand, such as a template or training | where they get it |
| Terms | a term can be misunderstood | its meaning |
| Changes | the policy has an earlier version | what changed from it, and why |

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

| State | The policy |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the work follows |
| Dropped | was given up before it came into force, and is kept with the reason |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, with no policy in its place, and is kept as a record |

## Transitions

Move a version of the policy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a policy is asked for, or the user agrees to form one where the project has none | a draft holding the elements known |
| Revise | the agent | a rule fails in practice, or the way of working is to change | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | the party that sets the project rules; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and those who work by the policy told what is different and from when |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | the agent, on the decision that ends it | the work it was for has ended | the end recorded with its date |

## Work

Do the work on the policy by the tasks of `life-cycle-model-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| How it goes now | Establish first how the work is done today, from the records of recent work and from those who do it |
| Kept in practice | Write what the project does or is about to do, not what would be good to do |
| Written elsewhere | Refer to a rule that stands in another document rather than repeat it |
| Told by a case | You should show the way of a usual piece of work from its beginning to its end |
| Reader's order | You should put what everyone needs each day first, and what is needed seldom last |
| What is not settled | Name to the party that decides what the work needs a rule for and has none |

## Checks

Check the policy by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the policy, complete as Content states |
| A case followed | Check with a recent piece of work of each kind that the policy tells at every point what comes next and who decides |
| Every gate | Check that no stage begins or ends without a criterion that can be told as met or not |
| Every role | Check that each role named is held by someone, and that nobody checks or approves their own work where the policy asks for another |
| No contradiction | Check the policy against the other project rules, the plans and the settings of the tools that enforce it |
| Reach of the reader | Check that those it binds can find it, and that the instructions to an agent lead to it |

## Relations

| Work product | Relation to the policy |
|---|---|
| the process description | tells a process in detail; the policy says when it applies |
| the coding standard; the configuration management plan; the quality plan | hold the rules for their subjects; the policy refers to them |
| the decision making strategy | says who takes which kind of decision between the gates, and how |
| the project plan | chooses from the policy the way a project goes, and adapts it |
| the improvement plan; the process improvement report | tell how the policy is made better, and what came of it |
| the decision record | holds the reasons for a rule that was weighed against others |

## Example

Where you form the policy and the project sets no form of its own, read `references/example.md` and follow its form.
