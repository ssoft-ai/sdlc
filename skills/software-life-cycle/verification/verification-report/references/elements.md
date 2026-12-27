# Elements of a verification report

An element belongs in the report where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The criteria stand in the line below the title, the completion in the opening, the limits and the remaining risks under Not shown.
The form leaves out: Readiness, Operation and maintenance, Course, Measures, Reusable means, Sign-off, Corrections.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the report, report an element as missing only by these rules, and hold the report against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what was verified, with what it is for where the reader does not know it; in which exact state, such as a version, or a commit with the changes not yet committed, and with which hardware and manual operations where any took part; when, and by whom; and, for a report that is kept, who issued it and to whom |
| Conclusion | always | in the first lines, whether what was verified meets its criteria, or that the actions performed do not show it |
| Readiness | readiness for delivery is asked for | whether it is ready, with each condition left to acceptance |
| Operation and maintenance | the whole product or system was qualified | whether it can be operated and maintained |
| Criteria | always | what it was verified against, such as the requirements or the verification plan, by version |
| Results | always | each action performed, a test by its identifier, with its result and where its record is kept; and, where requirements were verified, each requirement as met, not met or not verified; and, where elements were integrated, those that enter the next baseline |
| Problems | an action did not pass, or an anomaly was met | each, with its effect, its state and its problem report or test incident report where there is one |
| Not verified | a part the plan or the request names, one left out included, was not verified, or its verification stopped before its end | each such part, with the reason and the risk it leaves |
| Limits | something limits what the results show, such as the environment, the data, the method or an assumption | each limit, with what cannot be concluded because of it |
| Course | the verification departed from its plan, was held up, or a decision was taken on it | each, with its reason, its effect and its solution |
| Completion | the plan sets completion criteria | each criterion, with whether it is met, and the reason where it is not |
| Measures | the readers steer the verification or the product by measures | the measures asked for, such as the coverage, the number of defects by severity or the effort |
| Remaining risks | a risk is left after the verification | each, with what it can cause |
| Proposals | the results call for something to be done | what is proposed, such as a correction, a repetition, an acceptance with a limit or a change of how verification is done; for a corrected version, each action it needs again; and, where the reader decides on it, what waiting means, such as a date that is missed |
| Reusable means | something made for the verification is kept for later, such as test data or an environment | what it is and where it is kept |
| Sign-off | someone has to confirm the results | who confirmed them, in which role and when, with the signature where one is required |
| Corrections | the report is corrected | each correction, with its reason and date |
