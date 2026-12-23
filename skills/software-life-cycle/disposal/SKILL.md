---
name: disposal
description: Ends the existence of software or of an element of it for its intended use - plans the withdrawal, tells its users, shuts it down, archives, keeps, transfers or destroys it and its data, keeps it from being offered again, and returns its environment to an agreed state. Use when a service, a version, a component, a prototype or their data are to be retired, decommissioned, deleted for good, archived or transferred to another organization; when the support of a product ends or a release is withdrawn from distribution; when users move to a replacing system and the old one is to go. Not for stopping or restarting a running service, moving software in use to a new platform, installing the replacing system, setting up or changing a tool or an environment the work is done with, or archiving or disposing of the project's own documents and records, apart from those of a withdrawn element.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Disposal

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the disposal process: the existence of the system or of
a system element for its intended use is ended, the replaced or retired elements handled
appropriately and with due attention to the critical needs, such as the agreement, the
organization's policy, the environmental and legal norms the request, the requirements or the records state, and the requirements of safety and security.
The process ends the operation and the active support of the system or the element, deactivates,
dismantles and removes it, takes each unneeded product - a product of any stage, an unfinished one
included - to its final state, destroys, stores or reclaims the system, its elements and the waste
products in an environmentally sound way under the legislation the request, the requirements or the records state, the agreements, the organizational
constraints and the stakeholder requirements, keeps expired, disposable or inadequate elements from
returning to the supply, returns the environment to its original or an acceptable state and, where
required, keeps records supporting the health of the operators and the users, the safety of the
environment and the control of the disposal. Where a part of the system goes on in operation in a
modified form, the process handles the part removed, preserving the integrity of the organization's
operations. Carry out its tasks under the organization's policy and procedures, where set.

| Term | Meaning |
|---|---|
| withdrawn element | the system, or a system element, whose existence for its intended use the disposal ends, such as a service, an installed instance, a component, a version, a prototype or a data store |
| waste product | what the withdrawal leaves that no one is to use, such as data, logs, accounts, credentials, build artifacts and computing resources |
| disposition | what becomes of a withdrawn element or a waste product: reuse, recycling, repair, rebuilding, storage, transfer to another system or organization, or destruction; for software and data, storage is keeping them in an archive, and destruction is deletion beyond recovery |
| environment | what the withdrawn element ran in and acted on: the infrastructure that ran it, the systems it was connected to and the places its data were kept |
| disposal strategy | the approach to disposal the project records, such as what is archived and for how long |
| software retirement plan | the plan, also called a disposal plan, for ending the operation and the active support of the software by those who operate and maintain it |
| enabling system | a system or a service that supports disposal without becoming part of the system, such as the archive the records go to, a tool or a service that erases data, or the access to the environment of the withdrawn element |
| supply chain | the channels through which the software or its elements reach those who use or reuse them, such as a place of publication, a download page, a package registry or a store of images |
| operator | a person or an organization that performs the operations of the system, such as an on-call team |
| acquirer | the other party to the agreement under which the system or its services are provided; a party, not a process |
| customers | the acquirer and the users of the system or of its services; parties, not processes |

The decision to retire the software, an approved modification option that replaces an element, a
decision to end the support of the software or of a version, or a decision to end a prototype opens
the work of this skill on the element it withdraws.

Where the work would end the existence of the system or of an element of it for its intended use, or
would destroy data of the system or transfer them to another organization, at any stage, carry it
out by the tasks of this skill, whatever process found the need for it, such as the operation
process requesting the retirement or the maintenance process replacing an element.

Where the work would move software in use or its data to a new operational environment, or end the
support of an old environment the software is migrated from, carry it out only as work of the
maintenance process, not as a task of this skill.

Where the work would install a system replacing the withdrawn element in its operational
environment, make that installation only as work of the transition process, not as a task of this
skill.

Where obtaining an enabling system, or the withdrawal, would acquire an element of the
infrastructure, or put into service, change or withdraw an element of the infrastructure others use,
such as a shared database, a network rule or an account of a shared service, make that change as
work of this process and of the infrastructure management process.

