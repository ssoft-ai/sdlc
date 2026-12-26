---
name: installation-record
description: Forms and keeps the installation record - which version of what was installed where, when and by whom, what happened on the way and with what result, such as a deployment log, an entry in a journal of changes or a report to the customer -, what it holds, its states, how it is checked, and an example. Use when a system or a release has been installed, deployed, upgraded or rolled back and it is to be recorded or reported; when someone asks what was deployed when, by whom, or how a deployment went; when such a record is corrected. Not for planning the installation, its instructions, which versions run now, nor for an incident in operation.
metadata:
  sdlc-refines: transition
  sdlc-level: work-product
---

# Installation record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `transition` for its work product, the installation record - "the record" below: what was done and found when a system was installed in an environment.
It takes the form the project keeps its records in, such as an entry a deployment tool writes, a comment in the issue of the installation, or a report for the customer.
Where a tool records an installation, the entry it writes is the record, and you add only what it lacks.
An answer to a question takes the rules below without becoming an output of the project.
The installation plan, the delivery record, the acceptance record, the configuration status report and the incident report are other work products.
The terms and the tasks of `transition` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `transition` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record lets someone who was not there know what runs in the environment and since when, trace a later failure to what was changed, and repeat or take back the installation.
It serves the outcome installed and capable.
It is read by those who operate and maintain the system, by the acquirer, and by the configuration management process.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
In the answer to a question, hold the version, the place, the time and the result, and of the rest what the question needs.
An element recorded elsewhere, such as in the pipeline or the release plan, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Installed | always | what was installed, in the exact version, and the version it replaced |
| Place | always | the environment with its configuration, such as its hardware, its platform and its other software, and the part of it where only a part was changed |
| Time | always | when the installation began and ended, with the time zone where it is not plain |
| Performed by | always | who or what installed it, and on whose decision |
| Result | always | the state the system was left in, such as working, working with a limit, taken back, partly installed or unchanged after a failure |
| Checks | always | what was checked, such as that the system starts, after a conversion too, with the result, or that nothing was |
| Errors found afterwards | the system was watched after the installation, or an error was found since | how many, and up to when |
| Steps completed | the installation followed a plan or a checklist | each step as done, not done or done otherwise |
| Events | something went otherwise than expected | each event with its time, what was done about it and the problem report it led to |
| Settings and data | settings were changed or data was converted | what was changed, and the result of the check of the data |
| Interruption | a service was interrupted | from when to when, and whether it stayed within what was agreed |
| Issue | the record is given to others as a report | who issued it, when and to whom |
| Left open | something remains to be done | each such thing, with who does it |

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Open
    Open --> Closed: Close
    Closed --> Closed: Correct
    Closed --> [*]
```

| State | The record |
|---|---|
| Open | is written while the installation goes on |
| Closed | holds the result, and is changed only by a correction |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent, or the tool that installs | the installation begins, or one already done is to be recorded | the version, the place and the time of the beginning written |
| Close | the agent, or the tool that installs | the installation has ended, whatever its result | each element whose condition holds, and those informed whom the plan or the project names |
| Correct | the agent | the record is found wrong | the correction with its date and its reason, the earlier text retrievable |

## Work

Do the work on the record by the tasks of `transition`; the steps below add what forming and keeping the record need.

| Step | What the agent does |
|---|---|
| As it happens | Where you carry out the installation, write each event when it happens |
| From the source | Take the version and the times from the system and the tools, such as the version the running system states |
| Later record | Where the record is formed after the installation, say from what its content was taken and what could not be established |
| Failure recorded | Record an installation taken back or failed as you record a successful one |
| No secrets | Keep the values of secrets out of the record and of the logs it refers to |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| True version | Check that the version stated is the one the environment runs, or ran at the end of the installation, or that the record names the source it rests on where this cannot be checked |
| Result plain | Check that the result agrees with the checks, the events and what is left open |

## Relations

| Work product | Relation to the record |
|---|---|
| the installation plan; the release plan | set the steps the record shows as completed |
| the installation guide | was followed; an error found in it is a reason to revise it |
| the delivery record | records that the product was handed over, not that it was installed |
| the acceptance record | records the decision of the party that accepts |
| the configuration record; the configuration status report | take from the record which version is where |
| the problem report; the incident report | hold what an event led to |
| the build list | names what the installed version was built from |

## Example

Where you form a record that is kept other than by a tool, or change its structure, and the project sets no form of its own, read `references/example.md` and follow its form.
