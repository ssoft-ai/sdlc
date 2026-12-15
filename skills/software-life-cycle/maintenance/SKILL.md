---
name: maintenance
description: Keeps software in use able to serve - analyses its problem reports and modification requests, has each approved correction, adaptation or enhancement made and confirms it, restores and services its elements, migrates it, plans its support and logistics, and records its failures, trends and costs. Use when a bug in a released version is reported or a change of software in use is requested; when a dependency or the platform of software in use needs an update; when a fault in an element is to be corrected after a failure, or an element serviced or replaced before it fails; when software in use or its data move to a new operational environment; when an AI model in use is to be retrained, learn continuously or be reverted; when support after delivery is planned. Not for keeping a running service going, installing a release, designing, coding or unit-testing a change, retiring the software, monitoring an AI model for drift or deciding to retrain it, or providing the means the project works with.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Maintenance

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the maintenance process: the capability of the system
to provide its services as intended is sustained. The process monitors that capability, records
incidents for analysis, takes corrective, adaptive, perfective and preventive actions, and
confirms the restored capability. For software, it provides cost-effective support of the
delivered product: before the delivery, the planning of maintenance, support and logistics; after
it, the modification of the software and the support of its operation, such as training or a help
desk. Carry out its tasks under the organization's policy and procedures, where set.

| Term | Meaning |
|---|---|
| maintenance | sustaining the capability of the system in use to provide its services: analysing its incidents, problem reports and modification requests, modifying it, restoring it after a failure, servicing it before one, migrating it to a new operational environment, and the logistics its support needs |
| modification | a change of the system in use: corrective, removing a defect found; adaptive, to a changed environment; perfective, improving it; preventive, removing the cause of a failure before the failure occurs |
| problem report | a report of a problem met in the system, such as a bug report, an incident ticket or a security advisory |
| modification request | a request to modify the system, from the acquirer, a user or a process, such as a feature request or a request to update a dependency |
| modification option | a way of making a modification, such as a correction of the code, an update of an off-the-shelf product the software uses or a workaround, delivered as a correction of the released version or in the next release |
| maintenance strategy | the approach to maintenance the project records, also called the maintenance concept: how the modifications and the migration of products are managed by the maintenance requirements, the release strategy and the warranty obligations, such as which versions receive corrections and how |
| maintenance procedure | an approved instruction for a case of maintenance, such as a procedure for correcting a fault, a schedule of preventive servicing or a recovery plan |
| operational environment | the environment the system is used in, such as the servers or the cloud resources that run it, or the users' machines |
| enabling system | a system or a service that supports maintenance without becoming part of the system, such as the place the project keeps its problem reports, the build and test environment, or the access to the system in use the work needs |
| replacement element | a system element kept to replace a failed or worn one, such as a spare disk, a licence or a saved image of a server |
| logistics | providing the resources maintenance needs where and when it needs them: for software, the hosting and computing resources, spare hardware, licences, support equipment, technical data - manuals, instructions, lists -, the people and their training, and the media the software and its data are kept and moved on |
| supply chain | the registries and the vendors the replacement elements and the off-the-shelf products come from |
| maintenance element | what the traceability of maintenance links: a maintenance action, a system element it concerned, a life cycle artifact it used or changed |
| anomaly | a condition the work meets that departs from what was expected |
| operational incident | an event in operation that disrupts or can disrupt the services, such as a failure of the system or an error in its data |
| analysis report | the record of the analysis of a request: the request, the results of its analysis, the options and the chosen solution, kept in the problem report or beside it |
| change request | the recorded proposal of a modification, with the list of the documents, the software units and the versions it changes |
| change control record, acceptance record | the record of a decision on a modification - on its option, or on its completion -, kept in the problem report or the change request |
| system test plan | the tests a modification adds or names, with their evaluation criteria |
| change history | the record of the changes of the software and its documentation, such as the version control history with the changelog |
| product release package | the release of a modification: its identifier, its contents and its release notes |
| acquirer | the other party to the agreement under which the system is maintained; a party, not a process |

Where the work would change an element of the system in use - correct it, adapt it to a changed
environment, enhance it, add a function or a feature omitted before, or repair or replace it,
preventively included -, carry out the tasks of this skill for that change, such as its analysis,
the approval of its option and the confirmation that it is made and checked, whatever process
found the need for it, such as the operation process or the continuous validation process.

