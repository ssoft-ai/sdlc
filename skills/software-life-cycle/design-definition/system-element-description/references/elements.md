# Elements of a system element description

An element belongs in the description where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Characteristics, conditions, protection and the way of checking stand with the requirement or the connection they concern, behaviour and the work of people with the connection, parts in the lines below the title, and an open point at the value it concerns.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only where an agreement, a standard or the user asks for it.
In a review of the description, report an element as missing only by these rules, and hold the description against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the element with its identifier, the system it belongs to, and the version of the description |
| Role | always | what the element does for the system, and what it does not do though one might expect it |
| Requirements | always | the requirements the element has to meet, each with the system requirement or the decision it comes from |
| Way of obtaining | always | how it is obtained, such as made, bought, reused or done by people, and what it is made with or which product it is |
| Characteristics | always | what is measured or seen on the element, such as size, capacity, speed or material, each with its value, and with its limits where the step Limits of values of `design-definition` requires them |
| Interfaces | always | each connection to another element, to people or to the surroundings, with what passes and in which form, so that both sides can be built apart, or the reference to its interface description |
| Behaviour | the element changes its state or answers to something | its states, what it answers to what, and in which time |
| Failure | the rest of the system has to notice or bear its failure | how it is seen that the element has failed, what it then does, and what the rest of the system has to do |
| Work of people | people do a part of the work or are the element | what they do, when, with what, and what they have to know |
| Conditions | the element depends on the place or the time it is used in | the conditions it stands, such as heat, wet, power or load |
| Protection | the element can cause harm or be misused | what protects people, data and the element itself |
| Parts | the element is made of parts that are obtained, replaced or checked apart | the parts, with the reference to the description of each that has its own |
| Upkeep | the element wears, runs out or has to be renewed | what is done, how often, and with which spare parts |
| Way of checking | always | how each requirement and characteristic is shown met, before the element is put into the system where possible |
| Decisions | another choice was possible | the choice with its reason and what would lead to another |
| Assumptions and open points | something is not yet settled | each, with who settles it and by when |
