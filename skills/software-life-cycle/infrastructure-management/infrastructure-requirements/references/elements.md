# Elements of infrastructure requirements

An element belongs in the requirements where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
An element with a condition, such as Security or Servicing, is a row of the requirements where the condition holds; an open point stands in the row it concerns, and a repair takes the place of what is to be made.
The form leaves out: What is to come.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the requirements, report an element as missing only by these rules, and hold the requirements against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | which infrastructure they are for, the version or the date, the state, who asks for them, and who agreed to them |
| Work served | always | which processes, products and people are to work with it, what they do with it, and from when they need it |
| What is there | something is in use for it already | what of it stays, and what it lacks, with what shows that |
| Assignment | the element is created, changed or extended as a piece of work of its own | what is to be made or changed and what is not, what is handed over at the end, the documentation included, by when, who carries it out, and who accepts it |
| Requirement | always | each requirement by itself, with an identifier no other carries where there are several, whether it must be met, and its reason or its source, such as a requirement of the product |
| Means of the work | the work has to go by certain procedures, standards, environments, tools or techniques | each, with its version where that matters |
| Throughput | the amount of work, of data or of users can slow the work down | how much has to pass, how fast, how many at the same time, and which data are exchanged, with what these figures rest on |
| Availability | work stands still while the element is gone | when it has to be there, how long it may be gone at most, and what has to go on without it |
| Security | the element reaches code, data, keys or rooms that are not for everyone | who may see and do what, what guards it, and what is left with anyone outside |
| Backup and recovery | the element holds something that cannot be made again, or takes long to set up anew | how much may be lost at most, and how soon it has to be back |
| Remote access | someone works with the element from another place | who, from where and by which way |
| Workplace | people work at the element, or it needs a place | what the place, its equipment and its surroundings have to be like, health and safety included |
| Support | others than those who run the element work with it | who helps them, when, and how soon |
| Servicing | the element needs looking after, or others wait when it is out of order | who keeps it in order, by when a fault has to be taken up, and when work on it may interrupt others |
| Exchange with the product | the element gives something to the product or takes something from it | what passes, and what the element asks of the product, with the reference to where that was passed on |
| Limits | something narrows the choice, such as money, a date, a room, a contract or an element that has to stay | each, with its source |
| What is to come | a change of the need is known | what will be asked later, and from when |
| Repair | the requirements are for a repair | which element it is, by its number; the fault as it shows itself and what was tried; what has to work afterwards, with the values; which parts may be used; what may not be opened, changed or taken away, data included; what it may cost before someone is asked; and by when it is back |
| Proof | always | for each requirement, how it is shown that it is met, and by whom |
| Open points | something is not decided or not known | each, with who settles it and by when |
