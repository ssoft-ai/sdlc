# Elements of a traceability record

An element belongs in the record where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The place, the making and the date stand in the lines below the title; the kind of a trace shows in its column; a trace in doubt stands among the gaps.
The form leaves out: Responsible.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the record, report an element as missing only by these rules, and hold the record against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Subject | always | the product and the version, the release or the baseline the traces hold for; where the record is a table or a report, its date too, its state where it is not plain, and an identifier where the project gives one |
| What is traced | always | which requirements are traced, to which kinds of items, such as needs, architecture, design, code, tests and delivered parts, and which are not, with the reason |
| Items | always | each item under the identifier it is found by where it is kept, and its version where the trace holds for that version only |
| Traces up | always | for each requirement the need or the requirement above it, or that it is derived, with the decision it comes from |
| Traces down | always | for each requirement the items that meet it and those that show it met |
| Other traces | a process has items traced of which none is a requirement, such as a design element to the architecture, a result of an analysis to the choice it supports, or a version to the environment it is installed in | each, in both directions |
| Kind of trace | it does not follow from the kinds of the items | what the trace says, such as derived from, meets or shows met |
| Part met | an item meets or shows only a part of the requirement | which part |
| Result | the verification or the validation has a result | the reference to it, and whether the requirement is shown met; a result from before the last change of the test or of what it tests shows only the earlier version, and is marked so |
| Gaps | a need is met by no requirement, a requirement has no trace up, or has no item that meets it or shows it met, or an item serves no requirement | each one, with the reason or with who decides on it |
| In doubt | an end of a trace has changed since the trace was last confirmed | a mark on the trace |
| Place | the traces stand in several places | where each kind is kept, and which place is right where they differ |
| Making | the record is made from other places | from what, how, and when it was last made |
| Responsible | several people keep it | who keeps which part |
