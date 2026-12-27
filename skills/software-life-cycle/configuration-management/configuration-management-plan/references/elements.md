# Elements of a configuration management plan

An element belongs in the plan where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Identification, Lines of development, Baselines, Change control, Change records and Status accounting stand in the steps from a request to the baseline, and so do Activities; Classes of items, Substantial changes and Suppliers stand at the step where they go another way. Audits stand with the step they are made at, such as one of the release.
The form leaves out: Board, Measures, Means.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the plan, report an element as missing only by these rules, and hold the plan against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Scope | always | the product and the items the plan covers, and what is kept out of configuration management |
| Responsibility | always | who approves a change, a baseline and a release, who grants access to the items, who sees that the plan is followed, and how they relate to the others who work on the items, such as the suppliers |
| Board | a board or another group decides on changes | its purpose, its members and how they join it, what it may decide, how it works, and by which steps it accepts or refuses a request |
| Identification | always | how each kind of item, version, baseline and release is named, such as the scheme of version numbers and tags |
| Classes of items | items are handled differently by their kind | each class, what belongs to it, and how it is handled, such as by change control, by the rules of a release or by storage alone |
| Lines of development | the project develops in more than a line | each kind of line with its purpose, the line it starts from and the line it enters; how a line is named; and when it is deleted |
| Dependent lines | the project lets a line start from a line not yet merged | how such a line is moved once the line below it changes or is merged, and in which order the lines are merged |
| Rewriting | the means of version control can rewrite the history of a published line | which lines may be rewritten after publication, by whom and until when; for a baseline, that it is never rewritten without a decision |
| Baselines | always | each baseline the project establishes, the event or the criteria that establish it, and who is told when it is established or changed |
| Change control | always | how a change is requested, recorded, analysed for what it affects and approved; the checks that verify and validate it before it enters a baseline; and how it is combined with the baseline, such as by a merge commit |
| Substantial changes | changes go different ways by their weight | by what a change counts as substantial, and which way the changes of each weight go |
| Urgent changes | the project admits a change outside the regular control | what counts as urgent, who authorizes it, and what is made up for afterwards |
| Failed changes | always | how a change that fails once it is made is taken back or corrected, and who decides on it |
| Change records | always | the form of the record of a change, such as that of a commit message, how the record refers to the request, and how the configuration data are brought up to date once the change is made |
| Releases | the project makes releases | the criteria a release meets, the steps that make it, and who performs and who approves each; and where the product release information is kept, such as in a changelog |
| Activities | always | the activities and the procedures of configuration management, each with the time or the event it is performed at, what it starts from and what it leaves |
| Status accounting | always | where the status of the items and their changes is kept, how a change is followed from its request to its closure, and the reports of the status |
| Measures | the project follows how its configuration management goes | each measure that shows the state of its activities, with how it is obtained |
| Audits | always | the audits or other evaluations of the configuration, with their time or event, the criteria they are held against, and how a deficiency is recorded, reported and corrected; or the finding that none is needed |
| Storage | always | where and with which tool the items are kept, and how they are backed up, archived, retrieved and deleted, or a reference to the guide that holds it |
| Suppliers | the product holds items of suppliers | how their items and their changes are identified and taken over |
| Means | the work by the plan needs something not at hand, such as money, a tool or a skill | each, with what it costs and who provides it, training included |
