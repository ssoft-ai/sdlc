---
name: infrastructure-management
description: Provides the means the project's work is done with - environments, tools, CI, repositories, the tracker, agents, access rights, backup, hardware. Use when one is set up, changed, serviced or retired; when it falls short of the work or its reliability is assessed; when backup or the asset register is settled. Not for the product built with them, nor for choosing the checks changes must pass.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Infrastructure management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the infrastructure management process: the project is
provided with the infrastructure and services that support the goals of the organization and the
project throughout the life cycle. Carry out its tasks under the organization's
policy and procedures, where set.

The infrastructure is the means the work on the product is done with, not the product: the
environments for development, build, operation and maintenance, tools, the automated build and
verification system, the stores of code and of off-the-shelf products, the tracking system, the
agents doing the work, access rights, backup, services, hardware, methods, techniques and standards.
The organization is whoever disposes of these means: the owner, the maintainers.

An element of the shared infrastructure is one others use, such as the automated build and verification system, the rules that guard a baseline or a shared environment.
Setting, changing or cancelling a rule on quality is an act of the quality management process.
Setting up the check that rule needs in the automated build and verification system changes an element of the shared infrastructure.
Treat an environment you prepare for your own task alone, one that does not outlive the task, as no element of the shared infrastructure.

| Term of the process | For an infrastructure element |
|---|---|
| infrastructure requirements | what the processes that will use the element need of it |
| specification | the element named with the configuration planned for it |
| development or acquisition | building the element in the project or taking it from a supplier |
| infrastructure strategy | what the project has recorded on how its environments, tools and services are created, changed and developed |
| working documentation | the instructions for installing, starting, configuring and operating the element, wherever the project keeps them: its guide for contributors, the element's own documentation |
| description of the infrastructure | what the project has recorded on its environments, tools and services and how they fit together |
| corrective action register | the problem reports or change requests in the tracking system that record the corrective actions taken on the infrastructure |
| delivery record | the record of the change that puts the element into service, with those who use it, in the place the project keeps its changes |

Assigning a person to the role that access to the infrastructure serves is an act of the human resource management process.
Treat servicing that keeps an element within its recorded configuration as no change of the element.
Treat a new version or a new configuration as a change of the element.
Deleting or destroying what a withdrawn element leaves - its data, accounts and credentials - is an act of the disposal process.
Archiving them is a task of the disposal process.
Closing the licence of an element obtained from outside is an act of the acquisition process.

Where an element of the shared infrastructure is withdrawn, carry out the steps Requirements, for which processes still use the element and what they need of it, Requirement change, Configuration management, Documentation, Description and Asset register, and Strategy of `references/strategy.md`.
Where access rights to a system are granted or revoked, carry out the step Requirements alone, for what the process the access serves needs of it.
Treat granting or revoking a person's access as a change of access rights, also where a rule that guards a baseline checks that access.

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file, or, for that situation, in place of the steps the table names after "instead of".

| Situation | File | Enters at |
|---|---|---|
| an element other than access rights is set up, changed or withdrawn, or the infrastructure is planned, and the project has recorded no infrastructure strategy; or the strategy is set or changed | `references/strategy.md` | Requirements |
| the infrastructure is planned as a whole, or created, changed or developed as a project of its own - a move to another build system -; the configuration management library or backup is set up | `references/planning.md` | Requirements |
| hardware, workplaces or equipment the organization provides are set up, serviced or repaired - a self-hosted build server | `references/hardware.md` | Requirements; servicing, as `references/servicing.md` enters it |
| the infrastructure in service is evaluated - its reliability and effectiveness included -, or falls short of what the work needs | `references/evaluation.md` | instead of Requirements to Support |
| an element in service is serviced or repaired within its recorded configuration - a defect corrected, a certificate renewed | `references/servicing.md` | instead of Requirements to Support |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Setting up an infrastructure element

Outcomes served: every outcome of `references/process.md`.

The common situation is an infrastructure element set up, added or changed - "add a build cache to
the pipeline".

| Step | What the agent does |
|---|---|
| Requirements | Define and record, under the infrastructure strategy in force or, where none is recorded, the strategy proposed, the project's infrastructure requirements: the processes the infrastructure supports, the procedures, standards, environments, tools and techniques it needs to support them, what it takes from and gives to the system it serves, and how the acceptance of an element is shown; an explicit request states its own |
| Requirement change | Propose for decision a change of the project's requirements where a change or an improvement of the infrastructure calls for it |
| Scope | Cover in them, where the project's processes need it, security, throughput and data exchange, backup and recovery by `references/planning.md`, remote access, workspace and equipment, user support and technical servicing |
| What is missing | You should propose what a recorded infrastructure strategy lacks, and present it with the output of the work for decision |
| Constraints on the system | Pass the requirements and design constraints the infrastructure places on the system - functional, operational, process -, and the requirements on their interaction, to the system/software requirements definition process as a change request, which that process decides, where the infrastructure sets any |
| Specification | Identify and specify the infrastructure elements: tools, software, hardware, services and standards |
| Selection | Select the elements that meet the project's requirements |
| Fit | Analyse, for each element selected, whether it meets the project's requirements before it is obtained |
| Obtaining | Obtain each element - developed by the project or acquired - so that it meets the infrastructure requirements and the requirements on the system that bear on it |
| From outside | You should acquire an element obtained from outside, a freely distributed tool or service included, by the acquisition process, its selection and the analysis of its fit included |
| Suitability | You should evaluate a software tool of the infrastructure for suitability for its purpose before it is used, whether developed by the project or obtained from outside |
| Product tools | You should in addition have a tool the product is created with - a compiler, a build tool, an analyser, a code generator - approved and placed under configuration management |
| Qualification | Have an element certified or qualified by testing before it is used, where a requirement or a rule of the project calls for it |
| Configuration management | Determine which infrastructure elements, the one set up included, the configuration management process manages, and to what degree |
| Integration | Assemble the elements and integrate them into an environment that supports the processes effectively |
| Documentation | Develop or update the working documentation of the element, the instructions special to it included |
| Description | Record the element in the description of the infrastructure, establishing the description where the project keeps none: its elements - software, hardware and services -, their functions and boundaries, how they interact with each other and with the system, and how they are used |
| Putting into service | Put the elements into service by the time the process using them starts |
| Delivery record | Record the delivery of the elements to those who use them as the delivery record, in the place the project keeps it |
| Asset register | You should keep an asset register of the hardware resources and software assets - a list of the project's tools, services and accounts -, to track the elements |
| Support | Support those who work with the infrastructure |
