# States of the review minutes

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Record
    Draft --> Approved: Approve
    Approved --> Distributed: Distribute
    Distributed --> Distributed: Distribute
    Distributed --> Distributed: Update
    Distributed --> Closed: Close
    Closed --> Closed: Distribute
    Approved --> Draft: Correct
    Distributed --> Draft: Correct
    Closed --> Draft: Correct
    Closed --> [*]
```

| State | The minutes |
|---|---|
| Draft | are being recorded or corrected; their current text is not yet approved as the record of the review |
| Approved | are agreed, by those the transition Approve names, as the record of the review as it was held - an agreement on the record, not an acceptance of what the review evaluated; their approved text is not yet distributed |
| Distributed | are approved and made available to the parties the transition Distribute names; not yet closed |
| Closed | are approved and distributed, and each action item they assign and each problem they hold is closed where it is tracked, or they hold none; kept as a record |

## Transitions

Move the minutes between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Record | the agent, or whoever the review names to record it | a review is held - its meeting under way or its comments given, such as in a merge request - and the process holding it records its results in review minutes, such as by the step Review minutes of `verification` | the minutes in the place the project keeps the records of its reviews, with their identification, the review, the product reviewed and the participants |
| Approve | the participating parties of the review, or whoever the rules of the project or of the process holding the review name to approve its minutes, who agree them; the agent, who records the approval | the minutes hold what the form asks for, the checks of `SKILL.md` pass, and the participating parties' agreement on the outcome of the review, the responsibility for its action items and their criteria for closure is recorded, as the process holding the review requires, such as by the step Agreed outcome of `verification` | who approved the minutes and when, recorded in the Outcome |
| Distribute | the agent, or whoever the process holding the review names | the minutes are approved, and a party they are to reach has not received them | the approved text made available as the process holding the review requires, such as by the step Distribution of `verification`, to the participating and the interested parties and to the receivers it names for the minutes, a party outside the project as the decision on bringing the minutes to it provides; to whom and when recorded where the project records it |
| Update | the agent | an action item, a corrective action or a problem the minutes hold changes its status, and the minutes do not show it yet, such as when the corrective action register shows an action item closed or re-planned or a problem report shows a problem resolved | the change, with its date, recorded against the item, and no other element changed |
| Close | the agent | each action item the minutes assign and each problem they hold is closed where it is tracked, such as in the corrective action register or a problem report, or the minutes hold none | the status of each action item and problem the minutes hold recorded as closed, and the minutes marked closed and kept where the project keeps the records of its reviews |
| Correct | the agent | the minutes are found not to record the review as it was held, such as a decision, an approval, a finding or an action item recorded wrongly or left out | the correction, its reason and who raised it recorded with the minutes, and the approved text kept as the record of the review until the correction is approved |

Where somebody has to act on the minutes before they are approved, and no rule of the project forbids it, send them the draft, marked as not approved, with the day until when a participant can object.

Where the means the project keeps the minutes in do not show their state, record the state with them.
