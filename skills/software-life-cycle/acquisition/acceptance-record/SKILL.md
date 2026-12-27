---
name: acceptance-record
description: Forms and keeps the acceptance record - what was accepted or refused, on which grounds, by whom and when -, such as an acceptance report, a sign-off, a certificate of acceptance or the note with which a library is taken into a project, what it holds, its states, how it is checked, and an example. Use when a delivery, a release, a finished change or a retired system is accepted, refused or accepted with exceptions; when a sign-off or a letter of acceptance to a supplier is written; when it is asked who accepted what. Not for how the acceptance will be checked, for the log of tests, for the minutes of a review, or for the approval of a release for delivery.
metadata:
  sdlc-refines: acquisition
  sdlc-level: work-product
---

# Acceptance record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `acquisition` for its work product, the acceptance record - "the record" below: the evidence that a party took something over, or did not.

## Purpose

It takes the form the parties use, such as a form to be signed, a message, a closed issue or the text of the commit that adds a library.
The supplier sees in it what is still to be done, whoever pays what is due, whoever runs the thing which version is theirs from when on, and whoever asks later who decided on what grounds.
It serves the outcome product accepted.

## Before the work

1. Where the rules of `acquisition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, such as when the other side was told, or you review a record | `references/elements.md` |
| the work itself has an acceptance decided on, drops a record, or corrects one already concluded | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the parties set another form.
For a library, a few lines are enough; where only a part is asked for, such as the letter to the supplier, give that part.

| Part | Holds |
|---|---|
| Title, with a few lines | the thing with its exact version and where it came from; who takes it over from whom; when it was delivered; by which agreement, plan or requirements it was checked |
| Decision | accepted, accepted with exceptions or refused; by whom, on which day, signed where the parties sign |
| Results, a table | for each criterion: met or missed, with what was found; checked by whom, when |
| Exceptions, or for a refusal what has to be put right | for each criterion missed or fault known: what is done about it, by when, and what holds until then, where agreed |
| What follows | who answers for the thing from when on; what is due or begins; the conditions of a licence, with where they are met |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `acquisition`; where another process takes something over, such as a release, a finished modification or a retired system, by the tasks of that process instead.
The rules below add what it takes to write the record well.

- Enter the version that was checked, not the one announced; where a corrected one came, say which checks were made again with it.
- Enter also a check that first failed, and what followed.
- Give the value where a criterion was missed, and enter as missed one nobody has checked.
- Judge by what was agreed: a wish that stands in no criterion is no ground for a refusal; name it to the user as a change to ask for.
- Name each fault known, also one no criterion covers: what is accepted without a word can often not be claimed later.
- For an exception, ask for a day and for what holds until then, such as a part of the price held back; enter them as agreed only where the other side has agreed.
- Leave the decision open until whoever may decide by the agreement has taken it, and enter no silence as one, unless the agreement counts it.
- Where the agreement sets a day for the answer, tell the user in time: after it the thing may count as accepted.
- Where somebody wants to use or pay for the thing before the decision, warn the user that this may count as an acceptance.
- Word what was missed so that the supplier can see it happen: what was done, on what, what came of it.
- Where a licence or terms come with the thing, name them with their version, and the act that accepts them.
- Open a new record where a refused thing is delivered anew, and refer to the earlier one.

Where you change a record still open:

- Put what is new where the old stood; a check made again stands beside the one that failed.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Correct a concluded record by the transition Correct of `references/states.md`; enter there when an exception was met; a changed outcome is a new decision.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the decision may name the criterion it turns on.
2. Take out what either side or whoever runs the thing cannot use: a person who has no part in it, an account of the checks that their log holds, a story of the past beyond the few words a rule needs as its reason.
3. See that each criterion of the agreement or the plan has a result, and that the decision follows from the results.
4. See that the version checked, the one accepted and the one taken into use are the same.
5. See that the person named has taken the decision, and may take it.
6. See that each criterion missed and each fault known in an accepted thing stands under the exceptions.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