Perform an action on the system in operation, such as a repair, a replacement, a restoration, a
preventive servicing or a step of a migration, only where the maintenance functions are assigned
to you or a request names that action.

Where a request names a choice of the maintenance, such as the problem to correct, the
modification option - fixing an error, updating a dependency, migrating to a version of the
platform -, the release it goes into or the time, take that choice as decided.

Where a request names a choice of the maintenance, carry out every other task of this skill that
the work the request names involves, the records included.

Where an act of this skill would change a system in operation or an environment others use, or
would engage parties beyond the user - such as a restoration, a repair or a replacement of an
element, a preventive servicing, a migration, reverting a model, ending the support of an old
environment or ending a parallel operation -, name before the act its known consequences, such as
an interruption of the services and its length, data that cannot be restored, and the parties and
systems affected.

Where you choose such an act yourself, rather than a request or an accepted decision naming it -
such as an approved maintenance procedure prescribing it for the case that has arisen, the
accepted maintenance strategy or the agreed migration plan -, do it only once it has been decided,
with its known consequences named.

Where a modification or a migration would affect what neither the request nor the accepted
decision naming it names - another system, an interface, the users or the data, such as an
incompatible change of an interface or a conversion of data with no way back -, name that impact
before the modification or the migration is carried out, and wait for a decision.

Where an act of this skill rests on a condition not met, or not confirmed though it can be checked
before the act - such as the modification confirmed and its completion approved before its release
is put into use, the data kept restorable, or the acceptance test an agreement requires passed
before a parallel operation ends -, name that condition before the act and wait for a decision,
unless the request, or an accepted decision such as the agreed migration plan, already names it.

Where a condition of an act can be confirmed only by the checks of acceptance, name it before the
act and leave it to those checks.

Where the acceptance criteria of a modification, a test or an evaluation criterion of the modified
or the unmodified parts, a maintenance procedure, or another criterion or limit of maintenance is
already set, change, narrow, weaken, disable or remove it only on a decision naming that change, a
request naming it included, never as your choice to make a check pass.

Where such a criterion, limit or procedure is to be changed, narrowed, weakened, disabled or
removed, name before the change what it leaves unchecked and its risk, and record the change with
its reason, its decision and what it leaves unchecked where that criterion, limit or procedure is
kept.

Where a decision on such an act, its consequences, such an impact, such a condition or such a
change departs from the maintenance strategy, a maintenance procedure or a task of this skill, that
decision governs every rule of this skill that has you follow that strategy or that procedure or
carry out that task.

Where the maintenance would commit the project to what neither its rules nor its accepted
decisions set - a cost, or the conditions of an agreement or of a licence, such as for access to an
enabling system, a service or a supply of replacement elements -, present that commitment for a
decision with its grounds and its options, and do not make it before the decision, unless the
request already names that commitment.

Where a modification would change the requirements, the architecture, the design or a system
element, make that change only as work of the process of what it changes - the system/software
requirements definition, the architecture definition, the design definition or the implementation
process -, then of the integration and the verification processes, not as a task of this skill.

Where the work would install a release in its operational environment, make that installation only
as work of the transition process, not as a task of this skill.

Where the work would approve the release of a configuration item, such as a modified version, or
bring a change into a baseline, make that act only as work of the configuration management
process, not as a task of this skill.

Where the work would end the support of the software product, rather than of an old environment
the software is migrated from, make that act only as work of the disposal process, not as a task
of this skill.

Where obtaining an enabling system or a resource of maintenance would acquire an element of the
infrastructure, or put into service or change an element of the infrastructure others use, make
that change as work of this process and of the infrastructure management process.

Where an incident or a problem would be accepted as it is, deferred or closed without resolution,
make that response only as work of the problem resolution of the quality assurance process, not as
a task of this skill.

Where a change falls under rules above that send it to different processes, make it as work of
each of those processes.

Where an agreement covers the maintenance or the support of the system, carry out the duties of
maintenance it sets, such as the approval of an option, the acceptance of a modification, the
training and the access to old data it requires. This rule governs every rule of this skill that
permits another option.

