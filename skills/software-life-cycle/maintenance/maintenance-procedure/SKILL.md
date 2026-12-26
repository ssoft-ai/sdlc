---
name: maintenance-procedure
description: Forms and keeps the maintenance procedure - the approved steps of a recurring piece of work on a product in use, such as rotating a key, updating a database, replacing a disk or carrying a correction back to an older version -, what it holds, its states, how it is checked, and an example. Use when the steps of such work are written down, tried out, automated or changed; when the work was done differently by everyone, went wrong or depends on the one who knows how. Not for installing or upgrading the product, bringing a failed service back, deciding what is maintained and when, nor for the record of the work done.
metadata:
  sdlc-refines: maintenance
  sdlc-level: work-product
---

# Maintenance procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `maintenance` for its work product, the maintenance procedure - "the procedure" below: how a particular kind of maintenance work is done.
It takes the form those who do the work use, such as a page, a checklist or a script with the text that goes with it.
Where the product operation guide already holds the steps of the work, it is the procedure, and you form no other.
The maintenance strategy, the installation guide, the product operation guide and the implementation procedure are other work products.
The terms and the tasks of `maintenance` apply to it; the rules below add what concerns the procedure itself.

## Before the work

1. Where the rules of `maintenance` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The procedure lets someone who did not do the work before do it safely, and lets it be done alike each time.
It serves the outcomes enabling systems available and elements available.
It is read by those who maintain the product and by the tools that carry out its steps.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.
In the answer to a question, hold only what the question needs.
An element recorded elsewhere, such as a restore in the product operation guide, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the procedure is kept | its version, as the means the project keeps it in identifies it, such as a revision of its version control, and who approves it |
| Occasion | always | which work it is for, on which part of the product, when or at what event it is done, and the plan or the other procedure it belongs to where there is one |
| What may be changed | the work could reach further than it is meant to | which parts of the product may be changed by it, and which not |
| Performed by | always | who may do it, and what they have to know |
| Before | something has to be so before the first step | what, such as a backup, an access but never the secret itself, a time agreed or users told, and how one sees that it is so |
| Tools | a step needs a tool, a part or a file, or keeps to a standard | each, with its version where it matters |
| Finding the fault | the work starts from a fault whose cause is not plain | how the cause is found, such as by which signs, measurements and tests, and in which order |
| Steps | always | each step in its order, as a command that can be run or an action that can be done |
| Taking apart | something is taken apart | the order of taking it apart, of putting it together again and of the tests after that |
| Checks | always | how one tells that the work succeeded, with the result expected |
| Way back | a step can fail after it has changed something | how the state before is restored, and the step after which it cannot be |
| Dangers | a step can destroy data, interrupt the service or harm someone | at that step, what can happen, and what prevents it |
| When it does not work | always | what is done where a check fails, or who is called |
| Record | always | where it is written that the work was done, and what of it |
| Feedback | someone waits for the work or notices it | who is told what |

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
| Draft | is being formed or changed |
| In force | is what the work is done by |
| Dropped | was given up before it came into force |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, and is kept as a record |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or the user agrees to form one for work that recurs and has none | a draft holding the elements known |
| Revise | the agent | a change is asked for, a change of the product alters a step, or the work by the procedure went wrong | a new version in Draft; the version in force stays so until the new one takes its place, unless it does harm |
| Put in force | the party that answers for the maintenance; the agent, who records the decision | the draft passes the checks below and is presented for the decision | the decision recorded, and the version where those who do the work find it |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is put in force | the version retrievable as a record |
| End | the agent, on the decision that ends it | the work is no longer done, or the version does harm and no other takes its place yet | the version marked as no longer applying |

## Work

Do the work on the procedure by the tasks of `maintenance`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From work done | Where the work was done before, write the procedure from how it went |
| Tried | You should try the steps where they do no harm, such as on staging, by someone who did not write them |
| Not tried | Name to the user each step that was not tried |
| Stop before harm | Put the check that prevents a harm before the step that can do it |
| One go or several | You should say after which steps the work can be paused |
| By a machine | You should propose to automate work that is done often or that errors slip into easily |
| Harmful version | Where the version in force does harm, mark it so at once |
| Harm told | Tell those who use a harmful version that it does harm |

## Checks

Check the procedure by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the procedure, complete as Content states |
| Followed as written | Check that the steps, followed as written, lead to the result under Checks, or that each step not tried is named |
| Nothing unsaid | Check that no step rests on something the procedure does not name |
| Agrees with the product | Check that the names, the commands and the versions are those in use |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the maintenance strategy | says which work is done and when |
| the product operation guide | holds the steps of running the product and of bringing it back; the procedure refers to it for them |
| the installation guide | holds the steps of an upgrade the users make |
| the infrastructure servicing record | shows when such work was done on what the project works with, and when it is due |
| the configuration record | records the change the work made |
| the problem report | records a failure of the work |
| the user notification | tells the users of work that disturbs them |

## Example

Where you form the procedure or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
