---
name: build-list
description: Forms and keeps the build list - what a build, a release or a system is put together from, with the versions of its parts, the sources and libraries they come from, the settings, scripts and tools used, the order in which it is done and what comes out -, such as a build manifest, the list a pipeline keeps with each build or a page that names the components, parameters and order for making a release, what it holds, its states, how it is checked, and an example. Use when it has to be told what went into a build or an image, or from what and in which order a release is compiled and assembled; when a build is to be repeated exactly, or compared with another; when a pipeline is to record what it built; when a build turns out to hold the wrong part. Not for the instructions how to build, for what is released or installed where, for a list of components with their licences for the users of a product, for the parts and settings a product runs with, nor for finding out why a build fails.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# Build list

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the build list - "the list" below: what a build, or a system put together from its elements, took in and gave.

## Purpose

It takes the form the project keeps it in, such as a file the pipeline writes or reads.
By it somebody tells whether a faulty part is in a build, finds in what two differ, or makes the same one again.
It serves the outcomes element implemented and element packaged or stored.

## Before the work

1. Where the rules of `implementation` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as what each part goes into, or you review a list | `references/elements.md` |
| the work itself sets, releases, corrects, drops or disposes of a list, or finds one wrong | `references/states.md` |
| a change in the list reaches another document, or a change elsewhere reaches the list | `references/relations.md` |
| you form a list and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form or a tool writes its own.

| Part | Holds |
|---|---|
| Title, with a line below it | what was built, with its version; what belongs to this build alone, such as its digest; when, by which run; or that it is still to be built |
| Taken in, a table | each part, or the file at its version that lists them, with version and origin: sources, libraries, base image, changes of the database, scripts |
| Set and built with, a table | each setting that can change the result, the platform, the tools with their versions |
| Order, briefly | only where it counts: the script at its version that holds it, and what goes wrong otherwise, where that shows late |
| Given, a table | each result with its name, its digest and its place |
| Otherwise than before, briefly | parts, tools and settings that changed since the last build, where its list is at hand; what one would expect in it and is not there |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the list by the workflow of `implementation`; the rules below add what it takes to write the list well.

- Have the build write the list from what it took, not somebody from what it was meant to take.
- Name each part by what cannot come to mean something else, such as a commit or a digest beside the tag; "latest" names nothing.
- Where a file names a range, such as "2.0 or later", refer to the one that holds the version taken.
- List what the build fetched while it ran too, such as a package of the operating system or a file a script loads.
- Where the build took a file no commit holds, say so, and have it built anew before a release.
- Name a secret setting, never its value, and look for values the tool notes by itself, such as the arguments of the build.
- Give each build a list of its own, a repeated one too, as the result can differ.
- Where a build gives a result for each platform, give each its digest and what differs in it.
- Keep the list as long as anything built by it is in use, and rest nothing on a log deleted sooner.
- Where builds were handed out before there was a list, say that they have none, and how one tells them apart.
- To the question what a build holds, take the answer from the list of that build, not from the sources of today.
- Where a part is found faulty, go through the lists of all builds in use, not only the last.
- You should build a release again from its list now and then, and compare.

Where you change a list that says what is to be built:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Where the list of a build already made is wrong, go by the transitions Find wrong and Correct of `references/states.md`.

Where you judge a list made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may name the digest.
2. Take out what whoever compares, repeats or searches a build cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Hold the list against the build itself, such as by the packages found in the image, and its digest against that of the build at hand.
4. See that everything it names can still be had, and that nothing in the build comes from elsewhere.
5. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the list; what the user has to know of that goes into the reply.
