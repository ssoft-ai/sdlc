---
name: problem-status-report
description: Forms and keeps the problem status report - how many bugs, incidents and other problems a product has at a point in time, how many were resolved and how many are open, by severity and kind, which ones need attention, and where the numbers are going -, such as a monthly bug report, a defect summary before a release or a triage overview, what it holds, its states, how it is checked, and an example. Use when someone asks how many bugs are open, whether they are getting fewer, how long they take or which ones are overdue; when the state of all known problems is told to a manager, a customer or a team, or a release is weighed by what is still open. Not for reporting or updating a single problem, for the course of an incident, for the progress of a project as a whole, for other figures of a product or of the work, nor for the rules by which problems are sorted.
metadata:
  sdlc-refines: quality-assurance
  sdlc-level: work-product
---

# Problem status report

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `quality-assurance` for its work product, the problem status report - "the report" below: the state of the problems of a product as a whole at a point in time.

## Purpose

It takes the form its readers need, such as an answer to the user, a page brought out each month or a view of the tracker with a few sentences on it.
They see whether they can go on, such as with a release, and which problem endangers them.
It serves the outcome results provided.

## Before the work

1. Where the rules of `quality-assurance` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a report | `references/elements.md` |
| the work itself issues, corrects or drops a report the project keeps, or a later one follows it | `references/states.md` |
| a change in the report reaches another document, or a change elsewhere reaches the report | `references/relations.md` |
| you form a report and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the product and its versions; the day and hour of the count, and of the one before; for whom |
| Opening, a few lines | what the state means for the readers, the worst first; what they have to decide, if anything, by when |
| Numbers, a table | for each class, such as the severity, and together: open before, reported, resolved, closed otherwise, open now; below it the earlier times at hand, and what several problems share |
| Open problems, a table | for each that matters, the gravest first: its number and class; what it does to whom, and the way round it; its state; who has it, and the day they named |
| How counted, a few lines | the query; what counts, and what does not |

- To a question, give only the answer, with the day, the source and what was left out.
- Say how the reader can see the open problems not listed.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the report by the tasks of `quality-assurance`; the rules below add what it takes to write the report well.

- Take all numbers at the same moment, and count as the last report did; where that has changed, count the earlier time anew or say so.
- Weigh a release by what each open problem does to its users, not by their number.
- Look through the reports nobody has sorted yet before you say that nothing grave is open, and give their number.
- Tell what was resolved from what was closed otherwise, such as a duplicate or a problem that stays, and name who let a grave one stay.
- Tell a problem corrected from one whose correction its users have.
- Where a class was changed, say so: that makes the grave ones fewer without a correction.
- Draw no trend from a few cases; where more are reported, look first whether more was tested or used.
- With a time to resolve, name the oldest one still open: an average holds only those resolved, and hides the slow ones.
- List the problems past their time, those nobody has or has touched for long, and those that wait for an answer, whatever their class.
- Take the day a problem will be resolved from whoever has it, or say that there is none.
- Name several problems of the same cause or place together, with what follows.
- Count no problems by the person who made or resolved them.
- Only count a problem not to be known, such as a vulnerability, for those who may not read it, or leave it out and tell the user so.
- Name no customer to another, and tell a customer what a problem does to them, not where in the code it lies.

Where you change a report not yet issued:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct an issued report by the transition Correct of `references/states.md`; what has come since belongs into the next one.

Where you judge a report made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the opening may name what a table shows.
2. Take out what its readers cannot use: a person who has no part in it, how the correction is built, a story of the past beyond the few words a rule needs as its reason.
3. Add up each row and the last line: open before, and reported, less resolved and closed otherwise, is open now.
4. Run the query again, open some of the problems listed, and hold open before against the last report.
5. See that the worst problem and each late one is found without searching.
6. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the report; what the user has to know of that goes into the reply.
