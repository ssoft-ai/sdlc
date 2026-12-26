---
name: infrastructure-management
description: Provides what a project's work is done with and keeps it in order - environments, build servers, pipelines, repositories, the tracker, tools, agents, accounts, hardware -, with the access to it and its backup. Use when such a thing is set up, changed, moved to another platform, repaired, renewed or switched off; when someone needs access to it or is to lose it; when something is to be backed up, or a backup is tried or restored; when it is asked which tools, services, devices or accounts the project has; when what the work is done with is too slow, too small, unreliable or a risk. Not for building, installing, running or retiring the product itself, for obtaining a tool from someone else or accepting its licence, nor for deciding which checks a change must pass.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Infrastructure management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the infrastructure management process: the projects have, throughout the life cycle, the infrastructure and the services that their work and the goals of the organization need.
Follow the organization's policy and procedures for this process, where the organization has set them.

| Term | Meaning |
|---|---|
| organization | whoever disposes of the infrastructure, such as the owner or the maintainers |
| infrastructure | what the work on the product is done with, and not the product, such as the environments for its development, operation or maintenance, the pipeline, the repositories, the tracking system, tools, agents, services, hardware, methods and standards |
| element | a part of the infrastructure provided by itself, such as a build server, a tool or an account of a service; an environment you prepare for your own task and that ends with it is none |
| change of an element | the element gets a new version or another configuration; what keeps it within its recorded configuration is servicing |

Leave these to another process:

| Act | Process |
|---|---|
| a rule on quality is set, such as which checks a change has to pass; the check itself is built into the pipeline here | quality management |
| a tool or a service is obtained from outside, paid or free, or a licence or terms of service are accepted or closed | acquisition |
| a person gets or loses the role an access serves | human resource management |
| it is decided who may read or change which information | information management |
| the cause of a failure is sought | quality assurance |
| what a withdrawn element leaves is archived or deleted, such as its data, accounts and credentials | disposal |
| the product is installed, or kept running for its users | transition; operation |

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
| the infrastructure is planned as a whole, such as for a new project, or is created or changed as a project of its own, or it is settled how it is to develop | `references/planning.md` | Need |
| something is to be backed up, or a backup is made, tried or restored | `references/backup.md` | Requirements; for a backup at hand, a task of its own |
| an element is hardware, or a place where people work | `references/hardware.md` | Requirements; any step of `references/servicing.md` |
| an element in service is out of order, or is to be serviced, renewed or repaired, such as a build server that is down or a certificate that expires | `references/servicing.md` | none: a task of its own |
| it is asked how well the infrastructure serves the work, or it is too slow, too small, unreliable or a risk | `references/evaluation.md` | none: a task of its own |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Setting up or changing an element

Outcomes served: requirements defined, elements specified, elements obtained, elements implemented.

Carry out these steps where an element is set up or changed.
You may leave out a step whose result the project already holds or whose subject the work does not touch.
Where only the infrastructure description or the asset register is to be drawn up or corrected, the steps on them are enough.

| Step | What the agent does |
|---|---|
| Need | Find out which processes and people are to work with the element, and what they need of it; an explicit request states its own |
| At hand already | Look first whether something the project has meets the need, as it is or changed |
| Requirements | Record in the infrastructure requirements what the element is to support, which procedures, standards, environments, tools and techniques this takes, and what the element takes from the product and gives to it |
| What they cover | Cover in them, as far as they bear on the element, matters such as security, throughput and data exchange, backup and recovery, remote access, the workplace and its equipment, the support of its users and its servicing |
| Run by others | You should cover in them also the security of what others run for the project, such as a hosted service |
| Acceptance | Record with them how it will be shown that the element meets them |
| Project's requirements | Where the element calls for a change of the project's requirements, propose that change for decision |
| Demands on the product | Pass what the infrastructure demands of the product, such as of its functions, its operation, the work on it or the exchange between the two, to the system/software requirements definition process as a change request |
| Specification | Name each element needed, such as a tool, a service, hardware or a standard, with the configuration planned for it |
| Selection | Select the elements that meet the requirements, and check this for each before it is obtained |
| Suitability | You should evaluate whether a software tool suits its purpose before the work relies on it, also one the project has built |
| Obtaining | Build the element, or have it obtained, so that it meets its requirements and those of the product that bear on it |
| Proof before use | Where a requirement or a rule asks for it, have the element certified or qualified by tests before it is used |
| Tools that make the product | You should have a tool the product is made with, such as a compiler or a code generator, approved and placed under configuration management |
| Configuration management | Determine which elements, this one included, the configuration management process manages, and to what degree |
| Way back | You should keep a way back to the state before until the element has proved itself, where others work with it |
| Assembly | Fit the element into the environment, so that the whole supports the work done with it |
| Documentation | Write or correct what someone needs to install, start, configure and use the element, with what is special to it |
| Description | Enter the element in the infrastructure description: what it does, where it ends, how it works with the other elements and with the product, and what it is used for |
| Into service | Put the element into service once it is shown to meet its requirements, and by the time the work that needs it begins |
| Handover | Tell those who are to work with the element that it is there, and record this as the delivery record |
| Asset register | You should enter the element in the asset register, the list of the project's tools, services, devices and accounts |
| Support | Help those who work with the infrastructure, such as with a question or where it fails them |

## Access rights

Outcomes served: requirements defined, infrastructure maintained.

Carry out these steps, and not those above, where someone or something, such as a person, an agent or a tool, is to get or to lose access.
Where someone is added to or removed from those a rule lets through, such as those who may approve a change, treat this as a change of access and not of the rule.

| Step | What the agent does |
|---|---|
| Need | Find out what the access is for |
| Extent | Give no more access than that needs |
| Information | Where the access opens information, take the decision on it from the information management process |
| Own access | You should give each person, agent or tool an access of its own rather than one they share |
| Role ended | Where someone leaves a role, withdraw every access that went with it |
| Shared credentials | Have the credentials changed that someone who loses access still knows |

## Withdrawing an element

Outcomes served: infrastructure maintained.

Carry out these steps where an element is switched off, given up or replaced.
Where another element takes its place, set that one up first by the section above for it.

| Step | What the agent does |
|---|---|
| Still in use | Find out which processes and people still work with the element, and what they need of it |
| Substitute | Tell them from when it is gone, and what serves them instead |
| End | Take the element out of service once nobody relies on it any more |
| What names it | Bring in line what names the element, such as the infrastructure requirements, the infrastructure plan, the infrastructure description, the documentation, the asset register and what the configuration management process manages |
