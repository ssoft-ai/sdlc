---
name: knowledge-management
description: Keeps what a project or an organization has learned so that others find it and use it - lessons learned, know-how, guides, patterns, templates - and makes parts of the work reusable, such as a library, a component or an agent skill. Use when something learned is to be written down, shared, found again, corrected or cleared out; when someone leaves who alone knows something; when an element is made reusable by other projects, offered to them, changed or retired; when a shared library, a knowledge base or a reuse program is set up or looked at. Not for training people, for the documents of a product, for a decision and its reasons, or for changing a rule on how work is done.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Knowledge management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the knowledge management process: what people have learned and made is kept, reaches those who can use it, and makes the systems and the work better.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| organization | whoever disposes of the knowledge, such as the owner or the maintainers; for a project that stands by itself, the project |
| knowledge | what people know of the product, its field and the work on it, their skills included |
| knowledge asset | knowledge in a form that can be used again, such as a record of a lesson, a guide, a pattern, a template, a reusable element or instructions for an agent |
| reusable asset | a knowledge asset that others take into their products, such as a library or a design |

Leave these to another process:

| Act | Process |
|---|---|
| a person learns a skill | human resource management |
| a decision is made and recorded with its reasons | decision management |
| a rule on how work is done is changed because of a lesson | life cycle model management |
| the documents of a product are written and kept | information management |

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| it is settled how knowledge or assets are kept, sorted, protected and found, or a knowledge base, a store of assets or a network of experts is set up, run or put in order | `references/strategy.md` | none: a task of its own |
| an element is made reusable, taken into the store of assets, or proposed for a product | `references/assets.md` | Reusable asset |
| an asset others use has a problem, is changed or retired, or the use or the worth of knowledge and assets is looked at | `references/assets-in-use.md` | Upkeep |
| reuse is introduced or steered across projects as a program | `references/reuse-program.md` | none: a task of its own |
| a family of similar systems is analysed for what they have in common | `references/domain-engineering.md` | none: a task of its own |
| it is evaluated what knowledge management brings | `references/evaluation.md` | none: a task of its own |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | What to keep |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Keeping what was learned

Outcomes served: knowledge developed, knowledge available.

Carry out these steps where something learned is to be kept, shared or put in order.
You may leave out a step whose subject the work at hand does not touch.

| Step | What the agent does |
|---|---|
| Need | Find out who needs the knowledge, and for what |
| What to keep | Identify what is worth keeping, by whether someone would do something differently for knowing it |
| Sources | Take in also what other processes have recorded, such as the lessons of a project, of a risk, of an incident or of a problem |
| At hand already | Look first for a record of the same matter, and correct or extend that one rather than add another |
| Obtaining | Where the knowledge is not there yet, obtain it, such as by a trial, from someone who knows or from outside |
| Checked | Tell what was seen to be so from what is only supposed |
| Record | Record the knowledge so that someone who was not there can apply it |
| Classification | Sort and judge the record by the classification and the criteria the organization has set |
| Place | Put the record where those who need it look or come past at the moment they need it |
| Beneficiaries | Identify which other projects can benefit from it |
| Distribution | Make it known in time to those who can use it, experts, users and projects included |
| Trends | You should tell the projects with similar systems of trends in incidents, problems and maintenance |
| Reusable asset | Identify what others could take as it is |
| Control | Place the knowledge assets under configuration management |
| Protection | Protect the knowledge, what it was made from and what it is kept on against the threats they face |
| Known to one person | You should have recorded what someone alone knows before they leave or before the system they work on is withdrawn |
| Upkeep | Check at set occasions that what is kept still holds, and correct, extend or remove it |
| Knowledge lost | Where knowledge is lost or not found again and again, you should propose what the way of keeping it lacks |
