# Elements of data requirements

An element belongs in the requirements where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The variety, the quality, the outputs, the proof and what must not be held stand under What they have to be; the terms, the risks and the getting under Where they come from; the samples seen in the opening; a shortfall with the set it concerns.
What the getting takes stands with the source, where somebody has estimated it.
The form leaves out: Going on, Keeping, Changes.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the requirements, report an element as missing only by these rules, and hold the requirements against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the model or the function the data are for, the date or the version of the requirements, their state, and who decides on them |
| Task of the model | always | what the model takes in and what it is to give for it, and the requirements it has to meet, or where they stand |
| Data needed | always | each data set needed, with what it is used for, such as training, choosing among candidates, testing or looking into the field, what a sample in it is, and which requirement of the model it serves |
| Amount | always | how many samples of each set, and how many of each kind the model has to tell apart or that is rare, with the reason |
| Variety | always | which cases the samples have to stand for, such as groups of users, languages, places, seasons and devices, and which doubtful or rare ones have to be among them; and in which shares, where that matters |
| Quality | always | what a sample has to be to count, and how many faults the set may have, such as gaps, wrong values, wrong labels and repeated samples |
| Outputs | samples need the output the model is to give for them | what it is, who or what gives it, by which instructions, and how far those who give it have to agree |
| Test data | the model is tested on some of the data | what sets them apart from the data it learns from or was adjusted with, such as another source, another time or other people, and how they are kept apart |
| Samples seen | there are data to look at before they are gathered | which samples were looked at, how they were picked, what they showed, and what follows for the requirements |
| Sources | always | where each set is to come from, such as a store at hand, a recording, people who write or act out samples, a model that makes them up or a supplier; and for a source weighed and not taken, the reason |
| Data not to be held | the data concern people, or hold something not everyone may see | what may be held and used and on what ground, what is removed or changed, who may see the rest, and where it may be kept |
| Fairness | the model decides on people or treats groups of them differently | the groups between which its behaviour has to be balanced, and what the data have to hold for that |
| Terms of use | the data come from someone else | what the project has to be allowed to do with them, such as train, change, keep or pass on, and for how long |
| Form | a program or another party hands the data over | the format, the fields with their values, and what comes with the data, such as their origin |
| Going on | what the data show changes, or the model is to go on learning | how often or on what occasion fresh data are needed, from where, and what becomes of the older ones |
| Keeping | a rule, an agreement or the project limits how long the data are kept | until when, and who deletes them |
| Getting them | always | who gets, makes or labels what, by when, and what it takes in time or money |
| Proof | always | how one sees for each requirement that it is met, and who looks |
| Risks | it is not certain that the data can be had | what can keep them away, such as the cost, the dependence on a source or an answer that does not come, and what is done then |
| Shortfall | a requirement is not met or cannot be | which, what this means for the model, and who decided what about it |
| Changes | the requirements changed after they were agreed | what, when and why, and who was told |
