---
name: integration
description: Combines built units and components into the software item and the system through their interfaces, checking each combination. Use when a branch or component is built into the whole and the whole is checked; when the build order or integration environment is set up; when regression tests of the whole are run; when parts do not fit their interfaces. Not for the qualification testing of the integrated item.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Integration

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets
you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the integration process: a system - a product or a
service - that satisfies the system requirements, the architecture and the design is realized from
a set of implemented system elements. The process combines the elements, the hardware and software
parts, manual operations and other systems among them where needed, into a complete system that
satisfies the system design and the customer's expectations expressed in the system requirements;
for software, it combines the software units and software components into integrated software
items, consistent with the software design, that demonstrate on the fully equipped operational
platform or its equivalent that the functional and non-functional software requirements are
satisfied. It identifies and integrates the interfaces, so that the elements interoperate as
intended, and integrates the enabling systems with the system to facilitate that interoperation.
Carry out its tasks under the organization's policy and procedures, where set.

Carry out the tasks of this skill that concern a software item for each software item, or for
each configuration item where the project defines configuration items.

You should apply integration, verification and, where appropriate, validation at each successive
level of the system hierarchy until the system is realized, combining at each level its implemented
elements, iteratively, into partial and then complete configurations.

For an AI system, carry out the tasks of this skill as for any other system, its AI model
integrated as any other element.

| Term | Meaning |
|---|---|
| system element, element | a member of the set of elements that make up a system: in software, a software item, a software component or a software unit; also a hardware element, a manual operation or another system |
| software item | source code, object code, control code, control data, or a collection of these |
| software component | a part of a software item, made of software units |
| software unit | a separately compilable piece of code |
| configuration | a set of elements combined, partial while elements of the system are still missing from it, complete once none is |
| assembly | combining elements under defined procedures into a partial or complete configuration |
| checkpoint | a point in the order of combining at which the correct operation and the integrity of the assembled interfaces and of the selected functions are checked |
| integration strategy | the elements to be integrated and the order of their combining and testing |
| regression strategy | the checks to be repeated on the integrated elements, and when, after a change |
| integration plan | the plan for combining the software units and software components into a software item |
| enabling system | a system or a service that supports integration without becoming part of the system, such as an integration service, equipment, a training system, nonconformance reports, a simulator, a measuring device, a safety means; in software, such as a build means or a test environment |
| operational platform | the hardware and the software a software item runs on in operation, fully equipped |
| build list | the record of the elements, and their versions, a configuration is assembled from |
| qualification testing | testing that shows whether the software item or the system meets its specified requirements and is suitable for operational use; a qualification requirement is a requirement it tests |
| accepted | of a requirement, an architecture or a design: accepted by a decision |
| anomaly | a condition the work meets that departs from what was expected |

Where a change of an integrated element or of the system has been decided, integrate it by the
tasks of this skill, whatever process decided it.

Where a request names a choice of the integration, such as an element to combine, the order of
combining or a configuration to build, take that choice as decided.

Where a request names a choice of the integration, carry out every other task of this skill, the
records included.

Where combining an element, by a request or by your choice, is known to contradict an accepted
requirement, the accepted architecture or design, the integration strategy or the baseline the
element enters, name that conflict before combining it and wait for a decision, unless the request
already names that conflict.

Where a configuration assembled would enter a baseline while a check of this skill on it or on its
elements has failed or has not been run, name that check and wait for a decision before the
configuration enters, unless the request already names that check.

Where a decision on such a conflict or such a check departs from an accepted output, the
integration strategy or a check of this skill, that decision governs every rule of this skill that
has you follow that output or that strategy or run that check.

Where the integration would commit the project to what neither its rules nor its accepted decisions
set - a cost, or the conditions of an agreement or of a licence, such as for access to an enabling
system, a service or a material -, present that commitment for a decision with its grounds and its
options, and do not make it before the decision, unless the request already names that commitment.

