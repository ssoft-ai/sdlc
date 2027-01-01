---
name: service-requirements
description: Forms and keeps the service requirements - what someone who needs a service asks of it, that is what it has to do, for whom, when and how well, what each side does for it, how one reaches each other, what is reported and how its quality is checked -, such as what a company demands of hosting, of support, of a mail or a night phone service, or of another team that is to run something for it, what they hold, their states, how they are checked, and an example. Use when a service is wanted, or has been used for years without anyone having written down what it has to do; when it is asked what to demand of a provider before offers are asked for, compared or agreed; when such demands are numbered, agreed, changed or dropped. Not for the levels a provider promises or has agreed to, for the letter that asks for offers, for what a program or a device has to do, for how the provider runs the service inside, nor for what users wish of a product.
metadata:
  sdlc-refines: requirements-definition
  sdlc-level: work-product
---

# Service requirements

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `requirements-definition` for its work product, the service requirements - "the requirements" below: what a service has to do and how well, before a provider is bound to it.

## Purpose

They take the form the project keeps its requirements in.
By them one agrees on what to ask for, providers offer, and later one sees whether the service is what was wanted.
They serve the outcomes requirements defined and requirements analysed.

## Before the work

1. Where the rules of `requirements-definition` are not in the conversation, load that skill first.
2. Before your first edit or judgement, decide for each file below whether its condition holds, and write the decisions in a message to the user, not the final one: a line for each file with yes or no and the reason.
3. Read each file with yes before that edit or judgement, and apply its rules in addition to those of this file.
4. Where a condition comes to hold later, or a rule refers to a file, read it before going on.

| Condition | File |
|---|---|
| an agreement, a standard or the user asks for an element the form below does not hold, or you review requirements | `references/elements.md` |
| the work itself agrees, replaces, drops or ends requirements, makes an exception, or changes some already agreed | `references/states.md` |
| a change in the requirements reaches another document, or a change elsewhere reaches the requirements | `references/relations.md` |
| you form requirements and the project sets no form of its own | `references/example.md` |

## Form

Use these parts and no others, unless the project sets another form.

| Part | Holds |
|---|---|
| Title, with a line below it | the service, for whom, from when; the version, with who agreed, or that it is a draft |
| Opening, a few lines | who relies on the service, and what happens without it; what a provider could expect and does not belong to it; how much is to be expected, usually and at the most, by which count |
| Requirements, a table | for each: its identifier; what comes out, with its figure; must or should; how it is shown met. Hours, failures, data, contact, reports, the start and the leaving are rows too |
| What we do for it | what the provider gets from those who ask or from others, by when |

- For a service bought on published terms, a short table is enough; where only a part is asked for, such as the hours of support, give that alone.
- Give a reason only where it helps a provider to meet the requirement.
- Write only what you were given or what follows from it.
- Deal with what is missing by "What the reader of an output needs" in `software-life-cycle`: propose what is still to be decided, never what happened, what was said or why somebody decided.
- Leave out a part or a column that would stay empty, and do not write that there is nothing.

## Work

Do the work on the requirements by the workflow of `requirements-definition`; the rules below add what it takes to write the requirements well.

- Ask those who rely on the service what happens when it is late, wrong or gone, and how long they can bear it.
- Say what has to come out and leave the way to the provider, without naming a product; where you have to settle the way, say why.
- Take load and times from what was counted, mark a guess as one, and give how much comes at once.
- Say how a figure is counted and over which time; for a time give a share and a limit for the rest, such as "9 of 10 within 20 seconds, each within a minute", not an average.
- Call must only what you would turn a provider down for.
- Weigh what a must costs against the harm it prevents; you should have a dear one offered at a price of its own.
- Split a requirement of which a half could be met.
- Settle before the start how one leaves: notice, data, accesses, and what the next provider gets.
- Where the service is in use already, do not copy what the provider does today: ask what is missing and what nobody needs.
- Where something is open when offers are asked for, say in its row what to assume, so that all offer the same.
- Where the provider agrees to its own terms only, hold them against the requirements, and put each gap to whoever decides.
- Where the project is the provider, form the requirements with those who will use the service, and mark whose each one is.
- Keep the identifier in the request, offer, agreement, reports and your answers, and never use it for another.

Where you change requirements not yet agreed:

- Put what is new where the old stood, and take the old out.
- Go through the whole text for what no longer holds because of it, the promises, the figures and the days included, and correct it.
- Write no list of changes into them, unless the project keeps one there; tell the user in the reply what changed and what follows from it.

Change agreed ones by the transition Revise of `references/states.md`.

Where you judge requirements made by somebody else:

- Say first whether they can be used as they are, and what has to change before that.
- Give each point once: what is wrong, what comes of it and what to put in its place, the gravest first; leave out what changes nothing in the verdict.
- Do not retell them: whoever asked has them before them.

## Checks

1. For each day, limit, duty and reason, search the text for a second place that states it, and cut that place down to a pointer or take it out; a way of showing may name a figure.
2. Take out what a provider cannot use: a person who has no part in it, what the service may cost, unless whoever pays wants it told, a story of the past beyond the few words a rule needs as its reason.
3. See that two people would agree on whether each requirement is met.
4. See that each part of the need has a requirement, each requirement serves the need, and none contradicts another or an agreement in force.
5. Go through a failure at the worst hour: the requirements say what happens, and each duty has somebody, on either side.
6. See that somebody could meet every must at a price those who pay can bear, or tell the user.
7. Take out every word on the text itself, such as what it was made from or what is not in it, unless its readers rely on it, such as on the state of the requirements; what the user has to know of that goes into the reply.
