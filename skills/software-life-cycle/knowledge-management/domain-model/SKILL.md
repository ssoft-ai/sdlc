---
name: domain-model
description: Forms and keeps the domain model - what the systems of a field or a family of products have in common and where they may differ, by the words, the concepts, the functions and the rules of the field, its borders with other fields, and the common architecture (domain or reference architecture) they are built to -, such as a glossary several teams share, a feature model or the description of a product line or a common platform, what it holds, its states, how it is checked, and an example. Use when several products are to mean the same by the same words, share parts or follow a common structure; when the variants of a product family are worked out; when a term, a rule or a border between fields is disputed or changed. Not for the classes or the database of a single program, for the architecture of a single system, for the requirements of a product, nor for the expert knowledge an AI model is built from.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Domain model

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the domain model - "the model" below: what holds for all systems of a field, and in what they may differ.

## Purpose

It takes the form in which those of the field can read and dispute it, such as a page with a table of words; a glossary or a common architecture may stand apart.
Whoever builds a system sees by it what a word means, what must hold and what is left to them.
It serves the outcomes strategy defined, taxonomy defined and knowledge developed.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a model | `references/elements.md` |
| the work itself puts a model in force, drops, replaces or retires one, lets a system depart from it, or changes one in force | `references/states.md` |
| a change in the model reaches another document, or a change elsewhere reaches the model | `references/relations.md` |
| you form a model and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines | the field and the systems it is for; version, and once in force, since when and by whose decision, and until then that it is proposed; who keeps it; what it was drawn from |
| Borders, a table | what belongs to the field; what does not, and who has it; what passes between them |
| Words, a table | each term: what it means, its states and how it hangs together with the others; what not to say for it |
| What holds everywhere, numbered | each rule or common ability, with what goes wrong without it |
| Where they may differ, a table | each choice, what it calls for or excludes; who settles it, when; what each system does |
| Common parts, where there are some | what each alone answers for; what every system keeps to, and by what one sees that it does |
| Open | each departure, until when; each question: who settles it, where known, and what the systems go by until then |

- For a glossary, the words are enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the model by the tasks of `knowledge-management`; the rules below add what it takes to write the model well.

- Draw the model from several systems of the field; where there is a single one, mark what may differ as supposed.
- Take the words from the people of the field, not from the code; where the code does otherwise than they say, ask which is meant.
- Ask them for the exceptions and the last case that went wrong: a usual day hides the rules.
- Word a meaning so that it settles the cases at the edge, such as whether a cancelled booking is a booking, and by what two of them are the same.
- Where a word means different things to different teams, have them settle on a meaning or a word for each.
- Ask of each difference between the systems whether it is meant or has only come about, and keep as a choice only what is meant.
- Call a rule only what no system may ever break, worded so that a test can tell; what a customer or a system can set is a choice.
- Describe the things of the field, not tables, classes or screens.
- Leave out what concerns a single system and will concern no other.
- You should begin with what the systems share now, and add when one needs more.
- Where many things hang together, you should draw a picture in a form its readers know.
- Where a change reaches a system or a shared part, name it to the user.

Where you change a model not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a model in force by the transition Revise of `references/states.md`; let a system depart from it by Depart.

Where you judge a model made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a choice may name its rule.
2. Take out what those who build the systems and the experts of the field cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Tell a usual case and an exception in its words alone, or have an expert do so: nothing has to be bent.
4. Take each system through the rules and the choices: it fits, or stands under Open; two people judge it alike.
5. See that each term means the same wherever it stands, and that the neighbours say the same of what passes.
6. You should try it on a system it was not drawn from.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the model; what the user has to know of that goes into the reply.