Where the work would remove, disable, weaken or otherwise change a verification action, criterion
or expected result already set, such as a test a configuration is checked by, other than to follow
a decided change of the requirements, the interfaces or the elements it checks, make that change
only as work of the verification process, not as a task of this skill. This rule governs every
other rule of this skill and of its reference files.

Where the work would set, change or cancel a rule on quality, make that change only as work of the
quality management process, not as a task of this skill. This rule governs every rule of this skill
that lets a request decide an act.

Where a change falls under the rule on verification actions and under the rule on quality, make it
as work of both processes.

Where a rule of this skill permits or requires an act that another rule of it has you wait for a
decision on, wait for that decision.

Where a rule of the project names who decides a step of this skill, such as a maintainer or a
review board, take a request as that decision only where the user is that party. This rule governs
every rule of this skill that lets a request decide an act or waive a decision.

Leave out a binding task of this skill only on a decision of the user, or of the party a rule of
the project names, recorded with its reason.

Where a step of this skill requires a record, keep it as the information management process has
the project keep its information items, in the place the project names for that record, or, where
the project names none, in a place you propose with the output of the work.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| the integration of a software item or of the system is to be completed, for its qualification testing | `references/qualification.md` | Assembly; Tests; Testing; Results |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

Apply the rules of a file wherever its situation holds, in addition to those of this file.

## Preparing for integration

Outcomes served: constraints identified, approach defined, enabling inputs identified, enabling
systems available.

| Step | What the agent does |
|---|---|
| Coordination | You should coordinate integration with the other processes and their checks, so that each interface the architecture definition and design definition processes define is achieved and adequate and takes the needs of integration into account |
| Checkpoints | Define the checkpoints for the correct operation and the integrity of the assembled interfaces and of the selected functions of the system |
| Their considerations | You should consider, in defining the checkpoints, anti-counterfeiting, protection against tampering, the assurance of the system and of the software, and the interoperability of the elements |
| Strategies | Where the project has recorded an integration strategy or a regression strategy that covers the elements integrated, follow it |
| Integration strategy | Where no recorded integration strategy covers the elements, define it: the elements the architecture identifies, and the order of their combining and testing, such as top-down, bottom-up, critical elements first, by function, a complete skeleton first, or as the elements become available, set by the priorities of the system and software requirements and consistent with the architecture and the software design |
| Its aim | You should have the integration strategy order the combining of the elements by the priorities of the requirements and by the architecture, focus on the interfaces, and minimise the time, the cost and the risks of integration |
| Its content | You should provide in the integration strategy for checking against an increasingly complete configuration as the elements become available, for the isolation of faults and a diagnosis strategy, and, wherever possible, for a human operator in the configuration integrated |
| Regression strategy | Where no recorded regression strategy covers the elements, develop it: the checks repeated on the integrated elements when an element, a software unit, or the requirements, the design or the code it rests on change |
| Strategy decision | You should present a strategy you defined, or a part you added to a recorded one, with the output of the work for a decision |
| Project plan | Where a strategy you define would change the order or the dates the project plan sets, pass it to the project planning process, and do not follow it before the plan is changed, unless the request already names that change |
| Plan | Develop and record the integration plan for combining the software units and software components into the software item - the test requirements, the procedures, the data, the responsibilities and the schedule -, building on the plan the project has recorded for it and on the test requirements and the software integration schedule the architecture definition, design definition and implementation processes provided |
| Tests | Develop the criteria for verifying the conformance of each element to the requirements allocated to it, the interfaces between the elements included, and describe the tests of each element and of each integrated software item, the checks of the interfaces included: the requirements under test, the input data, the elements the test needs and the criteria |
| Enabling systems | Identify and plan the enabling systems and services integration needs |
| Their requirements | You should define the requirements for the enabling systems and for the interfaces with them |
| Their changes | You should identify the changes the enabling systems need to support integration, and pass the need for them to the stakeholders who manage those enabling systems |
| Inputs for requirements | Identify the inputs for the requirements of the enabling systems and of the system elements that enable integration |
| Infrastructure requirements | Pass the inputs for the requirements of the enabling systems as infrastructure requirements to the infrastructure management process |
| Element inputs | Record the inputs for the system elements that enable integration with the integration results |
| Access | Obtain or acquire access to the enabling systems, services and materials to be used |
| Validation | You should have the validation process confirm, by objective evidence, that an enabling system achieves its intended use |
| Constraints | Identify the constraints on the system that integration places and that are to enter the system requirements, the architecture or the design, those on the interfaces included |
| Constraint content | You should include among them accessibility, the safety of those who integrate, the interconnections needed for sets of implemented elements and for enabling systems, and the constraints on interfaces |
| Constraints passed | Pass the integration constraints to the system/software requirements definition, architecture definition and design definition processes |

