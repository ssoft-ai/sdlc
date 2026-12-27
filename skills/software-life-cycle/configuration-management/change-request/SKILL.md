---
name: change-request
description: Forms and keeps the change request, the recorded proposal of a change to a configuration item or an accepted output, such as a request for change or an engineering change proposal - what it holds, its states from submitted through evaluated, approved and verified to closed, how it is checked, and a typical form of it. Use when a change to code, a requirement, a design, a plan, an agreement or a controlled document is proposed, filed, evaluated, approved, rejected, deferred, verified or closed as a change request; when a merge request or a pull request is opened, described, updated or merged; when what a change request must hold or its state is in question. Not for asking to modify software in use, reporting a problem or asking to accept an item that departs from its requirements, nor for evaluating, deciding or making the change.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Change request

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the change request - "the request" below: a proposed change of an item or an accepted output, from its reason to its entry into a baseline.

## Purpose

It takes the form, the system and the procedure the project keeps its changes in, often those of its problems and service requests: an issue or an entry of a register, or a merge request, also called a pull request, whose description and review hold it.
Whoever decides weighs by it whether the change is worth it, a reviewer sees what to look at, whoever relies on the item what to do, later readers why it was changed.
It serves the outcome changes managed.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| a change is offered for review and merge by a merge request | `references/merge-requests.md` |
| you describe a merge request and the project sets no form of its own | `references/merge-request-example.md` |
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a request | `references/elements.md` |
| the work itself evaluates, approves, verifies, merges, returns, rejects or closes a request, or changes one already approved | `references/states.md` |
| a change in the request reaches another document, or a change elsewhere reaches the request | `references/relations.md` |
| you form a request that is no merge request and the project sets no form of its own | `references/example.md` |

## Form

Fill in the form the project sets, such as a template of its host. Elsewhere use these parts and no others; a small change needs a few lines and no headings.

| Part | Holds |
|---|---|
| Title, with the fields of the tracker | what holds once the change is in; the item it answers |
| Problem | what is wrong or missing, when, and, if known, what it costs whom; without a problem, the purpose |
| Changes, a line each | what becomes different for a user or another part; what others have to do; in a request written before the work, each item with its version, and what has to stay |
| Decisions, in a merge request | each choice a reviewer would ask about, with what settled it |
| Checks | by what one sees that it works; once made, what passed, and what was not checked |
| Evaluation, Decision, Done, in a request kept apart, each once it is there | effort and risk, by whose estimate; who decided what, when; where the change was made, what release carries it |

- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the request by the tasks of `configuration-management`; the rules below add what it takes to write the request well.

- Look first for an open request of the same change; name those it has to wait for or collides with.
- Title it by the result, such as "Accept a booking that crosses midnight", not by the work.
- Tell the problem without the solution, so that whoever decides can see another way.
- You should make a request of each change that can be reviewed, decided and taken back by itself.
- Among the items, think of those easily forgotten: tests, documents, stored data, and programs that use a changed interface.
- Where going back to the former version does not undo it, such as after a conversion of data, say so and what one does instead.
- Take into the evaluation what happens if nothing is changed.
- Enter an approval only where the party that decides has given it, with its name; your own view is a recommendation.
- Give a rejection the reason that counted, and a deferral what it waits for; tell the requester.
- Where the change made departs from the one approved, tell whoever decided before it goes on.
- Where it corrects a vulnerability not yet public, keep the change, its title and its tests out of public view until the corrected version is out or follows at once.
- Where it changes an output that has to conform to another, such as a requirement, you should show that it still does.

Where you change a request not yet approved:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change what an approved request asks for by the transition Rework of `references/states.md`.

Where you judge a request made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; the title may name what the rest explains.
2. Take out what its readers cannot use: a person who has no part in it, a list of the files or the commits a merge request shows by itself, a story of the past beyond the few words a rule needs as its reason.
3. See that whoever decides can do so without asking the requester.
4. See that somebody without a part in it can tell by Checks whether it is done.
5. Hold the text against the change as it now is, and the state against what was decided and done.
6. Find the request under its identifier where the project keeps them.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the request; what the user has to know of that goes into the reply.
