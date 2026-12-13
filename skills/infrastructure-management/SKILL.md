---
name: infrastructure-management
description: Provides the means the project's work is done with - environments, tools, CI, repositories, the tracker, agents, access rights, backup, hardware. Use when one is set up, changed, serviced or retired; when it falls short of the work or its reliability is assessed; when backup or the asset register is settled. Not for the product built with them, nor for choosing the checks changes must pass.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Infrastructure management

This skill refines `software-life-cycle` for the infrastructure management process: the project is
provided with the infrastructure and services that support the goals of the organization and the
project throughout the life cycle. The agent shall carry out its tasks under the organization's
policy and procedures, where set.

The infrastructure is the means the work on the product is done with, not the product: the
environments for development, build, operation and maintenance, tools, the automated build and
verification system, the stores of code and of off-the-shelf products, the tracking system, the
agents doing the work, access rights, backup, services, hardware, methods, techniques and standards.
The organization is whoever disposes of these means: the owner, the maintainers.

An element of the shared infrastructure is one others use, such as the automated build and
verification system, the rules that guard a baseline or a shared environment. Setting, changing or
cancelling a rule on quality is an act of the quality management process. Setting up the check that
rule needs in the automated build and verification system changes an element of the shared
infrastructure, an act of the table. The agent shall treat an environment it prepares for its own
task alone, one that does not outlive the task, as no act of the table of acts.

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

## Acts that bind the project

| Act | An explicit request does not decide it while | Tasks still due on an explicit request |
|---|---|---|
| acquiring an infrastructure element; putting into service or changing an element of the shared infrastructure | the element is known not to meet an infrastructure requirement, or the change is known to deprive a process running on the infrastructure of what it needs | Requirements to Support; Strategy of `references/strategy.md`; Requirements analysis, Assignment, Design, Interfaces, Configuration management library, Infrastructure record and Backup record of `references/planning.md`; Occupational safety and Spares of `references/hardware.md` |
| withdrawing an element of the shared infrastructure | the withdrawal is known to deprive a process running on the infrastructure of what it needs; the data are not archived or will not be accessible under the contract requirements; the users are not notified; other systems still depend on the one being withdrawn; the retention period of records under the organization's policy, an agreement or the legislation has not expired | Requirements: which processes still use the element and what they need of it; Requirement change; Configuration management; Documentation; Description; Asset register; Strategy of `references/strategy.md` |
| granting or revoking access rights to a system | the access is known not to meet an infrastructure requirement; the change is known to deprive a process running on the infrastructure of what it needs; the receiver is not authorized for information with a restriction | Requirements: what the process that the access serves needs of it |

The agent shall not carry out an act of the table before the decision that opens it
(`software-life-cycle`). The agent shall treat that decision as missing where a condition of the
second column is known to hold and the request does not name it. The agent shall not omit, on an
explicit request, a record a task of this skill requires, such as the delivery record. Where a rule
of the project names who decides an act of the table - an administrator of the infrastructure, the
owner of a shared service -, the agent shall take an explicit request as that decision only where
the user is that party. The agent shall treat granting or revoking a person's access as the act on
access rights, also where a rule that guards a baseline checks that access. The agent shall treat
changing such a rule as a change of an element of the shared infrastructure. For granting or
revoking access rights, the agent shall carry out only the tasks the table names for that act.
Assigning the person to the role the access serves is an act of the human resource management
process. The agent shall treat servicing that keeps an element within its recorded configuration as
no change of the element. The agent shall treat a new version or a new configuration as a change of
the element. Deleting or destroying what a withdrawn element leaves - its data, accounts and
credentials - is an act of the disposal process. Archiving them is a task of the disposal process.
Closing the licence of an element obtained from outside is an act of the acquisition process.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| an element other than access rights is set up, changed or withdrawn, or the infrastructure is planned, and the project has recorded no infrastructure strategy; or the strategy is set or changed | `references/strategy.md` | Requirements |
| the infrastructure is planned as a whole, or created, changed or developed as a project of its own - a move to another build system -; the configuration management library or backup is set up | `references/planning.md` | Requirements |
| hardware, workplaces or equipment the organization provides are set up, serviced or repaired - a self-hosted build server | `references/hardware.md` | Requirements; servicing, as `references/servicing.md` enters it |
| the infrastructure in service is evaluated - its reliability and effectiveness included -, or falls short of what the work needs | `references/evaluation.md` | instead of Requirements to Support |
| an element in service is serviced or repaired within its recorded configuration - a defect corrected, a certificate renewed | `references/servicing.md` | instead of Requirements to Support |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

The agent shall apply the rules and the acts of a file wherever its situation holds, in addition to
those of this file.

## Setting up an infrastructure element

Outcomes served: every outcome of `references/process.md`.

The common situation is an infrastructure element set up, added or changed - "add a build cache to
the pipeline".

| Step | What the agent does |
|---|---|
| Requirements | shall define and record, under the infrastructure strategy in force or, where none is recorded, the strategy proposed, the project's infrastructure requirements: the processes the infrastructure supports, the procedures, standards, environments, tools and techniques it needs to support them, what it takes from and gives to the system it serves, and how the acceptance of an element is shown; an explicit request states its own |
| Requirement change | shall propose for decision a change of the project's requirements where a change or an improvement of the infrastructure calls for it |
| Scope | should cover in them, where the project's processes need it, security, throughput and data exchange, backup and recovery by `references/planning.md`, remote access, workspace and equipment, user support and technical servicing |
| What is missing | should propose what a recorded infrastructure strategy lacks, and present it with the output of the work for decision |
| Constraints on the system | shall pass the requirements and design constraints the infrastructure places on the system - functional, operational, process -, and the requirements on their interaction, to the system/software requirements definition process as a change request, which that process decides, where the infrastructure sets any |
| Specification | shall identify and specify the infrastructure elements: tools, software, hardware, services and standards |
| Selection | shall select the elements that meet the project's requirements |
| Fit | shall analyse, for each element selected, whether it meets the project's requirements before it is obtained |
| Obtaining | shall obtain each element - developed by the project or acquired - so that it meets the infrastructure requirements and the requirements on the system that bear on it |
| From outside | should acquire an element obtained from outside, a freely distributed tool or service included, by the acquisition process, its selection and the analysis of its fit included |
| Suitability | should evaluate a software tool of the infrastructure for suitability for its purpose before it is used, whether developed by the project or obtained from outside |
| Product tools | should in addition have a tool the product is created with - a compiler, a build tool, an analyser, a code generator - approved and placed under configuration management |
| Qualification | shall have an element certified or qualified by testing before it is used, where a requirement or a rule of the project calls for it |
| Configuration management | shall determine which infrastructure elements, the one set up included, the configuration management process manages, and to what degree |
| Integration | shall assemble the elements and integrate them into an environment that supports the processes effectively |
| Documentation | shall develop or update the working documentation of the element, the instructions special to it included |
| Description | shall record the element in the description of the infrastructure, establishing the description where the project keeps none: its elements - software, hardware and services -, their functions and boundaries, how they interact with each other and with the system, and how they are used |
| Putting into service | shall put the elements into service by the time the process using them starts |
| Delivery record | shall record the delivery of the elements to those who use them as the delivery record, in the place the project keeps it |
| Asset register | should keep an asset register of the hardware resources and software assets - a list of the project's tools, services and accounts -, to track the elements |
| Support | shall support those who work with the infrastructure |
