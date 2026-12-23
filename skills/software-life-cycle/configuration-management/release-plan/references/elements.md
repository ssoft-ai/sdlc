# Elements of a plan

An element belongs in the plan where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The form leaves out: Release strategy, Release rules, Resources, Tracking, Risks.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the plan, report an element as missing only by these rules, and hold the plan against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product and the releases the plan covers; the version of the plan with its date; who keeps it; and, where its readers worked by the version before, what is different for them now |
| Releases | always | each release planned, by the identifier the project's scheme gives it, with its kind, such as major, feature, corrective or emergency, its purpose, and the state of its plan, with the decision where one set it |
| Release content | always | for each release, the functions it brings, changes or removes; the configuration items it holds, with their versions once fixed; each request or report it answers, such as a change request, a modification request or a problem report; and each requirement it satisfies |
| Known errors | an error or a problem known in the release will remain in it | each, with its effect on the users and its workaround where there is one |
| Associated elements | the release needs or changes an element beside its software, such as hardware, another system, the user documentation, an operating procedure or a service level agreement | each such element, what changes in it, and by when it is ready |
| Dates | always | the date or the event each release is due at; the steps that lead to it, with their dates, their order and what each depends on; and each period in which no release is made, where there is one |
| Release criteria | always | the criteria the release meets before it is approved, such as the presence of its required elements, the completeness of the product and its documentation, the adequacy, the coverage and the results of the tests, the limit of open defects, the state of the changes it holds, the version stated in the files of the product and the monitoring in place for what it changes; or a reference to the product release criteria |
| Duties | always | who prepares the release, who approves it, who carries out each step, and who decides to stop it or to take it back |
| Resources | the release needs people, tools, environments or a budget the project does not already hold for it | each such resource, by when it is needed, and who provides it |
| Provision | always | how the release is built, packaged and provided to those it is for, such as through a package registry, a deployment to an environment or a delivery to the acquirer, and to whom it goes at first where not to everyone at once |
| Verification and acceptance | always | how it is established, once the release is provided, that it is complete and works, and who accepts it |
| Taking back | always | how an unsuccessful release is taken back or corrected, on which signs, within what time and up to which step, or what is done where it cannot be |
| Risks | a risk is known | each risk and potential problem of the release, with its response |
| Communication | someone beyond the team has to know of it | who is informed of the release, when and by what, such as the users, the customer and the support personnel, and the training they need |
| Tracking | the state of the release is kept outside the plan, or other changes are under way beside it | where the state of the release is kept, and how it is coordinated with the changes still under way |
| Release strategy | more than a release is planned, and no strategy stands apart | the needs and the goals the releases serve; the ways weighed, such as few large releases or many small ones, with the criteria; the way chosen, and why; and each constraint or risk of it, with what is done about it |
| Release rules | the plan is where the project sets the rules for its releases | how often releases are made and of which kinds, with what each kind is, the emergency ones included; who may release into each environment; how changes are grouped into a release; which steps are automated; and how a release is verified and accepted |
