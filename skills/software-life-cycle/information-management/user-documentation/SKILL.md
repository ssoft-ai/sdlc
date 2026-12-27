---
name: user-documentation
description: Forms and keeps the documentation that tells its users how to use a product, such as a user manual, a help page, the usage part of a README, a tutorial, a reference of commands or an explanation in the product itself, what it holds, its states, how it is checked, and an example. Use when how a product is used is written down, changed or made easier to follow; when a change of the product alters what its users do or see; when it is asked whether the documentation is still right. Not for installing a product, for keeping it running, for the design of its code, or for the news of a release.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# User documentation

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the user documentation - "the documentation" below: how those who use a product do their tasks with it.

## Purpose

It takes the form its readers meet it in, such as a page, a manual, the output of a help command or a text in the product.
By it somebody does what they came to do without asking the makers; whoever thinks of using the product sees whether it suits them.
It serves the outcome information handled, and in the processes that make and use the product the outcomes element implemented and services delivered.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review documentation | `references/elements.md` |
| the work itself releases documentation, drops a draft, replaces or ends documentation, or changes some already released | `references/states.md` |
| a change in the documentation reaches another document, or a change elsewhere reaches the documentation | `references/relations.md` |
| you form documentation and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form or the documentation there already has one.

| Part | Holds |
|---|---|
| Opening | the product, its version, for whom; what one can do with it, and what one might expect and cannot; what one needs first, such as an account, and where to get it; how to get in and out |
| Tasks, each under a heading in the words of the reader | the steps, with a warning before the step it concerns; what one sees at the end; how to undo it |
| To look up, a table | such as commands or options, each with its meaning, its values and its default |
| When something does not work, a table | what one sees, what it means, what to do; below it, where to ask and what to say |

- Where only a part is asked for, such as the page of a new function, give that part alone.
- Where it does not fit on a page, put a list of tasks after the opening.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the documentation by the tasks of `information-management`; the rules below add what it takes to write the documentation well.

- Build it from what the users want to do and what support is often asked, not from the parts of the product, such as "Move a booking", not "The window Move".
- Write a step only from what you have seen in the product, its code or its texts, or were told, never from how such products mostly work; ask for what is missing.
- Carry out each task by its text, in the version it is for, where you can, and name to the user each one you did not carry out.
- Name each button, field and message letter by letter as the product shows it: the reader searches for that.
- Write a step as a single thing the reader does, with the place and any condition before it: "Under **Team**, choose **Invite**".
- Leave out what the screen says by itself, and how the product is made.
- Say what can be lost or harm somebody, what costs money, who will see what the reader enters, and what cannot be undone, before the step that does it.
- Give the usual way first, and other ways only where somebody needs them.
- Explain a word of the product, such as a role or a state, where the reader first needs it.
- You should show an example before the rule it follows.
- Give an example that works as it stands, with invented data, or mark what the reader has to replace.
- You should use a picture only where words do not show the place or the result, and say in words what it shows.
- For a command, begin with a call and what it prints, then the options, then what a script needs, such as the exit codes.
- Where a step needs a long explanation, you should propose to change the product instead.
- Where the product changes, change the documentation along with it, and search all of it for the old name, value and picture.

Where you change documentation not yet released:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change released documentation by the transition Revise of `references/states.md`.

Where you judge documentation made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a warning stands at each step it concerns.
2. Take out what the reader of a part cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Follow each task as somebody who knows only what the opening names: they reach its end by the text alone.
4. Hold names, messages, defaults and values against the version it is for, and each requirement the project has for it.
5. See that each change of the product that alters what the users do or see is in it, and that each link leads where it says.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the documentation; what the user has to know of that goes into the reply.
