---
name: document-template
description: Forms and keeps a document template - the prepared form from which documents of the same kind are made, with their parts, what goes into each, the fixed text, the places to fill in and the style -, such as a template for a report, a decision, a runbook or a contract, or the form behind a new issue or a merge request, what it holds, its states, how it is checked, and an example. Use when documents of a kind look different each time or leave out what their readers need, and a common form is wanted; when a good document is to be turned into a template; when an issue, merge request or report form is set up, shortened or corrected, or people leave its fields empty; when a template is withdrawn. Not for writing the document itself, for the rules on which documents a project keeps, for a style guide of a language, nor for a template of code.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Document template

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the document template - "the template" below: the prepared form of a kind of document.

## Purpose

It takes the form of the documents made from it, such as a file to copy or a form the tracker offers by itself.
It leads whoever writes such a document to what its readers need, and lets them find it in the same place each time.
It serves the outcome representations defined.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a template | `references/elements.md` |
| the work itself puts a template in force, drops a draft, withdraws or takes back a template, or changes one already in force | `references/states.md` |
| a change in the template reaches another document, or a change elsewhere reaches the template | `references/relations.md` |
| you form a template and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Note to the writer | for which cases the template is and for which not; what is done with it, what is deleted at the end; how to write where that differs from the habit of the project; who keeps it, version and state |
| Head of the document | the data each document carries of itself, as places to fill in |
| Its parts, in the order in which its readers need them | for each: the heading; what its reader wants to know, as a question or a hint in the place itself; the condition, where it does not belong in every document; a wording that is always the same |

- Put the note and the hints where a finished document does not show them, such as in a comment or beside the template, or where one sees that they were left, such as in a marked block.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the template by the tasks of `information-management`; the rules below add what it takes to write the template well.

- Where the project has a template for the kind already, change that one and make no other.
- Begin with documents that have served their readers, and take over what they share, not everything one of them has.
- Take in a part only where its absence has harmed or would harm a reader; ask outsiders only for what the work cannot begin without.
- Ask in each part for a single thing, such as "What did you see?": a bare heading gets different answers, and of two questions one is left.
- Put an example into the hint, not into the place, and choose no answer beforehand: a likely value stays unread.
- You should ask what was done and seen in place of a box to tick.
- Mark each place, such as by `{{day}}`, so that a forgotten one is seen and found by a search, and so that the tool of the document leaves it alone: Markdown swallows `<day>`.
- Take out what belongs to the document it was made from: names, figures, days, secrets, and what the file keeps out of sight, such as its author and its comments.
- You should have the tool fill in what it knows, such as the day and the author, and offer the template where a document is begun.
- Where an agreement, a standard or a rule says what such a document holds, name it with its version in the note.
- Have somebody who did not make the template write a real document from it, and change what they stumbled over.
- Look at the latest documents of the kind: where they were not made from the template, ask why; where they leave a part out, empty or filled with "none", take it out, say when it applies or ask more plainly; add no reminder.

Where you change a template not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a template in force by the transition Revise of `references/states.md`.

Where you judge a template made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the note may name a rule a hint applies.
2. Take out what whoever writes or reads such a document cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Fill it in for a large case and for the smallest: each document tells its readers what they need, and holds no empty part and nothing meant for the writer.
4. See that a document with every part filled in meets the agreement, the standard or the rule it follows.
5. Search the template for what belongs to a single document.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the template; what the user has to know of that goes into the reply.
