---
name: quality-record
description: Forms and keeps the quality record - the evidence that a check, a review, a test or another quality activity was carried out, on what, by whom, against what, and with what result -, such as a signed-off checklist, an entry that a backup was tried, the kept result of a scan or a note that a document was read and approved, what it holds, its states, how it is checked, and an example. Use when the result of a check is to be written down so that others can rely on it later; when a customer, an auditor or a certificate asks for proof that something was checked, reviewed or done; when a checklist or a form for such proof is made; when it is asked how long such evidence is kept, or an entry in it proves wrong. Not for the log of a run of tests, for a report that sums up tests or judges a product or a way of working, for what a review found and decided, for a problem found, for what the checks of an AI model in use showed, nor for deciding which checks a project has.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Quality record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the quality record - "the record" below.

## Purpose

It takes the form the project defines, such as an entry in a table or an approval.
Where the minutes of a review or a report show all this, they are the record.
By it whoever was not there, such as an auditor, can rely on the result.
It serves the outcome evaluations performed.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| the work itself corrects, invalidates or disposes of a record, or an activity that was due did not take place | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | what was checked, in which version; who did it, or which tool in which version; on which day; what asks for it |
| Result, a line | passed or not; for a criterion missed or a thing noticed, the problem report, or what is settled about it |
| Criteria, a table | for each: what passes; what was found, and where one sees it; whether it is met |
| Not checked, a line | what the reader would take for checked; where the check went otherwise than asked for |

- Where the check comes again, write at the top what holds each time, then a table with a row for each time, the newest first, and below it what has to be done or known.
- For a small check, or where the place shows the rest, such as the name and the date of an approval, a line on what was looked at and found is enough.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `quality-assurance`; the rules below add what it takes to write the record well.

- Write the record during the check or right after it; mark an entry made later as such, with its day and the evidence it rests on.
- Write no record of an activity that did not take place, whoever asks; offer to carry it out now.
- Take what passes from the rule that asks for the check; where it gives no limit, have one settled before the look.
- Where the look is over without a limit set, write what was found, give no verdict, and ask.
- Write what was found, such as the count or the time with its unit, not "OK".
- Name what was checked by something that stays the same, such as a commit or the day of a backup.
- Where only a part of many was looked at, say how many of how many, and how chosen.
- For a check that found nothing, such as a scan, say how much it went through.
- Record a failed check as fully as one that passed.
- Give a repetition an entry of its own that names the first and what was changed since.
- Where evidence is cleared away, such as a pipeline log, keep a copy with the record.
- Where the check has to be independent, say how whoever did it stands to the thing checked.
- Keep secrets, and data of persons the proof does not need, out of the record and its evidence.
- You should word an entry of a checklist so that a no can answer it.
- Take who signs a record, how long it is kept and who may read it from the agreement or the quality plan; where asked and neither says, propose it.

Where you change a record not yet complete:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a completed record only by the transitions of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the result may name the criterion missed.
2. Take out what whoever relies on the record cannot use: a person who has no part in it, a figure that shows no result, a story of the past beyond the few words a rule needs as its reason.
3. Hold each version, day and value against the evidence.
4. Read the record as somebody who doubts it: without asking its writer, they find the evidence, can open it, and come to the same result.
5. See that the record lies where the quality plan says, and name to the user each activity due that has none.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
