---
name: knowledge-management-record
description: Forms and keeps a knowledge management record, or knowledge item - something people have learned, where it applies and how to use it -, such as a lesson learned, a tip, a how-we-solved-it note, a known pitfall, a pattern or an entry of a knowledge base, a memory file or a page on know-how, what it holds, its states, how it is checked, and an example. Use when a lesson, a finding from a trial or a trick of the trade is written down, corrected or withdrawn; when notes of a retrospective or an outage are to be kept for later; when a knowledge base is put in order. Not for the account of what happened in an outage, a decision with its reasons, a rule everyone has to follow, a problem to be solved, what an AI model has to know of its field, or the documentation of a product.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Knowledge management record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the knowledge management record - "the record" below: a piece of experience in a form others can apply; also called a knowledge item or a lesson learned.

## Purpose

It takes the form the project keeps such things in, such as an entry of a list, a page or a note an agent reads.
It saves somebody who was not there the time or the harm it took to learn this; they are in the middle of other work, and have not looked for it by its title.
It serves the outcomes knowledge developed and knowledge available.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| the work itself shares a record, drops a draft, confirms or withdraws a record, or corrects one already shared | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form; mostly a sentence or two for each, without headings.

| Part | Holds |
|---|---|
| Title | what one sees before one knows the cause, or what is to be learned |
| What to do, the first lines | what is so, and what one does or leaves because of it; how one tells the case where the title does not |
| Where it holds, a line | for which versions, conditions or kinds of work, and where not; what ends it, where that is known |
| How it is known, a line or two | the event, the trial or the person, with its reference; how often it was seen; why it is so, where that is known |
| Last line | the day it was last seen to hold; whom to ask, where somebody knows more |

- In a list, state once at its head what is the same for all.
- Say what it costs not to know it only where one is tempted to leave it aside.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `knowledge-management`; the rules below add what it takes to write the record well.

- You should ask first whether a change of the product, a check or a rule makes the knowledge needless, and propose that.
- You should write it down as soon as it is learned.
- Keep a record to a matter that can be found, corrected and withdrawn by itself.
- Write it for the next case, not as the story of the last: of the event tell only what shows how far the advice holds.
- Word it as an act, such as "look at X before you start Y", not as "be careful" or "communicate better".
- Give a message letter for letter: that is what one searches for.
- Where it was seen once or under a single condition, say so, and make no general rule of it.
- Where the reason is only supposed, mark it; where a reader could take the advice for a mistake, give the reason.
- Keep what was tried in vain where the next one would try it too.
- Put what is still to be done into the tracker.
- Tell of a product only what its documentation does not say.
- Leave out who made the mistake, passwords, keys, and what tells of a person or a customer without need, such as who complained.
- Where a whole collection is put in order, join what says the same, and list what you would withdraw before you do.

Where you change a record not yet shared:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct, confirm or withdraw a shared record by the transitions of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may name what is to be done.
2. Take out what whoever meets the next case cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that somebody who was not there can tell from the record alone what to do and when.
4. See that it claims no more than its grounds show.
5. See that no other record says the same or the opposite.
6. Search by the symptom, or look where one comes past in such a case: it is found.
7. See that everybody who can read the place may know what the record holds.
8. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
