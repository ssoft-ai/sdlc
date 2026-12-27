# Elements of a software requirements specification

An element belongs in the specification where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Functions, quality, safety, security, ergonomics, data, error handling, constraints, laws, user operations, documentation, acceptance, delivery and upkeep are rows of the requirements; qualification is the way each is shown met; the methods of traceability stand below the title.
Where the software is the system, you may hold in it the requirements for the infrastructure and the enabling systems its life cycle needs.
The form leaves out: Critical performance measures, Software elements, Standards and procedures, Requirements from reviews, Site adaptation.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the specification, report an element as missing only by these rules, and hold the specification against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the software it covers - the product where it is the system, otherwise a software element or a configuration item of the system -, and the version of the specification |
| Requirement | always | each requirement, with an identifier no other requirement of the specification carries; its priority of implementation and its criticality; the rationale and the trace the steps Requirement and Traceability of `requirements-definition` give it |
| Traceability methods | always | the methods and the tools by which traceability is established from the system requirements to the system architecture, the software requirements, the software architecture, the software items and the software units |
| Functions | always | the functions and capabilities of the product and its functional requirements, with the performance - its critical maximum and minimum limits included -, the physical characteristics and the environmental conditions under which the software is used |
| Business, organizational and user requirements | the software is the system, or the stakeholder requirements set such requirements for the software element | the business, organizational and user requirements the software meets |
| Critical performance measures | the software is the system, and the stakeholder requirements set measures of effectiveness | for each such measure, the requirements and the technical and quality values it depends on, each with the value to be reached |
| Interfaces | always | the internal and external interfaces, with the system, the hardware, communications, the users, other software and the processes the software takes part in, each with its requirements |
| What the sides share | an interface is required | how the sides are related, the criteria and the format of what they share, and each time or order that is critical |
| Software elements | the requirements call for software elements or constrain the structure of the software | the software elements required, the relations among them and the constraints on the structure of the software |
| Quality | always | the quality characteristics the software is to have, reliability among them |
| Criticality | the software bears on the criticality of the system | the requirements that follow from the criticality of the system and of its functions |
| Safety | the software can cause harm or is to prevent it | the safety requirements, those on the methods of operation and support, the environmental influences and the harm to personnel included |
| Security | the software holds or passes sensitive information, or is exposed to a threat | the security characteristics required, and the threats to sensitive information they answer |
| Ergonomics | people operate or use the software | the human-factors requirements: manual operations, human-equipment interaction, the constraints on personnel, the areas that need concentrated attention and are sensitive to human error and training, the intended interaction of people with the software, and the level of usability desired |
| Data | the software keeps, reads or passes data | the description of the data and the requirements for the database, the constraints on its design included |
| Error handling and recovery | the software is to handle errors or recover from failures | the errors and failures the software is to handle, its response to each, and the recovery required |
| Design constraints | the step Constraints of `requirements-definition` defines constraints for the software | each constraint and each requirement on the design of the software, with its source, such as an agreement or another process, and with what it asks of the design, such as access for maintenance, an accuracy that can be verified or parts that can be taken apart at disposal |
| Assumptions and dependencies | the requirements rest on an assumption, or the product depends on another product, a service or a party | each assumption and each dependency |
| Standards and procedures | the work on the software is to follow a standard or a procedure, those of design and test included | the references to those standards and procedures |
| Statutory and regulatory requirements | the request, the requirements or the records state a law or a regulation that applies to the software | the statutory and regulatory requirements the software meets, each with the law or the regulation it comes from |
| Requirements from reviews | a review of the agreement or of the requirements raises a requirement or an issue | each requirement and issue raised, with the review it comes from |
| Qualification | always | the requirements for testing and qualifying the software: by which method and under which conditions each requirement is shown met |
| Acceptance | the product is delivered or accepted | the acceptance requirements, the installation and the acceptance of the delivered product at its operation and maintenance sites included |
| Site adaptation | the software is adapted to a site where it is installed or run | what is adapted at each site, and the requirements for that adaptation |
| User documentation and training | the software has users | the requirements for user documentation and for training |
| User operations | users operate the software | the user operations and the requirements for their execution |
| Delivery and upkeep | always | the requirements for the packaging, storage, installation, operation, support, update and maintenance of the product, the user maintenance requirements included |
