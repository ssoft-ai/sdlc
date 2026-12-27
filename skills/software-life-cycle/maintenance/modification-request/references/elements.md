# Elements of a modification request

An element belongs in the request where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The need, its impact and criticality and a workaround stand under What is needed, the expected response under Done when, the analysis, the requirements and the recommendation under Options, and the planned release, the confirmation and the closure under Decision; a related request or report is named where it bears on one of them.
The form leaves out: Responsible, Attachments.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the request, report an element as missing only by these rules, and hold the request against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier no other modification request of the project carries, with the tracking information the means the request is kept in hold for it, and a title naming the modification asked for and what it concerns |
| Requester | always | the company or the person who initiated the request, or the process that passed it, and how to reach them |
| Dates | always | the date the request was opened; the date it was assigned, where it is; and the date of each later transition, the confirmation and the closure among them |
| State | always | the state of the request, under the name `references/states.md` gives it or under the name the means the request is kept in give the same state |
| Responsible | the request is assigned | the person or the group responsible for the request |
| Classification | always | a correction or an enhancement, the type of maintenance - corrective, adaptive, perfective or preventive -, and what the request concerns, such as the software, its operation or its documentation, by the categories the project sets; set when the request is submitted, and confirmed or corrected by the step "Analysis of the kind" of `maintenance` |
| Priority | always | the priority of the request on the scale the project sets, such as a priority or a severity; set when the request is submitted, and confirmed or corrected by the analysis |
| Description | always | the modification asked for, and the need or the purpose it serves |
| Configuration | always | the release and the version of the system in use the request concerns, and the configuration of the requester's installation where it bears on the request |
| Affected systems | always | the systems, the elements of the system and the interfaces with other systems the request concerns |
| Impact | always | the impact the requester expects on the work of the existing systems, of making the modification and of leaving it unmade |
| Criticality | always | how critical the request is to the requester, such as for the performance, the safety or the security of their work, and why |
| Expected response | always | the response the requester expects and the requirements for closing the request, such as the date the modification is needed by or the condition under which the requester accepts it |
| Requirements | always | the requirements and the standards the modification is to meet, each referred to where it is recorded, and, once the request is analysed, the firm requirements the analysis sets for the modification |
| Attachments | information on the request stands outside it, such as a request for proposal, a log or a sketch | each item, attached or referred to |
| Related | the request relates to a problem report, another request or a change request | a reference to each, such as the problem report the request relates to, the related modification requests and the change requests passed for the modification |
| Workaround | the request is a correction | the means of working around the problem until the modification is in use, provided to the operator or the users, or the finding that none exists; or a reference to the problem report that holds it |
| Analysis | the request is analysed | the results of the steps from Analysis to Options of `maintenance`, as the step Record of analysis records them, the options evaluated among them; or a reference to the analysis report where it holds them |
| Recommendation | the request is analysed | the approval of an option or the rejection of the request recommended, with its grounds |
| Decision | a decision on the request is taken | each decision taken on it, such as the option approved, the rejection of the request or the stop of its modification, with who decided, when and why; or a reference to the configuration record or the decision record that holds it |
| Planned release | the modification is planned for a release | the release |
| Confirmation | the modification is confirmed | the date of the confirmation, and a reference to the test results it rests on |
| Closure | the request is closed | the date, and how the request was closed: completed, with a reference to the acceptance record and the release or the version that carries the modification; by the decision the Decision records; or consolidated, with a reference to the request kept |
