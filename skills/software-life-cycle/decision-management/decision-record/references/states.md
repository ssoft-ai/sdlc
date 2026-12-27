# States of the record

## States

Where the project records a changed decision in the record of the earlier one, take the version before the change as the earlier record, superseded by the version after it, and keep it: the history of the record gives its identifier, its mark as superseded and the reference to the later record.

```mermaid
stateDiagram-v2
    [*] --> Proposed: Propose
    [*] --> Accepted: Accept
    Proposed --> Accepted: Accept
    Proposed --> Withdrawn: Withdraw
    Accepted --> Accepted: Update
    Accepted --> Superseded: Supersede
    Accepted --> Retired: Retire
    Withdrawn --> [*]
    Superseded --> [*]
    Retired --> [*]
```

| State | The record |
|---|---|
| Proposed | holds a decision prepared for the decision maker and not yet taken |
| Accepted | holds a decision taken and in force; the work the decision opens is done to it |
| Withdrawn | holds a decision never taken, as it is no longer needed or the decision maker declines it; kept as a record |
| Superseded | holds a decision a later decision takes the place of; no longer in force, kept as a record |
| Retired | holds a decision no longer in force with no later decision in its place; kept as a record |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Propose | the agent | a decision is ready for the step Presentation of `decision-management` and is to be presented in its record | the record in the place the project keeps its decisions, holding what is known for each part of the form before the decision is taken, presented to the decision maker |
| Accept | the decision maker, who selects the alternative; the agent, who records the selection | the decision maker selects an alternative | the record in the place the project keeps its decisions, holding what is known for each part of the form, and passed to the receivers `decision-management` names for it |
| Update | the agent | an unresolved action of the record is resolved, the step Tracking reports on the decision, or a later decision changes a part of it | the action marked resolved, how the problem was resolved recorded with the reason for the decision, or the part marked as changed with a reference to the later record, and no other element changed |
| Withdraw | the decision maker, who drops the decision; the agent, who records it | the circumstances no longer require the decision, or the decision maker declines to take it | the record marked withdrawn with the reason, kept where the project keeps its decisions |
| Supersede | the agent | a later decision record that takes the place of the decision is accepted | the record marked superseded, with a reference to the later record, kept where the project keeps its decisions |
| Retire | the agent | the decision ceases to apply and no later decision takes its place | the record marked no longer in force with the reason, kept where the project keeps its decisions |
