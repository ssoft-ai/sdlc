---
name: information-security-plan
description: Forms and keeps the information security plan - what a project protects and from what, who may reach which data and systems, how access, secrets, personal data and suppliers are handled, how misuse is noticed and what is done then -, also called a security policy, a security concept or a data protection concept, what it holds, its states, how it is checked, and an example. Use when a project or a service is to say how it keeps its data and systems secure; when the rules on access, secrets or personal data are set or changed; when a customer asks how their data is protected. Not for finding a vulnerability in code, nor for the report of an incident.
metadata:
  sdlc-refines: information-management
  sdlc-level: work-product
---

# Information security plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `information-management` for its work product, the information security plan - "the plan" below: how a project or a service protects its information and the systems that hold it.

## Purpose

It takes the form the project keeps its rules in, such as a page, and may hold the policy on information security.
By it people know what they may do with the information and whom to call, and its owners how it is protected.
It serves the outcome information available, to those authorized and to them only.

## Before the work

1. Where the rules of `information-management` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review a plan | `references/elements.md` |
| the work itself puts a plan in force, drops, replaces or ends one, or changes one in force | `references/states.md` |
| a change in the plan reaches another document, or a change elsewhere reaches the plan | `references/relations.md` |
| you form a plan and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a few lines below it | the service; from when the plan holds, once decided, and until then that it is proposed; who answers for it; what others protect, by which agreement |
| What we hold, a table | for each kind of information: where it lies, logs, copies and backups included; who may reach it, and for what; when it is deleted |
| What could happen, a table | for each danger, the gravest first: what prevents it or shows it; in effect, or from when; who keeps it up |
| What we keep to | how an access is given and ended; where secrets lie; what a change goes through; who may allow a departure; who looks at all this again, and when |
| When something happens | whom one tells, and how; what is done first; who tells those affected; where outsiders report a weakness |

- In the answer to a question, or where only a part is asked for, such as the handling of secrets, give only that.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the plan by the tasks of `information-management`; the rules below add what it takes to write the plan well.

- Begin with what the loss or disclosure of the information would do, not with the measures; you should propose not to hold what nobody needs.
- State as present what you saw in the system or its settings, or what those who run it say is in effect, and tell the user which of it you could not check; state the rest as planned, and name each gap to the user.
- Give each person and program an account of its own, for no more than its work needs; where somebody leaves, have it ended the same day and the secrets they could read exchanged.
- Write where a secret lies, never the secret; have one that reached a repository, a log or a chat exchanged, not only deleted.
- You should have a password changed when somebody else may know it, not by the calendar.
- Plan a backup that no account with access to the original can delete, and a trial of restoring it.
- You should keep real data of persons out of tests and off the machines of the team.
- Write a rule so that people can keep to it in their daily work; otherwise they get around it.
- Have an incident told at once, also when in doubt, without blame, and the logs saved before anything is cleaned up.
- Take a duty under a law only from the request, the requirements or the records, and ask the user what they leave open.
- Put what would help an attacker where fewer can read it, and refer to it.
- Where telling a gap would help somebody use it, leave it out of what goes outside, and tell the user.
- Where the receiver has asked about that very protection, say that it is missing and, once settled, from when it is there; leave out only what shows the way in, such as the name of an account that is still open.

Where you change a plan not yet in force:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into it, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change a plan in force by the transition Revise of `references/states.md`.

Where you judge a plan made by somebody else:

- Say first whether it can be used as it is, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell it: whoever asked has it before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a table may name what a rule sets.
2. Take out what its readers cannot use: a person who has no part in it, an amount they do not decide on, a story of the past beyond the few words a rule needs as its reason.
3. Follow a piece of information, such as the name of a guest, until it is deleted: each place it passes stands in the plan.
4. See that each danger has a measure and somebody able to keep it up, or a decision to accept it that says what can happen then.
5. Hold the open accounts against the people and programs that need them, and name the others to the user.
6. Hold the plan against the agreements, the rules of the organization and the requirements it answers.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the plan; what the user has to know of that goes into the reply.
