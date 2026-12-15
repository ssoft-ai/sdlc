---
name: transition
description: Brings a verified release or system into operational status in its environment - prepares the site, delivers, installs, activates and demonstrates it, trains those who use and support it, commissions it - and supports its acceptance by the acquirer. Use when a release is deployed, installed or rolled out to production, staging, a customer's site or an app store; when users are switched over to it or it replaces a running system; when operational data is migrated with its installation; when a rollback is planned or done; when it is handed over to an acquirer for acceptance. Not for checking it against its specification, judging its fitness for use, running the service, or moving software in use to a new platform.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Transition

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the transition process: the capability of the
system to operate in its operational environment as the specified stakeholder requirements set is
established. In an orderly, planned manner, the process brings the system into operational
status, functional, operating and compatible with the other systems in operation; as the
agreements define, it installs the verified system with its enabling systems, such as those of
planning, of support and of training the operators and the users. For software, it installs the
product meeting its specified requirements in its target environment, and assists the acquirer in
gaining confidence that the product meets them. It is applied at each level of the system and at
each stage, to meet the exit criteria of the stage: installing a release into an environment for
validation or acceptance is transition too. Carry out its tasks under the organization's policy
and procedures, where set.

Under the default life cycle model, preparing a release, delivering it and supporting its
acceptance serve Production; installing it for its use, activating it and commissioning it serve
Utilization.

| Term | Meaning |
|---|---|
| operational environment | the environment the system is used in, such as the servers or the cloud resources that run it, the users' machines, or a place of publication such as an app store |
| site | the part of the operational environment prepared for the system: for software, such as its accounts, its network, its configuration and its data stores |
| transition strategy | the approach and the plan of the transition, the installation strategy, the installation plan of the software and the installation and servicing plan included |
| way back | reverting the system to its last working version |
| enabling system | a system or a service that supports transition without becoming part of the system, such as an automated installation, the place the releases are kept or the monitoring |
| installation | placing the system in its operational location, interfaced with its environment and configured for it |
| activation | bringing the installed system into its operational state and checking it out |
| commissioning | putting the activated system into operation, for its use as intended |
| transitioned element | a system element brought into operational status, with its version |
| acquirer | the other party to the agreement under which the system is delivered, at whose site it is installed and who conducts its acceptance; a party, not a process |
| accepted | of a requirement, an architecture or a design: accepted by a decision |
| anomaly | a condition the work meets that departs from what was expected |

Where a release or a change of the system is to be brought into operational status, carry out its
transition by the tasks of this skill, whatever process produced or decided it, such as the
maintenance process for a modified system.

Where a request names a choice of the transition, such as the release, the environment, the time,
the transition strategy or a part of it, take that choice as decided.

Where a request names a choice of the transition, carry out every other task of this skill, the
records included.

Where an act of this skill would change a system in operation or an environment others use - such as
installing, commissioning, migrating or converting data, activating, switching the users over,
ending a parallel operation, rolling back -, name before the act its known consequences, such as an
interruption of the service and its length, data that cannot be restored and the parties and systems
affected, unless the request, or an accepted decision such as the agreed transition strategy,
already names them.

Where you choose such an act yourself, rather than a request or an accepted decision naming it, do
it only once it has been decided, with its known consequences named.

Where an act of this skill rests on a condition not met, or not confirmed though it can be checked
before the act - such as the system having passed verification, the installation criteria met, the
way back in place, the data kept restorable, the site prepared, an acceptance test the agreement
requires conducted, or the system concluded ready for operation -, name that condition before the
act and wait for a decision, unless the request, or an accepted decision such as the agreed
transition strategy, already names it.

Where a condition of an act can be confirmed only by the checks of acceptance, name it before the
act and leave it to those checks.

Where a decision on such an act, its consequences or such a condition departs from the transition
strategy or from a task of this skill, that decision governs every rule of this skill that has you follow that
strategy or carry out that task.

Where the transition would commit the project to what neither its rules nor its accepted decisions
set - a cost, or the conditions of an agreement or of a licence, such as for access to an enabling
system, a service or a facility -, present that commitment for a decision with its grounds and its
options, and do not make it before the decision, unless the request already names that commitment.

Where preparing the site would acquire an element of the infrastructure, or put into service or
change an element of the infrastructure others use, make that change as work of this process and
of the infrastructure management process.

Where the work would move software in use, or its operational data, to a new operational
environment, make that move as work of the maintenance process, and the installation of the
software there as a task of this skill.

Where an incident or a problem met in transition would be accepted as it is, deferred or closed
without resolution, make that response only as work of the problem resolution of the quality
assurance process, not as a task of this skill.

Where a rule of this skill permits or requires an act that another rule of it has you wait for a
decision on, wait for that decision.

