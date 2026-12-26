# Elements of a data set description

An element belongs in the description where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The owner, the grounds, the influences, the labels and the made-up samples stand with their source or step under How it came to be; what the set stands for and its faults under What to mind; the sensitive data, the keeping and what uses the set in the last part.
You may have a generative model write metadata from the patterns it finds in the data; say who checked them.
In a review, say from the description alone what the set may be used for.
The form leaves out: Differences, Written by a model, Features, End.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the description, report an element as missing only by these rules, and hold the description against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the name of the set and the version described, so that it can be told from every other state of the files, such as by a tag or a digest; its date and its state |
| Use | always | which model or question it was made for and what each part is used for, such as training, choosing among candidates or testing; and what it must not be used for |
| Samples | always | what a sample is, how many there are, of which kinds and in which shares, and each field with its meaning, its unit and the values it can take |
| Parts | the set is divided | each part with its samples, how it was divided, and what keeps the parts apart |
| Place | always | where the data lie, in which format, and how they are read |
| Origin | always | where the samples first came from, such as a system, a recording, a supplier, people who wrote them or a model that made them up, and from which time |
| Owner and grounds | always | who the data belong to, why and on what ground they were collected or made, and the terms they are used under |
| Influences | always | the people, the organizations, the systems and the ways of working that had a hand in the data, and how that can show in them, such as who chose the samples or who is missing among them |
| Labels | samples carry an output that somebody or something gave them | who or what gave it, by which instructions and in which version, how far those who gave it agreed, and what was checked |
| Made-up samples | some of the samples were made up or derived from others | which, how and by whom or by what, and how they are told from the others |
| History | always | each step from the origin to the present state in its order, with what it took out, added, changed or moved, where the data were stored then, when, and by whom or by which script in which version |
| Scripts | a program extracts, prepares or loads the data | each, with where it is, how it is run again, whether it then gives the same result, and how it was tested |
| Features | values are derived from the data for the model to take in | each with its meaning, what it is worked out from, and the reason it was taken |
| What it stands for | always | which cases of the use the set represents and in which way it departs from them, such as in its shares, and which cases it does not hold |
| Faults | always | what the data were checked for and with what result, and each fault known, such as wrong labels, with what it means for the use, such as for what a model learns and what a test on it shows; or that none is known |
| Sensitive data | the data concern people, or hold something not everyone may see | what of it is in the set, what was taken out or changed and how that was checked, who may read the rest, and how it is protected |
| Used by | a model was trained, chosen or tested on the set, or another set was made from it | each by its version, with the part it used |
| Differences | an earlier version exists | what is different and why, and whether results on both can be compared |
| Upkeep | always | who looks after the set, and whom one tells of a fault |
| Keeping | always | until when or up to what event the set is kept, by which rule, who deletes it, and where copies are |
| Written by a model | a model or an agent worked out a part of the description from the data | which part, and who checked it |
| End | the version was replaced, withdrawn or deleted | when and why, what takes its place, and what became of the copies and of what was made from it |
