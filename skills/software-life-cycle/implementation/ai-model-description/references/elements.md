# Elements of an AI model description

An element belongs in the description where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Use, kind and the end stand in the lines below the title or in the parts; data, knowledge, a starting model and settings, with how they were found, stand with the part they went into, learning in use too; the choice stands below the experiments; sensitive data and the way to an answer stand under Making and running it; a correction stands with its day beside what it corrects.
A reference to another work product names its version, and what follows from it for the model; of what is not known, say where it was looked for.
The form leaves out: Differences.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the description, report an element as missing only by these rules, and hold the description against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the name and the version of the model, so that it can be told from every other, such as by a tag or a digest; the date and the state of the description |
| Parts | always | each part that has a say in the answer, such as the weights, the rules, the prompt, a threshold or a rule before or after the model, with its version and where it lies |
| Use | always | the task it was built for and who relies on its answers; what it takes in, what it gives out and what that means; and what it must not be used for |
| Kind | always | the kind of model and its algorithm or its method; for the model of a provider, the provider, and the name and the version it gives, or that it gives none |
| Choice | always | why this model was preferred, what else was weighed and why it was not taken, or that nothing else was, who decided it and when |
| Data | the model was trained, tuned, chosen or tested on data, or examples were put into its prompt | each set with its version and its part, and what it was used for |
| Knowledge | knowledge of the field went into the rules or the prompt, or guided the choice of the data | the version of the acquired knowledge or another source, how it was put into the model, and what of it was left out |
| Starting model | the model was built from another one | which, in which version, where it comes from and on which terms, what is known of the data it was trained on, and what was changed in it |
| Settings | values are set before the model is built or called, such as hyperparameters, a threshold or the parameters of a call | each value that bears on the result, and how it was found, such as by a search with its range and its measure |
| Experiments | something was tried on the way to the model | each with its day, the question, what was changed, the data, the result and what was concluded, those that failed among them; attempts of a kind may share a line |
| Results | always | what the model reached in its test, held against what is required of it, with the version, the data, the number of cases, the day and the settings; where it does better or worse, such as by kind of case; and how sure the values are |
| Way to an answer | always | how one tells which version gave an answer, how far one can tell why and by which means, and what is done where one cannot |
| Limits | always | where the model is known to err or was not tried, whom that harms and how, and what is done about it, such as a rule before it or a person who looks at the answer |
| Building again | always | what is needed to build the model or to call it again, such as the scripts, the environment, the machine, the access and the time; whether the same comes out; and what can put an end to it, such as data that are deleted or a version the provider ends |
| Running | always | where the model runs or is called, and what an answer takes in time and money, and in memory where the project runs it itself; and, where it runs in another form than it was built in, how it was shown to answer alike |
| Sensitive data | data on people or secrets went into the model or go to it in use | whether the model can give them away and how that was checked, where the inputs go, and who may have the model |
| Learning in use | the model goes on learning in use | from what, how often and within which bounds, and how the state it is in at a given time can be told |
| Responsible | always | who built the model, who answers for it, and whom one tells of an error |
| Differences | an earlier version exists | what was changed and why, and both results on the same data, or why there are none |
| Corrections | the description was changed after its release | what, when and why |
| End | the version was taken out of use, withdrawn or dropped | when and why, what takes its place, and what became of its files and of what relied on it |