Where a rule of this skill permits or requires an act that another rule of it has you wait for a
decision on, wait for that decision.

Where this skill, the agreement or a rule of the project names who decides or agrees a step of
this skill, such as the acquirer for the approval of an option or the acceptance of a modification,
or a change board, take a request as that decision or that agreement only where the user is that
party. This rule governs every rule of this skill that lets a request decide an act or waive a
decision.

Leave out a binding task of this skill that the work involves, such as the analysis of a problem
report, only on a decision of the user, or of the party the agreement or a rule of the project
names, recorded with its reason.

Where a request would leave out a record a task of this skill requires, such as the analysis
report, keep that record. This rule governs the rule on leaving out a binding task.

Where a step of this skill requires a record, keep it as the information management process has
the project keep its information items, in the place the project names for that record, or, where
the project names none, in a place you propose with the output of the work.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| an element of the system in operation fails or a nonconformity is found in it, or an element is to be serviced or replaced before it fails | `references/failures.md` | Plans and procedures; Record; Incident |
| the system or its data move from an old operational environment to a new one | `references/migration.md` | Plans and procedures; Analysis; Carrying out; Users' preparation; Impact review; Notice |
| the system is an AI system, as `software-life-cycle` defines one | `references/ai-system.md` | New strategy; Missing parts; Plans and procedures; Analysis; Options; What changes; Carrying out; Confirmation; Trends |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules of a file wherever its situation holds, in addition to those of this file.

## Preparing for maintenance

Outcomes served: constraints identified, enabling systems available, elements available, needs
reported.

| Step | What the agent does |
|---|---|
| Strategy | Where the project has recorded a maintenance strategy that covers the system, follow it |
| New strategy | Where no recorded strategy covers the system, define and record the maintenance strategy: how the modifications and the migration of products are managed by the maintenance requirements, the release strategy and any warranty obligations |
| Missing parts | You should add to a recorded strategy the parts maintenance needs and it lacks |
| Strategy decision | Before you follow a strategy you defined, or a part you added to a recorded one, have it decided |
| Strategy content | You should define in the strategy the approaches, the dates, the resources and the conditions of corrective and preventive maintenance by the requirements of functional suitability, and include in it, as a rule: corrective and preventive strategies that sustain the services in the operational environment for the customer's satisfaction; scheduled preventive actions that reduce the likelihood of failure without loss of functions or impact on normal work, such as a suspension or a limitation of the services; logistics for the whole life cycle - acquisition logistics, which ensures support in Development, and operational logistics, which keeps the material and the resources needed available in the quantity, the quality, the place and the time needed in Utilization and Support; the number and the types of the replacement elements kept, their location and storage conditions, their expected replacement rates, their storage history and their refresh frequency; the means of countering counterfeit elements; the skills and the training of the personnel for repairs, replacements and restorations, taken into the staffing requirements, with the legal requirements on health, safety, security and the environment; and the maintenance measures that give insight into the levels of performance, efficiency and effectiveness |
| Strategy approaches | You should consider in the strategy reliability-centred maintenance - identifying the causes of failures by failure modes, effects and criticality analysis and by fault tree analysis, with a programme of cost-effective tasks that preserve the important functions - and condition-based maintenance, which increases reliability and reduces downtime |
| Plans and procedures | Develop, record and carry out the plans and the procedures of maintenance - a release plan of the maintenance releases, a product release strategy and an installation and servicing plan of the modifications among them -, building on the release plan and the product release strategy the project planning process provides |
| Plans passed | Pass the release plan to the configuration management process, the installation and servicing plan to the transition process, the maintenance strategy and the product release strategy to the disposal process, and, where the product is supplied under an agreement, the product release strategy to the supply process |
| Problem procedures | Define and record the procedures for receiving, recording and tracking the problem reports and the users' modification requests and for providing feedback to the users |
| Configuration link | Conduct configuration management for the modifications of the existing system, or establish a link with the configuration management process that conducts it |
| Constraints | Identify and record the constraints maintenance places on the system that are to enter the system requirements, the architecture or the design |
| Constraint sources | You should look for them in the reuse of the existing enabling systems of maintenance, the reuse of the replaced system elements and the limits of replenishing their stocks, and maintenance at a special location or in a special environment |
| Constraints passed | Pass the maintenance constraints to the system/software requirements definition, architecture definition and design definition processes |
| Trade-offs | Identify and record the trade-offs under which the system, with its maintenance and logistics actions, is affordable, operable, supportable and sustainable |
| Their evaluation | You should pass the trade-offs as an analysis question to the system analysis process, for their evaluation, and as an analysis report to the decision management process, for the decision support |
| Enabling systems | Identify and plan the enabling systems and services maintenance needs |
| Their requirements | Define the requirements for the enabling systems and for the interfaces with them |
| Infrastructure requirements | Pass the requirements of the enabling systems as infrastructure requirements to the infrastructure management process |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Their fitness | You should have the validation process confirm, by objective evidence, that an enabling system achieves its intended use |

