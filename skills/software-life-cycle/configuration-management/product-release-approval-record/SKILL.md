---
name: product-release-approval-record
description: Forms and keeps the product release approval record - what was approved for release, for whom, against which criteria with what result, by whom and when -, what it holds, its states from preparation through approval or refusal to revocation, how it is checked, and a typical form of it. Use when a release or a delivery is presented for approval, approved, refused or put on hold; when it is asked whether a version is ready to release, for a go or a no-go on a release, or who released it and on what grounds; when a release checklist is filled in; when an approved release has to change before it goes out. Not for planning a release, for setting its criteria, nor for telling users what it changes.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Product release approval record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the product release approval record - "the record" below: the approval or the refusal of a release, with what it was decided on.

## Purpose

It takes the form the project approves its releases in, such as an approved request, a sign-off, a filled checklist or an approval step.
Whoever decides sees in it what they answer for, whoever carries the release out what may go where and until when, and whoever asks later why it went out.
It serves the outcomes status maintained and releases approved.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a record | `references/elements.md` |
| the work itself has a release decided on, or changes, revokes or replaces a record already decided on | `references/states.md` |
| a change in the record reaches another document, or a change elsewhere reaches the record | `references/relations.md` |
| you form a record and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line or two | the product and the release; the exact state, such as the digest of the package, not a tag alone; its content, by reference; for whom, to which place; on which days it may go out |
| Decision | what was decided, by whom, in which role, when; for any but an approval, why and what has to change; a condition, with who meets it by when; before it is taken, who is asked for it |
| Criteria, a table | each criterion; met or not met; the evidence as a link; those not met first, with why, what it means for the receivers and, once somebody has, who accepted it |

- For a small release, such as a correction of a library, a line in its request can be enough.
- Where the agreement or a rule asks for the approval of a further party, give it a line of its own in Decision.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the record by the tasks of `configuration-management`; the rules below add what it takes to write the record well.

- Check the criteria on the state presented, not on an earlier one; a package built anew is another state, unless it is shown to be the same.
- Enter as met only a criterion whose evidence you have seen; turn "met with remarks" into met or not met, by the criterion itself.
- Where a criterion was not checked and still can be, have it checked before you ask for the decision; enter as not met one whose fulfilment is not shown, and one that does not apply as such, with the reason.
- Where only the acceptance of the acquirer can confirm a criterion, enter it as left to that acceptance.
- Leave a criterion as it was set, whatever its result: whoever decides may accept a gap, but a criterion reworded to fit hides it.
- Look last at what changes by the hour, such as the open defects, and give the hour.
- Where the project sets no criteria, propose some with the record, such as the tests passed, no open defect that loses data, and a way back that was tried.
- Take as an approval only a decision of the deciding party on the state presented, not its silence, passed checks or the approval of another state; where a rule of the project approves every release that meets its criteria, refer to that rule as the decision.
- Leave the decision and each acceptance open until somebody has given it; put your advice into the reply.
- Where the state is changed after the approval, have the changed one given an identifier of its own and decided on anew.
- Where a result in an approved record no longer holds, present it for a decision before anything more goes out.
- Where a release is to go out whose record is refused or revoked, or whose approval no longer covers it, such as after the end of its days, have it approved in a record of its own.

Where you change a record not yet decided on:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Leave what a record already decided on says as it stands; revoke an approval by the transition Revoke of `references/states.md`.

Where you judge a record made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the decision may name the criterion it turns on.
2. Take out what whoever decides or carries the release out cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. See that the state named is the one that is to go out, and open the evidence of each result: it shows that result, for that state.
4. See that whoever is asked, or has decided, may decide on this release by the rules of the project.
5. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the record; what the user has to know of that goes into the reply.
