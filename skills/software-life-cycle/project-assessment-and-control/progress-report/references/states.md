# States of the progress report

## States

The report holds the status as of its date: a later report on the same scope reports a later status and leaves it as it is.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Draft --> Archived: Archive
    Issued --> Issued: Issue
    Issued --> Issued: Correct
    Issued --> Archived: Archive
    Archived --> Archived: Issue
    Archived --> Archived: Correct
    Archived --> [*]
```

| State | The report |
|---|---|
| Draft | is being prepared as of its date, and not yet issued |
| Issued | has passed the checks of `SKILL.md` at its issue; kept where the project keeps its status, and made available to each party the transition Issue has brought it to; not archived |
| Archived | is archived as the step Archive of `project-assessment-and-control` requires, and retrievable; open to no change but a correction and the record of its issue |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent, or whoever the strategy for assessment and control names to report | a date or an event comes at which the strategy for assessment and control, the agreement, the procedures or a stakeholder calls for the status of the work, such as an agreed date of reporting, a milestone reached or missed, the material of a management review being prepared, a significant variance on which management is to be informed, the completion of a stage or of the project, or a question on where the work stands; and no report on the same scope holds the status as of that date | the report in the place the project keeps its status, holding its title |
| Issue | the agent, or whoever the strategy names to report | the report holds what its readers need and the checks of `SKILL.md` pass, and a party it is due to under the decisions taken has not received it, named by the strategy, the agreement, the procedures or a request, such as a reader within the project, organization management or the acquirer where the contract requires the report | the report made available to each such party, a party outside the project as the decision on bringing the report to it provides; to whom and when recorded where the project records it |
| Correct | the agent, or whoever the strategy names to report | the report is found not to hold the status as it stood as of its date, such as a value, a state or a cause recorded wrongly, or an element left out | the corrected text, checked by the criteria of `SKILL.md`, kept where the state of the report places it, the earlier text retrievable; what was corrected and when, named in the report beside its date; and the corrected text issued to each party the earlier text reached, a party outside the project as the decision on bringing the corrected text to it provides |
| Archive | the agent, through the information management process | the decision declaring the project complete is taken, or a date comes at which the contract or the project sets its reports to be archived | the report archived as the step Archive of `project-assessment-and-control` requires, and retrievable under its Identification |

Where the means the project keeps the report in do not show its state, record the state with it.