## Performing maintenance

Outcomes served: elements available, needs reported, data recorded.

| Step | What the agent does |
|---|---|
| Record | Record each incident and problem of maintenance, and each operational incident and problem that reaches maintenance, in a problem record, pass it to the problem resolution of the quality assurance process, and ensure that it is resolved |
| Record passed | You should pass the problem record to the project assessment and control process as well |
| Incident | Where an incident arises during maintenance, you should take the actions the approved maintenance procedures prescribe for it |
| Resolution | You should leave the identification and the resolution of the problems to the quality assurance and project assessment and control processes |
| Problem status | You should keep the record and the status of the problem a report concerns in the problem resolution of the quality assurance process, linking the analysis of the report to it |
| Future needs | Analyse the incidents and the problems, those the operation process passes included, to identify the future needs for corrective, adaptive, perfective and preventive actions |
| Adaptation | Determine when adaptive or perfective maintenance is required |
| Its reach | You should expect such maintenance to change the system requirements, the architecture or the design |
| New project | Where a modification would need a project of its own - such as an expansion of the capabilities, an upgrade or an enhancement of a legacy system -, you should treat it as a new project of development, with its own life cycle processes, whose work from Development the portfolio management process opens, rather than as a modification in maintenance |
| Analysis | Analyse each problem report and modification request for its impact on the organization, the operations, the existing system, the related systems, the interfaces and the requirements: its type - corrective, adaptive, perfective, preventive -, its scope - the size of the modification, its cost, its time - and its criticality - its impact on performance, safety or security |
| Replication | Before developing options, replicate or verify the problem, on the system in operation or in the enabling systems of maintenance, set up as the installation guide sets up the system in use |
| Options | Develop from the analysis the modification options, within the maintenance strategy, and evaluate the impact of each on the system, the software, the interfaces and the requirements |
| Record of analysis | Record the request, the results of its analysis, the options and the chosen solution in the analysis report |
| Need | Report the need for each corrective, perfective or adaptive change to those who decide on it, passing its problem record and its analysis report to the decision management process |
| Approval | Before the modification starts, obtain the approval of the chosen option as the agreement under which the system is maintained defines it, or, where there is none, from the party a rule of the project names or else from the user: approving the option opens its development, rejecting it closes the request |
| Decision record | Record the decision on the option in the change control record, and pass it to the configuration management process |
| What changes | Analyse and record, in the change request, which documents, software units and versions need modification, and pass it to the configuration management process and, where the modification changes a reusable asset, to the knowledge management process |
| Tests | Define and record, in the system test plan, building on the system test plan the integration process provides, the tests and the evaluation criteria for the modified and the unmodified parts of the system - software units, components, configuration items -, and pass it to the verification process |
| Acceptance tests | Where the acceptance of the modification rests on tests, record them in an acceptance test plan, and give it to the party that accepts the modification - the acquirer, where the agreement has it accept |
| Carrying out | Take part in the work of the processes that carry out the approved modification, and pass the modified system to the verification process |
| Confirmation | Ensure that the new and the changed requirements are implemented completely and correctly, that the original unmodified requirements are not affected, and that the update breaks neither the system, nor the software requirements, nor its integrity |
| Test results | Record the test results, and each test incident in a test incident report passed to the problem resolution of the quality assurance process |
| Documentation | Update as needed the system and the software documentation the changes concern, the customer manual among them, by the documentation requirements the information management process provides, changing a document under configuration management only through that process |
| Change history | Record each change of the system, the software and its documentation in the change history, and pass it to the configuration management and the information management processes |
| Integrity review | Review the integrity of the modified system together with the party that authorized the modification by approving its option |
| Completion | Obtain the approval of the satisfactory completion of the modification as the agreement defines it, or, where there is none, from the party a rule of the project names or else from the user, and record it in the acceptance record, passed to the configuration management process |
| Into use | Pass the updated system and software, as a product release package with the installation and servicing plan of the modification, to the transition process, which installs it in the users' environment, and, where the product is supplied under an agreement, to the acquirer |
| Users' preparation | Where the change needs a notice to the users of the plan and the actions of putting it into use, a parallel run of the old and the new system, or a training of the users, provide each it needs |
| Impact review | Have a review assess the impact of the change once it is in use |
| Notice | Establish the means of bringing the information on the modifications of the system and the software to every party they affect, bring it to them - in the product release information to the operation process, the acquirer and the users, and the disposal process -, and record what reached whom in the communication record |