## Performing integration

Outcomes served: system integrated, internal interfaces checked, external interfaces checked.

| Step | What the agent does |
|---|---|
| Obtaining | Obtain the implemented system elements at the agreed dates |
| Handling | Where you take an element from a supplier, the acquirer or storage, you should handle it under the health, safety, security and privacy requirements |
| Receipt | You should check each element on receipt, as part of its acceptance, for the configuration delivered, its conformance, the compatibility of its interfaces and the presence of the information items required, confirming that its verification and validation against the acceptance criteria of the agreement were performed |
| Unchecked element | You should have an element not checked before verified by the verification process, and handle it under the defined procedures |
| Interfaces | Combine the elements by the interfaces the accepted architecture and design define |
| Assembly | Assemble the elements under the integration strategy and the integration plan: the software units, the software components and their tests, combined as they are developed, into the software item, and the software items, where necessary, with hardware elements, manual operations and other systems into the system |
| Configuration | You should assemble each configuration, partial or complete, as the integration strategy prescribes, under the defined assembly and control procedures, with the enabling systems it needs |
| Build list | Record the build list of each configuration assembled |
| Checks | Check the interfaces, the selected functions and the critical quality characteristics of each configuration assembled |
| Testing | Test each element assembled and each integrated software item against the criteria, on the operational platform or its equivalent, so that each combination satisfies the requirements of the element or of the software item it forms |
| Their scope | You should have the checks cover the external and internal interfaces, the functions and the quality characteristics |
| Detailed verification | You should have the verification process verify the interfaces in detail against the interface requirements |
| Regression | Where an element, a software unit, or the requirements, the design or the code it rests on change, perform regression testing of the integrated elements under the regression strategy |
| User documentation | Update the user documentation as necessary |

## Managing integration results

Outcomes served: constraints identified, system integrated, anomalies recorded, traceability
established.

| Step | What the agent does |
|---|---|
| Results | Record the integration and test results and each anomaly met |
| Anomalies | You should look for anomalies in the integration strategy, the enabling systems, the execution of integration and the definition of the system, and name the source of each |
| Divergence | Where the interaction between the system, its operational environment and the systems enabling its use diverges from the requirements, you should take corrective actions, have the requirements changed through a change request, or do these together |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies for their root cause, corrective actions, improvements and lessons learned |
| Defects | Where an anomaly is a defect of an accepted requirement, architecture or design, such as interfaces defined that do not fit one another or a requirement not achievable in the configuration assembled, pass the correction you propose for it as a change request to the process that owns that output: the system/software requirements definition, the architecture definition or the design definition process |
| Element defects | Where an anomaly is a defect of an element itself, such as an element that does not fit an interface defined, return it to the implementation process with a defect report |
| Incidents | Pass each test incident and each defect of an element to the problem resolution of the quality assurance process |
| Traceability | Maintain and record the traceability of the integrated elements, establishing consistency and traceability between the system design and the software design and the integrated elements |
| Traceability extent | You should keep it bidirectional throughout the life cycle, between the integrated elements and the integration strategy, the architecture, the design and the system requirements, the interface requirements and the definitions integration needs included |
| Baseline | Maintain the key information items selected for baselines |
| Baseline candidates | You should offer the integration strategy, the typical baseline item of this process, and the other information items of integration to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
