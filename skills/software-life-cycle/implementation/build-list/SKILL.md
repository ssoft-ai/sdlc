---
name: build-list
description: Forms and keeps the build list - what a build, a release or a system is put together from, with the versions of its parts, the sources and libraries they come from, the settings, scripts and tools used, the order in which it is done and what comes out -, such as a build manifest, the list a pipeline keeps with each build or a page that names the components, parameters and order for making a release, what it holds, its states, how it is checked, and an example. Use when it has to be told what went into a build or an image, or from what and in which order a release is compiled and assembled; when a build is to be repeated exactly, or compared with another; when a pipeline is to record what it built; when a build turns out to hold the wrong part. Not for the instructions how to build, for what is released or installed where, for a list of components with their licences for the users of a product, for the parts and settings a product runs with, nor for finding out why a build fails.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# Build list

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the build list - "the list" below: what a build of a software item, or the assembly of a system from its elements, takes in and gives.
It takes the form the project defines, such as a file the pipeline writes with each build, a manifest the build reads, or a page.
Where a file the build reads, such as a lock file, holds a part of it by version, the list refers to that file at its version and does not repeat it.
It is the same work product whether the implementation process builds a software item or the integration process assembles a system.
The implementation procedure, which says how one builds, and the product configuration, which says with which parts and settings the product works, are other work products.
The terms and the tasks of `implementation` apply to it; the rules below add what concerns the list itself.

## Before the work

1. Where the rules of `implementation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The list lets someone make the same build again, and tell of a build what is in it and what is not.
It serves the outcomes element implemented and element packaged or stored.
It is read by those who combine, test and release the build, by whoever looks for the cause of a fault in it, and by those who have to know whether a part found faulty was used.

## Content

Hold in the list each element below whose condition holds, complete as its last column states.
In the answer to a question what a build holds, name the build by its version or its digest and take the answer from its own list, not from the present state of the sources.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was or is to be built, with its version and an identifier that belongs to this build alone, such as a digest or the number of the run; and whether the list sets a build or records one |
| Parts | always | each part the build is put together from, such as a program, a library, a package or an element of the system, with its version, or the file at its version that lists them |
| Composition | the build is made up of parts that are built themselves | which part goes into which |
| Elements of the system | the build needs more than the sources of the program | each with its version, such as settings, libraries of macros or templates, databases and their changes, and scripts that control the run |
| Sources | always | for each kind of part the library, the repository or the registry it was taken from |
| Results | always | what the build gives, each with its name and what tells it from another, and the library or the place it goes to |
| Order | the parts have to be built or put together in an order | the order, with what each step needs from the one before; or the script at its version that holds it |
| Settings of the build | a setting can change the result | each with its value, such as a switch, a version set from outside or the platform |
| Tools | always | what built it, with its version, such as a compiler, a builder or the machine of the pipeline |
| Build | the list records a build | when it was built, by which run or by whom, and where the log of it is |
| Left out | something one would expect in the build is not in it | what, and why |
| Differences | the build differs from the one before in more than the sources of the program | which parts, tools or settings changed |

## States

A list that only sets what is to be built stays Set; the states from Complete on belong to the list of a build that was made.

```mermaid
stateDiagram-v2
    [*] --> Set: Set
    [*] --> Complete: Record
    Set --> Set: Change
    Set --> Complete: Record
    Set --> Dropped: Drop
    Complete --> Released: Release
    Complete --> Wrong: Find wrong
    Released --> Wrong: Find wrong
    Wrong --> Complete: Correct
    Complete --> Disposed: Dispose
    Released --> Disposed: Dispose
    Wrong --> Disposed: Dispose
    Dropped --> [*]
    Disposed --> [*]
    Disposed: Disposed of
```

| State | The list |
|---|---|
| Set | says what a build is to take, and is read by the build or by the one who builds |
| Complete | says what a build that was made did take |
| Released | belongs to a build that was released, and is not changed any more |
| Wrong | was found not to agree with its build, and nobody relies on it until that is cleared up |
| Dropped | was given up, as the build is not made by it |
| Disposed of | is no longer kept, as nothing built by it is in use |

## Transitions

Move a list between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Set | the agent | a build is to be made from parts that have to be fixed beforehand | the parts, their versions and the order in the place the build reads |
| Record | the tool that builds; whoever builds, where no tool does | a build has ended without an error | each element whose condition holds, taken from the build itself, beside its result |
| Change | the agent | a part, a version, a setting or the order is to change | the change by the change control of the project, so that a former list can still be read |
| Release | the agent | the build is approved as a release | the list kept with the release, as long as the release |
| Find wrong | whoever finds it; the agent, who records it | a part in the build is another than the list says, or is missing in it | the difference with the list, and those told who relied on it; a build that holds a wrong part is made anew, with a list of its own |
| Correct | the agent, on what the build itself shows | the list was wrong and the build is right | the correction visible as one, with its reason |
| Drop | the agent | the build is not to be made, or not from these parts | the reason, where others knew of it |
| Dispose | the agent, by the time the project sets for its builds | the build is no longer kept or used anywhere | the list removed, or kept with the history where that costs nothing |

## Work

Do the work on the list by the tasks of `implementation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| From the build | Have the list written by the build from what it took, not by hand from what it was meant to take |
| Fixed versions | Name each part by a version that cannot mean something else tomorrow; a word such as "latest" is none |
| From outside too | List what the build fetches while it runs, such as a base image or a package, as well as what lies in the repository |
| No secret | Name the settings that are secret, and never their values |
| A build of its own | Give each build its own list, a repeated one included, even where the sources are the same |
| Where the order counts | Say with a step that has to come first what goes wrong otherwise, where it does not show at once |
| Kept as long as the build | Keep the list as long as anything built by it is in use, also where the log of the run is deleted earlier |
| Built again | You should build a release a second time from its list now and then, and look whether the same comes out |

## Checks

Check the list by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the list, complete as Content states |
| Like the build | Compare the list with the build itself, such as by the packages found in the image |
| Can be repeated | Check that someone could make the build again with what the list names, and that all of it can still be had |
| Nothing unnamed | Check that nothing in the build comes from a place or a version the list does not name |
| Belongs to it | Check that the identifier in the list is that of the build at hand |

## Relations

| Work product | Relation to the list |
|---|---|
| the implementation procedure | says how one builds; the list says from what |
| the source code | is what most parts are built from |
| the integration plan | says in which steps the elements of a system are combined; the list names their versions |
| the product configuration | says with which parts and settings the product works, once it is in place |
| the configuration status report | tells users and others which components a release has, a bill of materials included, and can be drawn from the list |
| the test item transmittal report | hands the build over to its tests, and refers to the list |
| the installation record | says where the build was installed |
| the configuration record | holds the release with its build |
| the problem report | carries on what a wrong part in a build has caused |

## Example

Where you form the list, or the output of a build that is to hold it, and the project sets no form of its own, read `references/example.md` and follow its form.
