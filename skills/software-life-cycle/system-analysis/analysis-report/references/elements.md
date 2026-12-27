# Elements of an analysis report

An element belongs in the report where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The conclusions stand in the answer, the assumptions, the sensitivity and the risks under When it no longer holds, the scope under How it was found, an alternative dropped and an earlier analysis with the results; what is found of a market or of data for a model is the result. An analysis another process calls for, such as of a deviation, takes the same form.
The form leaves out: Needs of the analysis, Terms, Changes.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the report, report an element as missing only by these rules, and hold the report against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | a title that names the question, the date, the state where it is not plain, and an identifier where the project gives one |
| Performed by | always | who did the analysis, for which organization where that is not plain, and who else contributed, such as an expert asked |
| Question | always | the question, who asked it, which decision depends on it and who takes it, and the goals and the accuracy the answer needs |
| Answer | always | the answer in a sentence or a few, and how sure it is |
| Scope | always | what was analysed, in which version and environment, and what was left out |
| Method | always | how the results were obtained, with the tools, the models and their versions, so that another can repeat it; why this method, where another was at hand; and why a model can be relied on here |
| Data | always | the data used, their origin and their date, and where the raw data and the scripts are kept |
| Assumptions | the analysis rests on a condition nobody has checked | each condition taken as true without a check, who agreed to it, and what changes where it does not hold |
| Criteria | alternatives are compared or ranked, or a result is judged | each criterion with its limit or its weight, those by which alternatives were taken in or left out included |
| Results | always | what was found, with units and with the spread or the uncertainty, the results that speak against the answer included |
| Alternatives | alternatives were considered | each one with its results, and for each one dropped the reason |
| Sensitivity | the answer depends on a value that is uncertain or can change | how the answer changes with it |
| Market | a market is analysed | the opportunities and the time they are open, what drives the business, the costs and the benefits, the possible customers and what marks them, the restrictions, such as by regulation, and the product proposed with its target date |
| Data for a model | the data an AI model is built or tested with are analysed | whether their quantity, their completeness, their distribution and the edge cases in them fit what the model will meet in use; the bias and the signs of poisoning found; which features serve the model; and which other data or processing it needs |
| Earlier analyses | an earlier analysis bears on the question | the reference, and each difference from its results with the reason, or that the reason is not known |
| Conclusions | always | what follows from the results, and what does not |
| Risks | acting on the answer can do harm where it is wrong, or something known beyond the assumptions can make it wrong | each risk, and what would show it |
| Recommendations | the results call for something to be done | what is recommended and why, and who decides on it |
| Needs of the analysis | the analysis brought about requirements for a tool, an environment or a part of the system | each one, and whom it was passed to |
| Terms | a term can be read in different ways | its meaning |
| Changes | the report changed after it was issued | what changed, when and why |
