---
name: implementation-procedure
description: Forms and keeps the implementation procedure - how a software element is built, configured and packaged from its sources, such as build instructions, a build script, the build steps of a pipeline or the recipe of a container image -, what it holds, its states, how it is checked, and an example. Use when someone asks how to build the project or to describe it; when a build script, a build configuration, a packaging step or what a build needs on a machine is written, changed, reviewed or retired; when a build works on one machine and not on another, gives another result from the same sources, or needs a step nobody wrote down. Not for what a certain build was made from, for installing or deploying a finished product, for testing it, nor for the code of the product.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# Implementation procedure

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the implementation procedure - "the procedure" below: the ordered steps by which an element is made from its inputs, such as a software item built, configured and packaged from its source code.
It takes the form the project keeps its procedures in, such as a section of the readme, a build script, the definition of a pipeline, or several of these that refer to each other.
A script or a definition a tool runs is the procedure itself, and its text, names and settings hold the elements below or refer to them.
It is the same work product whatever process forms it, such as the integration process where the build combines the elements.
The source code of the product, the installation guide, the release plan, the software test procedure and the build list are other work products.
The terms and the tasks of `implementation` apply to it; the rules below add what concerns the procedure itself.

## Before the work

1. Where the rules of `implementation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The procedure lets another person or a tool make the same element from the same inputs, on another machine and at a later time, and tell whether the result is good.
It serves the outcomes element implemented and element packaged or stored.
It is read by those who build the element and those who join the project, by the tools that run it, and by the integration, the verification and the maintenance processes, which build the element again.

## Content

Hold in the procedure each element below whose condition holds, complete as its last column states.
An element recorded elsewhere, such as in the settings of a tool, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | the procedure is kept | its version, as the means the project keeps it in identifies it, such as a revision of its version control, and who approves it where an approval is required |
| Scope | always | what the procedure makes, for which platforms or variants, and from which inputs, such as a repository at a commit |
| Environment | always | what has to be in place before the first step, such as the tools with the versions the build works with, the settings, and the access to a package registry |
| Build environment | the project keeps an environment that builds what it delivers, such as a build server | its parts and how they connect, and who may change it, its settings and its results |
| Hardware | the element is hardware, or is built for hardware that has to be set up for it | how the hardware is configured, such as its parts, its connections and its settings |
| Steps | always | each step in its order, as a command that can be run or an action that can be done |
| Result | always | what the build gives, where it stands, and how one tells that it is good, such as an exit code, a file or a check to run |
| Readiness for operation | the element goes into operation as the procedure leaves it | how one tells that it is ready |
| Variants | the element is built in different ways, such as for debugging and for release | what differs in the steps and in the result, and when each variant is used |
| Configuration | a value supplied to the build changes its result | each such value, with what it changes, its default and where it comes from |
| Secrets | a step needs a secret, such as a signing key | which secret, who or what holds it and how the step receives it, never its value |
| Packaging | the result is packaged or stored | the form of the package, how its version is set, where it is stored and who may put it there |
| Known failures | a step is known to fail in a way its message does not explain | how the failure shows itself, its cause and what to do |
| Performed by | a step is not for everyone who builds, such as a signing or a publication | who or what performs it |
| Records | the project keeps records of its builds | what is recorded of a build and where, such as the log and the build list |

## States

The states below belong to a version of the procedure, as its versions coexist, such as on branches.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Draft: Rework
    Checked --> InForce: Put in force
    InForce --> Superseded: Supersede
    Draft --> Retired: Retire
    Checked --> Retired: Retire
    InForce --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
    InForce: In force
```

| State | The version of the procedure |
|---|---|
| Draft | is being formed or changed |
| Checked | has passed the checks below and each review required of it |
| In force | is the way the element is built, in the line of the code the project releases from |
| Superseded | is replaced by a later version, and is kept so that the releases built by it can be built again |
| Retired | no longer applies, and is kept as a record |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or the work sets up a way of building that no procedure covers | a draft holding the elements known |
| Check | the agent; those conducting a review, where a rule of the project requires one | each element whose condition holds stands in the version | the checks below passed, and each review required passed |
| Rework | the agent | a change of a version not yet in force is needed | the parts it concerns open to change |
| Put in force | the agent, through the configuration management process | the version is checked | the version in the line of the code the project releases from |
| Revise | the agent | a change of a version in force is decided, or is a part of work already decided, such as a new tool of the build | a new version in Draft; the version in force stays so until the new one takes its place |
| Supersede | the agent, through the configuration management process | a later version is put in force | the version retrievable with the code it built |
| Retire | the agent, on the decision that retires it | the element is no longer built, another procedure takes over, or the work on the version is stopped | the version no longer offered as the way to build, and kept as a record |

## Work

Do the work on the procedure by the tasks of `implementation`; the steps below add what forming and keeping the procedure need.

| Step | What the agent does |
|---|---|
| Existing way | Establish first how the element is built now: the scripts, the pipeline and what those who build it do by hand |
| Same steps | You should have people and the pipeline build by the same steps, such as by a script both call |
| Commands run | Take into the procedure the commands that worked when you ran them, not commands written from memory |
| Not run | Where you cannot run a step, such as for want of a key, name it to the user as not tried |
| Versions fixed | You should fix the versions of the tools and the dependencies the result depends on, by the means of the tool, such as a lock file |
| From clean | Have the procedure work from a clean copy of the inputs, without files left by an earlier build |
| Failure shown | Have a script run no step that rests on a failed one, and end with a result that shows the failure |
| Own machine | Keep out of the procedure what holds only on the machine at hand, such as a path in the home folder of a user |
| Secrets out | Keep the value of a secret out of the procedure, its log and its result |
| Outside sources | You should have an input from outside the project fetched over a protected channel and checked against what is expected, such as by a checksum |
| Tools set safely | You should set a tool as its maker recommends for safe use |
| Repeated build | Where the result has to be the same each time, remove what makes it differ, such as a time stamp, or name it |
| Kept in step | Change the procedure in the same change as what makes it untrue, such as a new tool or a moved file |

## Checks

Check a version of the procedure by the criteria below, a changed one in the parts the change affects.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the version, complete as Content states |
| Carried out | Check that the steps, followed as written from a clean copy, give the result the procedure states, or that each step not tried is named |
| Nothing unsaid | Check that no step rests on something the procedure does not name, such as a tool installed earlier or a variable set by hand |
| Alike | Check that the description, the script and the pipeline of the same build do not contradict each other |
| Secrets | Check that no value of a secret stands in the version |

## Relations

| Work product | Relation to the procedure |
|---|---|
| the implementation strategy | provides for the procedures, the tools and the equipment |
| the source code | is what the procedure builds from |
| the build list | names the versions of the items a build took |
| the software item; the package | is the result of the procedure |
| the configuration management plan | sets the versions, the branches and the places of storage the procedure uses |
| the software test procedure | tests the result; the procedure may run it as a step |
| the infrastructure description | shows the environment the element is built in, how it is set up and used |
| the installation guide | begins from the package the procedure gives |
| the release plan | refers to the procedure for how the release is built and packaged |
| the problem report | records a failure of a build whose cause is not known |
| the change request | carries a decided change of the procedure |

## Example

Where you form the procedure or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.