Where this skill, the agreement or a rule of the project names who decides or agrees a step of
this skill, such as the customer and the operating organization for the transition strategy, the
acquirer for the acceptance, or the owner of the operational environment, take a request as that
decision or that agreement only where the user is that party. This rule governs every rule of this
skill that lets a request decide an act or waive a decision.

Leave out a binding task of this skill, such as a demonstration of the installation, only on a
decision of the user, or of the party the agreement or a rule of the project names, recorded with
its reason.

Where a request would leave out a record a task of this skill requires, such as the events of the
installation and their results, keep that record. This rule governs the rule on leaving out a
binding task.

Where a step of this skill requires a record, keep it as the information management process has
the project keep its information items, in the place the project names for that record, or, where
the project names none, in a place you propose with the output of the work.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| the system is delivered to an acquirer under an agreement, installed by or with the acquirer, or accepted by the acquirer | `references/acceptance.md` | Strategy; Installation; Installed; Capability; Start of use; Commissioning; Results; Problems |
| the system is an AI system, as `software-life-cycle` defines one | `references/ai-system.md` | Strategy; New strategy; Missing parts; Delivery; Installation; Readiness; Commissioning; Traceability |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules of a file wherever its situation holds, in addition to those of this file.

## Preparing for transition

Outcomes served: constraints identified, enabling systems available, site prepared, installed and
capable, people trained.

| Step | What the agent does |
|---|---|
| Strategy | Where the project has recorded a transition strategy that covers the system and its operational environment, follow it |
| New strategy | Where no recorded strategy covers them, define and record the transition strategy, the plan of installing the software product into its target environment as the agreement defines it included |
| Missing parts | You should add to a recorded strategy the parts the transition needs and it lacks, such as the way back |
| Strategy content | You should cover in the strategy every activity from the delivery to the site and the installation, through the deployment, to putting the system into service under the agreements; the mechanisms helping to preserve the integrity of the system; the involvement of every stakeholder, the human operator included; the roles and the responsibilities; the accounting of the facilities; the shipping and the receiving; the plans for reverting in contingencies; the training; the demonstration of the installation at acceptance; the operational readiness reviews; the start of operation; the criteria of a successful transition; and its integration with the other plans |
| Way back | You should have the strategy provide for the way back, and make a full backup of the system before the installation starts, from which its last working version can be installed again |
| Strategy agreement | Before you follow a strategy you defined, or a part you added to a recorded one, have it agreed with the customer and the operating organization |
| Project plan | Where a strategy you define would change the order or the dates the project plan sets, pass it to the project planning process, and do not follow it before the plan is changed, unless the request already names that change |
| Resources | Identify, and have available before the installation starts, the resources and the information it needs, such as the release, the access to the enabling systems, the parameters of the environment and the operational data |
| Site changes | Identify and record the changes of the facilities or of the site needed for the installation and for the use of the system |
| Installation criteria | Develop from the installation requirements, and record, the criteria for the environment the software will be installed in, by which the installation is shown to comply with those requirements |
| Adaptation requirements | Specify the requirements for adapting the system to its intended environment, such as its configuration, its parameters and its connections with the other systems of the environment |
| Training defined | Define and arrange, for the operators, the users and the other parties needed to use and support the system, the training they need - whom, in what, by what means, such as an instruction, a manual or a session -, building on the training plan the human resource management process provides, where it provides one |
| Other qualification | You should leave the qualification and the proficiency of the operators beyond what the system needs to the human resource management process |
| Constraints | Identify the constraints transition places on the system that are to enter the system requirements, the architecture or the design |
| Constraints passed | Pass the transition constraints to the system/software requirements definition, architecture definition and design definition processes |
| Enabling systems | Identify and plan the enabling systems and services needed to support transition |
| Their requirements | You should define the requirements for the enabling systems and for the interfaces with them |
| Infrastructure requirements | Pass the inputs for the requirements of the enabling systems as infrastructure requirements to the infrastructure management process |
| Access | Obtain or acquire access to the enabling systems and services to be used |
| Validation | You should have the validation process confirm, by objective evidence, that an enabling system achieves its intended use in providing its functional capabilities |
| Shipping and receiving | Define and arrange the shipping and the receiving of the system elements and the enabling systems: the delivery channel, such as a place of publication, a medium or a server, and who receives them |
| Handling | You should prepare the storage, the handling and the shipping of the enabling systems and the system elements, by the handling and storage guide the configuration management process provides |

## Performing transition

Outcomes served: site prepared, installed and capable, people trained, ready for operation.