Where the work would dispose of an information item the project keeps, such as a document or a
record of the project, make that disposal as work of this process and of the information management
process.

Where the work would withdraw a configuration item from a baseline or a release, make that act as
work of this process and of the configuration management process.

Where the work would delete data a model is built, tuned or tested from, make that deletion as work
of this process and of the AI data engineering process.

Where you wait for a decision before deleting such data, name with it the date by which a rule
binding them requires their deletion.

Where the work would end the distribution or the support of a product supplied under an agreement
or published, make that ending as work of this process and of the supply process.

Where the withdrawal ends the use of an element obtained under an agreement, such as a licensed
component or a subscribed service, make the closure of that agreement only as work of the
acquisition process, not as a task of this skill.

Where a change falls under rules above that send it to different processes, make it as work of
each of those processes.

Where an agreement covers the system, its services, its data or their retirement, carry out the
duties of disposal it sets, such as the protection of the data and the access to them for audit,
the parallel operation, the training and the notice to the users it requires. This rule governs
every rule of this skill that permits another option.

Where a step of this skill requires a record, keep it as the information management process has
the project keep its information items, in the place the project names for that record, or, where
the project names none, in a place you propose with the output of the work.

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
| the withdrawn element has users, or is operated or supported, such as a service in use, a version under support or a published release | `references/end-of-support.md` | Strategy; Shutdown; Archive |
| the withdrawn element has operators to withdraw | `references/operators.md` | Withdrawal |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Preparing for disposal

Outcomes served: constraints provided, enabling systems available, elements disposed.

| Step | What the agent does |
|---|---|
| Strategy | Where the project has recorded a disposal strategy that covers the withdrawn element, each of its elements, every waste product it leaves and the data related to it, follow it |
| New strategy | Where no recorded strategy covers them, or for each part a recorded strategy leaves uncovered, define and record the disposal strategy for the withdrawn element, each of its elements, every waste product it leaves and the data related to it - which data are destroyed, kept or transferred to another organization, since any of them can carry risks to security or privacy that call for careful disposal |
| Strategy inputs | Build the strategy on the retirement request or the customer request that asks for the disposal, the maintenance strategy, the product release strategy, the product release information, the system requirements and the user documentation, each where it exists |
| Missing parts | Add to a recorded strategy the other parts the disposal needs and it lacks, such as those "Strategy content" names |
| Strategy decision | Before you follow a strategy or a software retirement plan you defined, or a part you added to a recorded one, have it decided |
| Strategy content | You should define in the strategy how to transform the system, or keep it in a socially and physically acceptable state, without later adverse effects on the stakeholders, society and the environment; how to take into account health, safety, security and privacy in the disposal actions and in the long-term conditions of the materials and the information that result; and whether to transfer the system for future use in a modified or adapted form, its relocation included |
| Schedules | Where no software retirement plan holds them, you should define in the strategy the schedules, the actions and the resources to end the delivery of the services |
| Constraints | Identify and record the disposal constraints - what disposal requires of the system requirements, the architecture characteristics, the design properties and the implementation methods -, and use them as inputs to the requirements for the planned retirement actions |
| Constraint content | You should cover in the constraints the problems of disassembly, the enabling systems concerned included, the access to the storage locations and their suitability, and the levels of proficiency required |
| Constraints passed | Where the requirements, the architecture, the design or the implementation of the system, or of a system replacing it, are still to be defined or changed, pass the disposal constraints to the system/software requirements definition, architecture definition, design definition and implementation processes |
| Enabling systems | Identify and plan the enabling systems and services the disposal needs |
| Their requirements | Define the requirements for the enabling systems and for the interfaces with them |
| Infrastructure requirements | Pass the requirements of the enabling systems as infrastructure requirements to the infrastructure management process |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Their fitness | You should have the validation process confirm, by objective evidence, that an enabling system achieves its intended use |
| Retention | Before data or records are destroyed, transferred or stored, identify from the records the retention period a legal or contractual obligation or the organization's policy sets for them |
| No period recorded | Where the records state no retention period for data or records, keep them until the user states it or a decision names what becomes of them |
| Storage | Where a withdrawn element, a waste product or data are to be stored, define and record the facilities, the storage locations, the inspection criteria, such as a check that an archive can still be read, and the storage periods, none shorter than the retention period identified for what is stored |
| Supply chain | Define and record the preventive methods that keep the elements and the materials not to be offered again, reclaimed or used from returning to the supply chains, such as withdrawing a release from the place it is published in |