## Logistics support

Outcomes served: enabling systems available, elements available.

| Step | What the agent does |
|---|---|
| Acquisition logistics | Perform acquisition logistics |
| In the agreement | You should have the agreement account for acquisition logistics |
| In development | You should have the support parameters considered in Development - the analysis of operation for cost-effectiveness informing the initial design or the plan of spare parts and scheduled servicing, within the suitability requirements and with their effect on the supply chains -, and the maintenance needs considered while the system requirements are defined |
| Operational logistics | Perform operational logistics |
| Its aim | You should keep the system and its enabling systems configured consistently throughout operation, for their effective functioning, with the material and the resources needed available in the quantity, the quality, the place and the time needed |
| Handling | Perform the packaging, handling, storage and transportation needed over the life cycle |
| Handling reach | You should cover in it the system, its elements and their replacements, in support of the aims of the integration and transition processes |
| Replenishment | Confirm that logistics keeps the levels of replenishment at which the stored elements meet the repair rates and the scheduled servicing |
| Spare elements | You should monitor the quality and the suitability of the spare elements, their transportation and their integrity in long-term storage |
| Personnel | You should pass the number and the proficiency of the operators maintenance needs to the human resource management process, which acquires, trains and certifies the personnel as necessary to keep them |
| Maintainability | Confirm that logistics plans and resources the maintainability requirements of the system and makes them implementable |
| Readiness | You should provide by logistics the operational readiness of the system: staffing, supply support, support equipment, technical data - manuals, instructions, lists -, training support, equipment and computing resources, and facilities |

## Managing maintenance and logistics results

Outcomes served: data recorded, elements available.

| Step | What the agent does |
|---|---|
| Results | Record the results of maintenance and logistics, and record in a problem record each anomaly met |
| Anomalies | You should look for anomalies in the maintenance strategy, the enabling systems of maintenance, the execution of maintenance and logistics and the definition of the system, and name the source of each |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies, passed in a problem record, for their root cause, corrective actions, improvements and lessons learned |
| Trends | Identify and record the trends in the incidents, the problems and the maintenance and logistics actions, at the period the maintenance strategy sets, or, where it sets none, at a period you propose with the output of the work |
| Data | Record the failure data and the other operational data, the costs included, with the trends, as field measures, and pass them to the measurement process |
| Their audience | You should communicate the trends to the operation and maintenance personnel and, through the knowledge management process, to the other projects that create or use similar systems |
| Tracking | You should have the reporting of the incidents and the problems, with the actions taken, tracked by incident management under the quality assurance process |
| Traceability | Maintain and record the traceability of the maintenance elements, and pass the traceability record to the verification and the quality assurance processes |
| Traceability extent | You should keep it bidirectional throughout the life cycle, between the maintenance actions, the system elements and the life cycle artifacts |
| Baseline | Maintain the key information items selected for baselines |
| Baseline candidates | You should offer the maintenance plans and the life cycle support plans, the typical baseline items of this process, and the other information items of maintenance to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
| Satisfaction | Monitor the customer's satisfaction with the support and the maintenance of the system, at the period the maintenance strategy or the agreement sets, or, where neither sets one, at a period you propose with the output of the work, and record the customer satisfaction data |
| Its data | You should pass the customer satisfaction data to the quality management process |