| Step | What the agent does |
|---|---|
| Site | Prepare the site for operation under the installation requirements and the criteria for the environment |
| Site conduct | You should prepare the site under the requirements of health, safety and security and the environmental instructions |
| Delivery | Package and deliver the system for installation, to the place and at the time defined, as the agreement defines where there is one: the product that has passed qualification, its release approved by the configuration management process, with its detailed configuration and its technical and operational documentation |
| Interim storage | Where the delivery needs interim storage, you should keep the product in it until the delivery |
| Staged delivery | Where the delivery is staged, you should deliver in complete parts |
| Disruption | Where the system is upgraded in operation, you should carry out its transition with the least disruption of its continuing operation, agreeing the interruption and its time with the users of the system beforehand |
| Installation | Install the system in its operational location, interfaced with its environment, under the transition strategy, and record the events of the installation and their results |
| Configuration | Configure the system, as you install it, with the operational data it needs and with the changes of the environment or of the business process |
| Data migration | Where the installation requires the migration of data, you should account for that migration in it |
| Adaptation | Adapt the system to satisfy the operational requirements |
| Initialization | Ensure that the databases and the code initialize, execute and terminate as the agreement sets, or, where it sets nothing, as the project's requirements set |
| Parallel operation | Where the installed product replaces an existing system, such as one whose retirement the disposal process has notified, support the parallel activities the agreement requires: the product evaluated in its environment in parallel with the existing systems or processes until it passes the acceptance test |
| Installation guide | Supply the installation guide by which the system is installed, to the party that installs it where another party does, such as the acquirer, and to the operation and the maintenance processes |
| Installed | Demonstrate the proper installation of the system - the installation criteria met - by a test procedure you record |
| Demonstration means | You should demonstrate the installation by the acceptance tests the agreement of supply defines, where it defines them; select a representative example where the exact location or operational environment is not available; and give special attention to the physical interfaces, for software its connections with the environment and the other systems |
| Training | Provide the training of the operators, the users and the other parties needed to use and support the system, initial and continuing, as the agreement defines it where there is one, and record the training given against the training defined |
| Start of use | Support those who receive the system - the acquirer, the users and the operators - in preparing for its use and in starting it in their working environment, and while the system is put into service, initially and continuing, as the agreement defines it where there is one |
| Activation | Activate the system and check it out, bringing it into its operational state under the operational procedures and the organization's policy and instructions |
| Activation steps | You should include every step of bringing the system into its operational state, such as connecting it to its resources, checking the tools, evaluating the environmental conditions and the other evaluations of readiness |
| Operational environment | You should have the validation process confirm by objective evidence, as you activate the system, that the operational environment meets the stakeholder requirements |
| Capability | Demonstrate that the installed system is capable of the required operation |
| Capability criteria | Where the agreements define acceptance tests, you should take from them the criteria for demonstrating that the system can perform the required functions and services once installed in its operational location and staffed with its operators |
| Capability focus | You should give the demonstration, a check of the readiness of the functional capabilities for the operational state, special attention to the main functions and the logical interfaces |
| Needs | You should leave to the validation process the evaluation of whether the system satisfies the stakeholders' needs |
| Sustained | Demonstrate with the enabling systems that the system performs its functions sustainably, checking the readiness of the enabling systems for the operational state |
| Readiness | Review the system for operational readiness, confirming that the software product is ready for use in its intended environment, and record the conclusion |
| Readiness basis | You should base the review on the demonstration of the functions, the validation results, the demonstration of sustainability, and the criteria for operational use and the result of the operational testing the operation process provides, where it has tested the release |
| Commissioning | Once the review concludes the system ready, commission it for operation, for its use as intended in the customer's environment |

## Managing transition results

Outcomes served: ready for operation, traceability established.

| Step | What the agent does |
|---|---|
| Results | Record the transition results - the delivery, the installation, the demonstrations, the readiness conclusion and the commissioning - and each anomaly met |
| Anomalies | You should look for anomalies in the transition strategy, the enabling systems, the execution of transition and the definition of the system, and name the source of each |
| Divergence | Where the interaction between the system, its operational environment and the systems enabling its use diverges from what was expected, you should take corrective actions, have the requirements changed through a change request, or do these together |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies for their root cause, corrective actions, improvements and lessons learned |
| Defects | Where an anomaly is a defect of an accepted requirement, architecture or design, pass the correction you propose for it as a change request to the process that owns that output: the system/software requirements definition, the architecture definition or the design definition process |
| Problems | Record the operational incidents and the problems met, pass them to the problem resolution of the quality assurance process, and follow each to its resolution |
| Resolution | You should leave the resolution of the problems to the quality assurance and project assessment and control processes, and the changes of the requirements, the architecture, the design or the system elements to the other technical processes |
| Repetition | After a correction, repeat the steps of transition it affects |
| Traceability | Maintain and record the traceability of the transitioned elements: which version of which element is installed in which environment, and when |
| Traceability extent | You should keep it bidirectional throughout the life cycle, between the transitioned elements and the transition strategy, the architecture, the design and the system requirements |
| Baseline | Maintain the key information items selected for baselines |
| Baseline candidates | You should offer the transition strategy, the typical baseline item of this process, and the other information items of transition to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
