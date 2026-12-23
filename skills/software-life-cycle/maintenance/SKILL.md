---
name: maintenance
description: Keeps software in use able to serve - analyses its problem reports and modification requests, has each approved correction, adaptation or enhancement made and confirms it, restores and services its elements, migrates it, plans its support and logistics, and records its failures, trends and costs. Use when a bug in a released version is reported or a change of software in use is requested; when a dependency or the platform of software in use needs an update; when a fault in an element is to be corrected after a failure, or an element serviced or replaced before it fails; when software in use or its data move to a new operational environment; when an AI model in use is to be retrained, learn continuously or be reverted; when support after delivery is planned. Not for keeping a running service going, installing a release, designing, coding or unit-testing a change, retiring the software, monitoring an AI model for drift or deciding to retrain it, or providing the means the project works with.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Maintenance

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the maintenance process: the capability of the system to provide its services as intended is sustained.
The process monitors that capability, records incidents for analysis, takes corrective, adaptive, perfective and preventive actions, and confirms the restored capability.
For software, it provides cost-effective support of the delivered product: before the delivery, the planning of maintenance, support and logistics; after it, the modification of the software and the support of its operation, such as training or a help desk.
Carry out its tasks under the organization's policy and procedures, where set, and under the agreement the system is maintained under, where one covers it.

| Term | Stands for |
|---|---|
| modification | a change of the system in use: corrective, removing a defect found; adaptive, to a changed environment; perfective, improving it; preventive, removing the cause of a failure before the failure occurs |
| modification option | a way of making a modification, such as a correction of the code, an update of an off-the-shelf product the software uses or a workaround, delivered as a correction of the released version or in the next release |
| maintenance strategy | the approach to maintenance the project records, also called the maintenance plan or the maintenance concept, such as which versions receive corrections and how |
| maintenance procedure | an approved instruction for a case of maintenance, such as a procedure for correcting a fault, a schedule of preventive servicing or a recovery plan |
| operational environment | the environment the system is used in, such as the servers or the cloud resources that run it, or the users' machines |
| enabling system | a system or a service that supports maintenance without becoming part of the system, such as the place the project keeps its problem reports, the build and test environment, or the access to the system in use the work needs |
| replacement element | a system element kept to replace a failed or worn one, such as a spare disk, a licence or a saved image of a server |
| logistics | providing the resources maintenance needs where and when it needs them, such as the hosting and computing resources, spare hardware, licences, support equipment, technical data, the people and their training, and the media the software and its data are kept and moved on |
| maintenance element | what the traceability of maintenance links: a maintenance action, a system element it concerned, a life cycle artifact it used or changed |
| anomaly | a condition the work meets that departs from what was expected |
| operational incident | an event in operation that disrupts or can disrupt the services, such as a failure of the system or an error in its data |
| acquirer | the other party to the agreement under which the system is maintained; a party, not a process |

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
| the project records no maintenance strategy, plan or procedure covering the system or the work at hand, or one is defined or changed; the support of the system is planned before its delivery, or the constraints or the trade-offs its maintenance sets are identified; or an enabling system the maintenance needs is not yet available | `references/preparation.md` | Strategy in force; Enabling systems |
| the resources maintenance needs, such as the hosting, the licences, the replacement elements, the technical data or the trained people, are planned, obtained, stored, moved or kept available, or the support of the system is considered in its development | `references/logistics.md` | Enabling systems; Results |
| an element of the system in operation fails or a nonconformity is found in it, or an element is to be serviced or replaced before it fails | `references/failures.md` | Record; Incident |
| the system or its data move from an old operational environment to a new one | `references/migration.md` | Analysis; Carrying out; Users' preparation; Impact review; Notice |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Strategy in force; Analysis; Options; Carrying out; Others' outputs; Confirmation; Trends |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Tasks

Outcomes served: enabling systems available, elements available, needs reported, data recorded.

The tasks apply whenever the system in use is maintained, whatever process found the need, from a reported bug - "fix the crash in release 2.3" - to an update of a dependency or the repair of an element.