## Performing disposal

Outcomes served: elements disposed, environment restored, reports available.

| Step | What the agent does |
|---|---|
| Shutdown | Carry out the disposal strategy and the software retirement plan, where there is one, ending the operation of the withdrawn element to prepare it for its withdrawal from operation |
| Dependents | Take into account the interfaces with other systems, such as those that call the withdrawn element, feed it data or supply it with resources |
| Disconnection | Disconnect the withdrawn element by the instructions for its disassembly, where it has them, and by the legal requirements on health, safety, security and privacy the request, the requirements or the records state |
| Upgrade | Where the system, or a prototype in Concept or Development, is modified in a technological or functional upgrade, withdraw only the elements the modification affects |
| Continuity | Preserve the integrity of the organization's operations while the products, the systems or the services are withdrawn |
| Withdrawal | Withdraw the system, the element or the material from operation for its disposition, under the requirements of safety and security |
| Archive | When the retirement arrives, and before anything is destroyed, place in archives the development documentation, the logs and the code of the withdrawn element, and the information the step Records names |
| Disposition | Perform the disposition under the requirements of safety, security, privacy and the environment |
| Remaining life | Where a withdrawn element has useful life left, as it is or after rebuilding, you should transfer it to other systems or organizations |
| Repair | Where it is acceptable, you should repair a withdrawn element to extend its useful life |
| Disassembly | Disassemble the withdrawn element into manageable elements - code, configuration, data, accounts, resources - to ease their reuse, recycling, repair, rebuilding, archiving or destruction |
| Parts not reused | Disassemble the elements and the parts not intended for reuse, those unfit for it included, so that it is confirmed they do not return to the supply chains |
| Other waste | Remove as well the waste products of production and of the other stages, such as build artifacts, test environments and temporary data |
| Data | Dispose of the data related to the withdrawn element, or the data the work destroys or transfers, their copies and backups included, as the disposal strategy sets: destroy them, keep them, or transfer them to another organization |
| Data access | Where an agreement sets requirements for the protection and the audit of the data, keep the data the withdrawn element used, or that its retirement concerns, accessible as those requirements set |
| Destruction | Where needed, destroy elements to reduce the cost of the work or to ease the disposal |
| Destruction services | Where the destruction needs them, obtain destruction services, such as the erasure or the physical destruction of storage media |

## Finalizing disposal

Outcomes served: elements disposed, environment restored, reports available.

| Step | What the agent does |
|---|---|
| No harm left | Confirm after the disposal that no factor harmful to health, safety, security or the environment remains, such as an active access, an open connection point, a credential still valid or data outside the agreed storage |
| Environment | Return the environment to its original state or to the state agreed for it: the installed elements, the resources and the access rights removed, and what the agreement requires to be kept, kept |
| Retirement record | Record in the configuration record each action of the disposal - what was shut down, deleted, archived, kept, transferred or passed on, when and by what decision - with the confirmations of "No harm left" and "Environment", and pass it to the configuration management and the information management processes |
| Records | Archive the information collected over the whole life of the withdrawn element, so that audits and analyses can be conducted in the case of long-term hazards to health, safety, security and the environment, and so that future creators and users of systems can build their knowledge on the experience gained |
| Long-term impacts | Analyse the long-term impacts of the disposal, record the results in the analysis report, keep it available with the records of the retirement actions, and pass it to the knowledge management process |
| Baseline candidates | You should offer the disposal strategy and the other information items of disposal to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
| Acceptance record | Where a decision accepts the disposal, or a part of it, as complete, record that decision in the acceptance record, and pass it to the configuration management process and, where the system is provided under an agreement, to the acquirer |
