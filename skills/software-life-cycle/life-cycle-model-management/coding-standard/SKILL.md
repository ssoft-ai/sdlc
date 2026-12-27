---
name: coding-standard
description: Forms and keeps the coding standard - the conventions a project sets for its source code, such as names, file layout, order of members, format, comments, common types and error codes, and the choice among equal forms of the language -, what it holds, its states from draft through approval to replacement, how it is checked, and a typical form of it. Use when a coding standard, a code style or the settings of a formatter or a linter are written, adopted, changed or found missing; when code of a project differs in style from file to file and a common form is wanted; when it is in question which code a convention binds. Not for writing code under the standard in force.
metadata:
  sdlc-refines: life-cycle-model-management
  sdlc-level: work-product
---

# Coding standard

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `life-cycle-model-management` for its work product, the coding standard - "the standard" below: what a project has chosen so that everybody writes its source code in the same form.

## Purpose

With it whoever writes, reviews or reads code, the agent included, finds each thing where they expect it, and a change shows only what it changes.
It serves the outcome processes maintained.

## Before the work

1. Where the rules of `life-cycle-model-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a standard | `references/elements.md` |
| the work itself approves, replaces or withdraws a standard, or changes one in force, the settings of its tools included | `references/states.md` |
| a change in the standard reaches another document, or a change elsewhere reaches the standard | `references/relations.md` |
| you form a standard and the project sets no form of its own | `references/example.md` |

## Form

You should leave each rule a tool can hold to its settings, such as those of a formatter or a linter, and repeat it in no text.
The rest is a short text, such as a section of the contributors' guide:

| Part | Holds |
|---|---|
| Title, a line | who approved it and when, or that it is a draft |
| Scope | the code it binds; the code it leaves out |
| Language | its version; what the code has to work with; parts not used, and why |
| Tools, a table | settings file and command of each |
| Names, a table | for each kind of entity: form, example |
| Files, Order of members | what a file holds, its name and place, the order within |
| Choice of forms | the one chosen among equals, such as for a failure |
| Comments | what is commented, how an interface is documented |
| Departures | how one is permitted and marked |
| Existing code | when and how it is brought in line |

- Another choice of the project, such as names of tests, gets its own part.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the standard by the tasks of `life-cycle-model-management`; the rules below add what it takes to write the standard well.

- Asked which style holds, answer shortly from the project's written rules, the settings of its tools and the code, with what differs from file to file.
- Where code is to be written and the project has no standard and has not declined one, propose to form it, and leave its adoption to the user.
- Until one is in force, write in the form of the code around, or, where there is none, of `references/example.md`, and tell the user which.
- Before you write a rule, read the practice off the code, the settings of its tools and the other rules of the project.
- Where the practice differs from file to file, show the forms found, how often each occurs and which you recommend; the user chooses.
- Mark as a proposal each rule that nothing in the project shows or asks for.
- Hold only a choice among equals or a limit of the project, not what keeps code correct anywhere, such as "handle errors".
- You should begin with a published style the tool knows by name, and set only what differs.
- Fix the version of a tool with its settings, as another judges the same code differently.
- You should propose that the pipeline refuse what a tool reports.
- Where a tool reports your code, correct it or mark a departure with its reason; loosen no setting to get a change through.
- Where a new check reports much in older code, have it look at new and changed code alone, not turn it off.
- You should show a rule by a short piece of code where words leave its form open.

Where you change a standard not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the settings, the text and its examples for what no longer holds, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a standard in force by the transition Revise of `references/states.md`.

Where code was written before the standard or the rule:

- Bind only the code written or changed from then on; where the standard comes to bind further code, name each rule that does not hold there.
- Bring other code in line only on a decision, in a commit that does nothing else, settled with those who work on the same files.
- Where many places depart from a rule for good reasons, propose to change it.

Where you judge a standard made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; an example may repeat its rule.
2. Take out what whoever writes code cannot use: a person who has no part in it, a reason longer than a few words, how a rule came about.
3. See that two reviewers would answer alike, from the code or a tool, whether a rule is kept: "at most four parameters", not "short functions".
4. Hold the rules against each other, the settings, the version of the language and the other rules of the project.
5. Run each tool with its settings on the code the standard binds: it accepts them, and the result agrees with the text.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the standard; what the user has to know of that goes into the reply.