| Step | What the agent does |
|---|---|
| Strategy in force | Follow the maintenance strategy and the plans and the procedures of maintenance the project records for the system |
| Enabling systems | Identify and plan the enabling systems and services the maintenance needs, with the requirements for them and the interfaces with them |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Record | Record each incident and problem of maintenance, and each operational incident and problem that reaches maintenance, each operational incident in an incident report and each problem in a problem report, enter them into the problem resolution of the quality assurance process, and ensure that they are resolved |
| Resolution | You should leave the identification and the resolution of the problems to the quality assurance and the project assessment and control processes, passing the problem report to each |
| Incident | Where an incident arises during maintenance, take the actions the approved maintenance procedures prescribe for it |
| Future needs | Analyse the incidents and the problems, those the operation process passes included, to identify the future needs for corrective, adaptive, perfective and preventive actions |
| Adaptation | Determine when adaptive or perfective maintenance is required |
| Its reach | You should expect such maintenance to change the system requirements, the architecture or the design |
| New project | Where a modification would need a project of its own, such as an expansion of the capabilities, an upgrade or an enhancement of a legacy system, you should treat it as a new project of development, with its own life cycle processes, whose work from Development the portfolio management process opens, rather than as a modification in maintenance |
| Analysis | Analyse each problem report and modification request for its impact on the organization, the operations, the existing system, the related systems, the interfaces and the requirements |
| Analysis of the kind | Establish in the analysis the type of the modification - corrective, adaptive, perfective, preventive -, its scope - its size, the effort and the time it takes - and its criticality - its impact on performance, safety or security |
| Analysis of the means | Establish in the analysis the staff, the funding and the other resources the modification needs, its effect on the work under way and on the schedules, and the levels of test and evaluation it needs |
| Analysis of the costs | Establish in the analysis the immediate and the long-term costs of the modification, the cost of managing it, and its benefits |
| Analysis of leaving it | Establish in the analysis the issues of operation that leaving the modification unmade raises, such as for the interface requirements, the expected life of the system, the priorities, safety and security |
| Replication | Before the step Options, replicate or verify the problem, on the system in operation or in the enabling systems of maintenance set up as the installation guide sets up the system in use |
| Options | Develop from the analysis the modification options, within the maintenance strategy, and evaluate the impact of each on the system, the software, the interfaces and the requirements, and its risks |
| Documents analysed | Before you record the analysis, check that each document of the system it needs is current, and have each missing or outdated one developed or updated |
| Estimates checked | Before you record the analysis, check that its estimates, those of the levels of test, the schedules and the resources among them, are sound |
| Record of analysis | Record the request, the results of its analysis, the options and the chosen solution in the analysis report |
| Need | Report the need for each change of the system, whatever its type, to those who decide on it, passing its problem report and its analysis report to the decision management process |
| Approval | Obtain, before the modification starts, the approval of the chosen option, as the agreement defines it where one covers the maintenance: approving the option opens its development |
| Decision record | Record the decision on the option in the configuration record, and pass it to the configuration management process |
| What changes | Analyse and record, in the change request, which documents, software units and versions need modification, and pass it to the configuration management process and, where the modification changes a reusable asset, to the knowledge management process |
| Tests | Define and record, in the system test plan, building on the system test plan the integration process provides, the tests and the evaluation criteria for the modified and the unmodified parts of the system - software units, components, configuration items -, and pass it to the verification process |
| Acceptance tests | Where the acceptance of the modification rests on tests, record them in an acceptance test plan, and give it to the party that accepts the modification, such as the acquirer where the agreement has it accept |
| Carrying out | Take part in the work of the processes that carry out the approved modification - those of what it changes, then the integration and the verification processes -, and pass the modified system to the verification process |
| Others' outputs | Where the work needs a change in an accepted output of another process, such as the requirements, the architecture, the design or the code, and no decision opening an act of this skill carries that change - an approved modification option or an approved maintenance procedure among them -, pass a change request to that process, which decides it, rather than changing that output |
| Confirmation | Ensure that the new and the changed requirements are implemented completely and correctly, that the original unmodified requirements are not affected, and that the update breaks neither the system, nor the software requirements, nor its integrity |
| Test results | Record the test results, and each test incident in a test incident report passed to the problem resolution of the quality assurance process |
| Documentation | Have the system and the software documentation the changes concern updated as needed, the customer manual among them, by the documentation requirements the information management process provides |
| Configuration record | Record each change of the system, the software and its documentation in the configuration record, and pass it to the configuration management and the information management processes |
| Integrity review | Review the integrity of the modified system together with the party that authorized the modification by approving its option |
| Completion | Obtain the approval of the satisfactory completion of the modification, as the agreement defines it where one covers the maintenance, and record it in the acceptance record, passed to the configuration management process |
| Into use | Pass the updated system and software, as a product release package with the installation plan of the modification where it has one, to the transition process, which installs it in the users' environment, and, where the product is supplied under an agreement, to the acquirer |
| Users' preparation | Where the change needs a notice to the users of the plan and the actions of putting it into use, a parallel run of the old and the new system, or a training of the users, provide each it needs |
| Impact review | Have a review assess the impact of the change once it is in use |
| Notice | Establish the means of bringing the information on the modifications of the system and the software to every party they affect, bring it to them - in the product release information to the operation process, the acquirer and the users, and the disposal process -, and record what reached whom in the communication record |
| Results | Record the results of maintenance and logistics, and record in a problem report each anomaly met |
| Anomalies | Look for anomalies in all that the results rest on, such as the maintenance strategy, the enabling systems of maintenance, the execution of maintenance and logistics and the definition of the system |
| Source of an anomaly | Name the source of each anomaly found |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies, passed in a problem report, for their root cause, corrective actions, improvements and lessons learned |
| Trends | Identify and record the trends in the incidents, the problems and the maintenance and logistics actions |
| Data | Record the failure data and the other operational data, the costs included, with the trends, as field measures, and pass them to the measurement process |
| Their audience | You should communicate the trends to the operation and maintenance personnel and, through the knowledge management process, to the other projects that create or use similar systems |
| Tracking | You should have the reporting of the incidents and the problems, with the actions taken, tracked by incident management under the quality assurance process |
| Traceability | Maintain and record the traceability of the maintenance elements, and pass the traceability record to the verification and the quality assurance processes |
| Traceability extent | Keep it bidirectional throughout the life cycle, between the maintenance actions, the system elements and the life cycle artifacts |
| Baseline | Maintain the key information items selected for baselines |
| Baseline candidates | You should offer the maintenance plans, the life cycle support plans and the other information items of maintenance to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
| Satisfaction | Monitor the customer's satisfaction with the support and the maintenance of the system, and record the customer satisfaction data |
| Its data | You should pass the customer satisfaction data to the quality management process |
