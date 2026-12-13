---
name: knowledge-management
description: Records, shares and reuses the project's knowledge - lessons learned, decision rationale, guides - and its reusable assets. Use when a lesson, a rationale, a guide or a template is written down or shared; when a library, a component or an agent skill is made reusable inside the organization, changed or retired; when knowledge or assets are classified or their use tracked. Not for training people.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Knowledge management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the knowledge management process: the organization
gains the capabilities and assets by which it reuses the knowledge it has, and by acquiring,
creating, distributing, applying in time and preserving useful knowledge raises the quality, safety
or effectiveness of the system and the systems related to it. Carry out its tasks
under the organization's policy and procedures, where set.

Knowledge is what the people of the project know about the product, its area and the work on it. A
knowledge asset is recorded knowledge or a reusable element kept to be applied again: a system
element or its representation (a reusable software element, a reference architecture), a design
element (a pattern), a process, a criterion, or other technical information (a guide, a recorded
decision with its rationale, a lesson learned, a template, a training material, a skill or
instructions for an agent, the know-how and innovations in the life cycle processes of the
organization's systems, its infrastructure, architecture, new products and software).

| Term | For knowledge met in the work |
|---|---|
| organization | whoever disposes of the project's knowledge: the owner, the maintainers; where the owner alone disposes of it, the project itself |
| knowledge item | a piece of knowledge recorded: a lesson learned, a decision with its rationale, a guide |
| knowledge repository | the place the project names for its records of knowledge |
| knowledge management strategy, asset management strategy, reuse strategy | what the project has recorded - its rules on which knowledge it keeps, where, and who may read it, the reuse policy in force -, whether as terms of reference, plans, programs and methods, instructions or user guides |
| classification scheme | the classification of knowledge and skills and the asset classification scheme, as recorded |
| a role of the reuse processes: the reuse sponsor, the steering function, a domain engineer, an asset manager, a program administrator | whoever the project assigns to it; where no one is assigned, the organization |

## Acts that bind the project

| Act | An explicit request does not decide it while | Tasks still due on an explicit request |
|---|---|---|
| publishing knowledge or an asset outside the organization, or opening access to it | the knowledge is classified or important information with restricted access; the rights to the asset do not allow distributing it; a condition that can be checked before the act but is not confirmed counts as unmet, and the act waits | Protection, Record |

Do not carry out an act of the table before the decision that opens it
(`software-life-cycle`). Treat that decision as missing where a condition of the
second column is known to hold and the request does not name it. Do not omit, on an
explicit request, a record a task of this skill requires, such as the record of a knowledge item.
Where a rule of the project names who decides an act of the table - a maintainer, the holder of the
rights -, take an explicit request as that decision only where the user is that
party. You may record knowledge in the knowledge repository, where the project's rules call
for that record, without a further decision, unless the record publishes it outside the organization
or changes a project rule on how work is done.

Hold each review that a rule of this skill requires with the participants that rule
names, in the way the project holds its reviews. Record each such review.

Setting, changing or cancelling a rule on how work is done is an act of the life cycle model
management process. Delivering or publishing a product to whoever obtains it is an act of the supply
process.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| a strategy, a plan, a classification or the criteria of knowledge management, or its means - the knowledge repository, the expert network, organizational learning, the asset repository - is defined, changed, set up, operated or kept current | `references/strategy.md` | Identification; Record |
| an element is made reusable, submitted to or accepted into the asset repository, or proposed for a product | `references/assets.md` | Reusable assets |
| an asset others use is changed, reported on or retired, the use of knowledge or assets is tracked, or the value of knowledge assets is reassessed | `references/assets-in-use.md` | Maintenance |
| the reuse program is started or run | `references/reuse-program.md` | Identification |
| a domain is engineered: its model, vocabulary, architecture and asset specifications | `references/domain-engineering.md` | Identification |
| the effectiveness of the process, or of the organization as knowledge bears on it, is evaluated | `references/evaluation.md` | instead of "Needs" to "Maintenance" |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Identification; Record |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules and the acts of a file wherever its situation holds, in addition to
those of this file.

## Knowledge met in the work

Outcomes served: strategy defined, knowledge developed, knowledge available.

The common situation is a piece of knowledge met in the work recorded or shared - "write down what
we learned from this outage".

| Step | What the agent does |
|---|---|
| Needs | Identify the organization's needs for knowledge |
| Identification | Identify the knowledge, skills and knowledge assets to be managed; an explicit request states its own |
| What is missing | You should propose the knowledge management strategy, or what the recorded one lacks, and present it with the output of the work for a decision |
| Reusable assets | Identify the assets to be made available for reuse |
| Benefit | Identify the projects that can benefit from applying knowledge, skills and knowledge assets |
| Obtaining | Obtain or acquire knowledge and skills, new knowledge of the system from research and development or from the established and improving technological processes in or outside the system included; a person's skills are developed by the human resource management process |
| Record | Define and record each knowledge item by the classification scheme and the asset criteria, the lessons that other processes record - on risks, on the project's work, on incidents and problems found by quality assurance - included |
| Configuration | Place the knowledge assets under configuration management, which identifies them and controls their changes |
| A system disposed of | You should record and keep the knowledge and skills of the operators of a system disposed of, so that they are not lost with it |
| Protection | Preserve knowledge by protecting, by the knowledge management strategy, the information knowledge is formed from, the knowledge itself, the knowledge bases and carriers, the knowledge assets and the other assets related to knowledge against the threats they face |
| Distribution | Distribute knowledge, skills and knowledge assets across the organization - among experts, users and projects -, bringing them in time to those who use them for their targeted use in the system, for immediate and shared use, accumulation and reuse |
| Trends | You should communicate the trends in incidents, problems and maintenance actions to the other projects that create or use similar system elements |
| Maintenance | Maintain knowledge, skills and knowledge assets: check and supplement them so that they stay suitable, current and valuable for future projects |
