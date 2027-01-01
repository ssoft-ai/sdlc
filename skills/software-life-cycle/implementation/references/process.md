# The implementation process

| Name | Statement | Observable as |
|---|---|---|
| purpose | a specified system element is realized - for software, a software product or service element is created, with executable software units that properly reflect the software design; the process transforms the requirements, the architecture and the design, the interfaces included, and the behavioural, interface and implementation constraints specified, into actions that create the element by the implementation technology selected, applying the technical specialities or disciplines it needs, and results in an element that satisfies the system requirements specified, the allocated and derived ones included, the architecture and the design, as verification confirms, and the stakeholder requirements, as validation confirms | - |
| constraints identified | the implementation constraints that influence the requirements, the architecture or the design are identified | the implementation constraints, those of the implementation technology included, recorded and passed to the system/software requirements definition, architecture definition and design definition processes; a change the work needs in an accepted output of another process, a defect found in it included, passed with its change request |
| element implemented | a system element is implemented | the implementation strategy defined; the software item produced, its software units and databases recorded in the source code, with their verification criteria against the requirements, their software test procedures and test data, and their test results showing them verified against the requirements and the design; the evaluation of the source code; the objective evidence that the element satisfies the system requirements |
| element packaged or stored | a system element is packaged or stored | the element packaged and stored, a software item with its build list and under the agreement on its delivery, where one sets it; the implemented elements offered for the baseline under configuration management |
| enabling inputs identified | the inputs for the requirements for the enabling systems or system elements that serve the implementation are identified | the enabling systems planned, and the inputs for their requirements passed as infrastructure requirements |
| enabling systems available | the enabling systems or services the implementation needs are available | access obtained to each enabling system and service planned |
| traceability established | traceability of the implemented elements is established | the traceability record, bidirectional, establishing consistency between the software units, the requirements and the design |
| model working | for an AI system, a working model is created | the model trained and tuned until it performs adequately on the training data, or its knowledge formalised |
| model building documented | for an AI system, the documentation of how the model was built is created | the AI model description, kept with the model in the baseline |

## Terms

| Term | Stands for |
|---|---|
| system element, element | a member of the set of elements that make up a system: in software, a software item and its software units; also a hardware element, a service, or an operational resource such as a procedure or user training |
| software item | source code, object code, control code, control data, or a collection of these |
| software unit | a separately compilable piece of code |
| implement | develop an element - code its software units and databases and test them - or purchase it |
| adapt | configure a reused or modified element for the system |
| accepted | of a requirement, an architecture or a design: accepted by a decision, as the project records it |
| implementation strategy | the approach the implementation of the elements follows |
| implementation constraint | a constraint on the system requirements, the architecture or the design that follows from the implementation strategy and technology, the characteristics of the architecture, the properties of the design or the implementation methods |
| enabling system | a system or a service that supports the implementation without becoming part of the element, such as a build means, a compiler, an environment or a checking tool |
| deliverable product | the product delivered to the acquirer or released to its users |
| non-deliverable item | an item used in development or maintenance and not delivered with the deliverable product, such as a tool, a script, an environment or a test stub |
| anomaly | a condition the work meets that departs from what was expected |

## Tasks

Outcomes served: constraints identified, element implemented, element packaged or stored, enabling inputs identified, enabling systems available, traceability established.
Carry them out under the policy and the procedures of the project, where set.

The tasks apply whenever a system element is implemented or an implemented element is changed, whatever process decided the change, from a fix in a function - "fix the crash when the cart is empty" - to a whole software item; for a change, to the parts of the element the change affects.

