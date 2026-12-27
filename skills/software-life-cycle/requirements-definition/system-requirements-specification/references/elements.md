# Elements of a system requirements specification

An element belongs in the specification where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Functions, performance, people, elements, physical and environmental conditions, quality, safety, security, failure, constraints, laws, operation and upkeep are rows of the requirements; qualification is the way each is shown met; the interfaces and what the sides share stand with the neighbours.
The rationale stands in the row only where the form asks for it, else with the need the requirement comes from.
You may hold in it the requirements for the infrastructure and the enabling systems, resources and tools included.
The form leaves out: Critical performance measures, Standards, Requirements from reviews.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the specification, report an element as missing only by these rules, and hold the specification against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the system it covers and the version of the specification |
| Overview | always | what the system is for, what belongs to it and what does not, and what it works with |
| Requirement | always | each requirement, with an identifier no other requirement of the specification carries, its priority, its rationale and what it comes from, such as a stakeholder requirement, another requirement or a decision |
| Functions | always | what the system does as a whole, its capabilities included |
| Performance | it matters how well a function is performed | how well, in usual use and at the peak, with the critical upper and lower limits and the conditions |
| Business, organizational and user requirements | the stakeholder requirements set such requirements for the system | those the system meets |
| Critical performance measures | the stakeholder requirements set measures of effectiveness | for each such measure, the requirements and the technical and quality values it depends on, each with the value to be reached |
| People | people take part in the work of the system or work with it | what they do and what the system does, the steps left to be done by hand, and what eases the work and prevents errors |
| Interfaces | always | what passes between the system and its surroundings, its users, other systems and the processes it takes part in included, each interface with its requirements |
| What the sides share | an interface is required | how the sides are related, the criteria and the format of what they share, and each time or order that is critical |
| Elements | the requirements call for an element or constrain it, its relation to another or to the software | each such element, relation and constraint, such as on its memory and capacity, hardware, interfaces, command structure, performance, security and data protection, settings, manual operations or reuse |
| Physical and environmental | the system has equipment, or depends on the place it stands in | the size, the weight, the power, the climate and other conditions that matter |
| Quality | always | the quality characteristics the system is to have, such as reliability and maintainability, each so that it can be checked |
| Safety | the system can cause harm or is to prevent it | what must not happen and under which conditions, and what the system does instead, where that matters |
| Security | the system holds something to be protected, or can be misused | what is protected against whom, and how well |
| Failure | always | what still works when an element or a system it works with fails, and how the system returns to work |
| Constraints | something limits how the system is built, or another process asks something of it | each constraint, with what it asks of the system and its source, such as an agreement, a decision or the process that passes it: the access an integration or a maintenance needs, the accuracy a verification can reach, or what the disposal has to take apart |
| Assumptions and dependencies | a requirement rests on something that may turn out otherwise | each, with what depends on it |
| Standards | the design or the test of the system is to follow a standard or a procedure | the reference to each |
| Statutory and regulatory requirements | the request, the requirements or the records state a law or a regulation that applies | each requirement, with the law or the regulation it comes from |
| Requirements from reviews | a review of the agreement or of the requirements raises a requirement or an issue | each, with the review it comes from |
| Qualification | always | by which method and under which conditions each requirement is shown met |
| Operation and upkeep | always | what putting the system into use, running it and keeping it working require, such as storage, installation, service, support, documents and training |
