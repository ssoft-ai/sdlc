# Elements of a change request

An element belongs in the request where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Identification, Requester, Dates, State, Priority, Category and Responsible stand in the fields of the tracker where it has them; in a merge request, the host shows the decision and the implementation.
Rationale and Criticality stand under Problem, Description, Scope, Assumptions and constraints, Impact and Related under Changes, Implementation and Closure under Done.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only where an agreement, a standard or the user asks for it.
In a review of the request, report an element as missing only by these rules, and hold the request against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier no other change request of the project carries, with the tracking information the means the request is kept in hold for it, and a title naming the change and what it concerns |
| Requester | always | who raised the request - a person, a party such as the acquirer or a supplier, or the process that passed it - and how to reach them |
| Dates | always | the date the request was opened, and the date of each later transition, the approval and the closure among them |
| State | always | the state of the request, under the name `references/states.md` gives it or under the name the means the request is kept in give the same state, such as "new", "accepted" or "rejected" |
| Description | always | the change asked for and its purpose: the new or the changed item, service or function, the removal of an item, or the problem to be corrected |
| Rationale | always | the problem, the need for maintenance or the improvement desired that requires the change, and the benefits the change brings |
| Scope | always | each configuration item or accepted output the change adds, alters or removes, such as a contract, a system element, a service, hardware, software, an interface, an asset or documentation, with the version or the baseline it changes; and each system the change affects |
| Priority | always | the priority of the request on the scale the project sets |
| Criticality | always | how critical the request is, such as for the operation, the safety or the security of the systems it affects, and why; and the date by which the change is needed, where it is |
| Assumptions and constraints | always | each assumption the request rests on, with its basis, and each constraint the change is bound by, such as a date, a cost or an interface to be kept; or the finding that none holds |
| Impact | always | the impact the requester expects of the change on the operation of the existing systems and on the related documentation, or that none is expected; and, where the requester estimates it, on the schedules, the costs, the products and the testing |
| Related | the request reflects or relates to another request, a report or a decision | a reference to each, such as the problem report whose response needs the change, the modification request whose approved option it carries, the decision or the review that calls for it, a request of a customer or a user for assistance or advice that it reflects, and the related change requests |
| Category | the request is evaluated | the category the step Evaluation of `configuration-management` gives the request, on the scheme the project sets, such as by the kind and the extent of the change |
| Evaluation | the request is evaluated | the results of the steps from Evaluation to Need against impact of `configuration-management`: the analysis of the change; each item and product it affects and the resources it needs; its impact on the project's plans, costs, benefits, risks, quality and dates, where it has one, with the risks forecast and the analysis of the process as a system; and the comparison of the need for the change with its impact, where it is made |
| Responsible | a performer is assigned | the performer responsible for presenting and implementing the change, as the step Performer assigns it |
| Decision | a decision on the request is taken | each decision taken on it, such as its approval, its rejection or its deferral, with who decided, when and why, and, for an approval, the items the change is approved for and each baseline or release it is to enter; or a reference to the configuration record or the decision record that holds it |
| Implementation | the change is implemented in an item | each item changed, with the version that holds the change and where it was made, such as a merge request; the verification of the change, with a reference to its results; each baseline or release that carries the change, once it enters it; and each finding that returned the change to its implementation |
| Closure | the request is closed | the date, and how the request was closed: completed; or rejected, by the decision the Decision records |