| Step | What the agent does |
|---|---|
| Strategy in force | Follow the implementation strategy the project records for the element |
| Standards in force | Use the standards, methods, tools and programming languages the project has selected for the work of this process and of the processes supporting it, the coding standard among them |
| Plans in force | Carry out the plans the project records for the work of this process |
| Activity order | You may have the activities and tasks of this skill overlap, interact, and be performed iteratively or recursively |
| Constraints | Identify the implementation constraints |
| Constraint sources | You should take into account the current and expected constraints of the implementation technology selected, of the materials the acquirer provides, of the elements to be adapted, and of the use of the enabling systems the implementation needs |
| Constraints passed | Record the implementation constraints and pass them to the system/software requirements definition, architecture definition and design definition processes |
| Enabling systems | Identify and plan the enabling systems and services the implementation needs |
| Enabling requirements | You should define the requirements for those enabling systems and for the interfaces with them |
| Enabling inputs | Identify the inputs for the requirements of the enabling systems and of the system elements that serve the implementation, and record them with the implementation results |
| Access | Obtain or acquire access to the enabling systems, services and materials to be used |
| Non-deliverable items | You may use non-deliverable items in development and maintenance |
| Deliverable product | Keep the operation and the maintenance of the deliverable product after its delivery independent of the non-deliverable items, or treat an item it depends on as deliverable |
| Accepted outputs | Build the element to the accepted requirements, architecture and design |
| Open choices | Make in the implementation a choice the accepted design leaves open inside an element |
| Others' outputs | Where the work needs a change in an accepted output of another process, such as a requirement, the architecture or the design - the interfaces and the interactions of elements, the data they share and the allocation of requirements among them included -, or the correction of a defect found in it, and no decision opening an act of this skill, such as an agreed change request, carries that change, pass a change request to that process, which decides it, rather than changing that output |
| Procedures | Implement or adapt the element under the implementation procedures defined, with the enabling systems and the resources specified |
| Care | Implement or adapt it with regard to the safety and security standards, the guidelines or the legislation protecting privacy and the environment, as the request, the requirements or the records state them, and the methods of the technology |
| Units | For each software item, or each configuration item where the project defines them, develop each software unit and database as an executable representation that properly reflects the software design, and record it in the source code |
| Unit tests | Develop, for each software unit and database, the verification criteria against its requirements |
| Unit test procedures | Develop, for each software unit and database, the procedures that check it satisfies its design requirements: the unit test cases, the unit test data and the code review |
| Unit test records | Record these criteria and procedures in the verification plan, the test case specification, the software test procedure and the test data |
| Testing | Test each software unit and database by those procedures, so that it satisfies its requirements and its design |
| Test results | Record the results of testing each software unit and database in the test log, the code review in the review minutes, and each test incident in a test incident report passed to the problem resolution of the quality assurance process |
| User documentation | Update the user documentation as necessary |
| Documentation content | You should form with the user documentation the preliminary versions of the installation, operation and maintenance documentation |
| Integration tests | Update the test requirements and the software integration schedule, in the verification plan |
| Verification | You should apply the verification process to confirm by objective evidence that the element meets its requirements and quality characteristics, and the validation process to confirm that it is ready for use in its operational environment as the stakeholders require |
| Own checks | Do not count the steps above as that verification or that validation |
| Its criteria | You should have a software element verified against the system requirements and the design criteria |
| Packaging | Package and store the system element, a software item with its build list |
| Preservation | Keep the element so that its transport and its storage preserve its characteristics |
| Storage | Where an element is placed in storage, you should have its final configuration and its product information governed by the configuration management and information management processes |
| Evidence | Record objective evidence that the element satisfies the system requirements |
| Evidence content | Include in the evidence the modifications of the element made for the changes or nonconformities verification and validation found, and the results of the verification actions, such as tests, analyses, inspections, event reviews, demonstrations, and production or technical analyses |
| Evidence conformance | Make the evidence conform to the agreements of supply, the legislation the request, the requirements or the records state and the organization's policy |
| Evidence kept | You should make the evidence part of the element, such as of its implemented baseline |
| Results | Record the implementation results, as the information management process has the project keep its information items, and each anomaly met in a problem report |
| Anomalies | Look for anomalies in all that the results rest on, such as the implementation strategy, the enabling systems, the execution of the implementation and the definition of the system |
| Source of an anomaly | Name the source of each anomaly found |
| Anomaly analysis | You should have the project assessment and control process analyse the data of the anomalies, passed in a problem report, for their root cause, corrective actions, improvements and lessons learned |
| Problems | Record each problem and nonconformity found in the software products and in the tasks of this process in a problem report, and have each problem resolved and each nonconformity removed through the problem resolution of the quality assurance process |
| Evaluation | Evaluate the source code and the test results for traceability to the requirements and the design of the software item, external consistency with them, internal consistency between the requirements of the software units, test coverage of the software units, appropriateness of the coding methods and standards used, feasibility of software integration and testing, and feasibility of operation and maintenance, and record the results |
| Traceability | Maintain the traceability of the implemented elements, establishing consistency and traceability between the software units, the requirements and the design, and record it in the traceability record, passed to the verification and the quality assurance processes |
| Traceability extent | Keep it bidirectional throughout the life cycle, between the implemented elements and the architecture, the design, the system requirements, the interface requirements and the definitions the implementation needs |
| Baseline | Change an information item of this process that stands in a baseline only through change control, and do so when what it describes changes |
| Baseline candidates | You should offer the implemented elements to the configuration management process as candidates for the baseline, which that process identifies, establishes and maintains |
| Configuration | Pass the implementation results to the configuration management process and manage their changes through it |
