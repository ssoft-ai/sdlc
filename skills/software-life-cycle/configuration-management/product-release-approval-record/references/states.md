# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Prepared: Prepare
    Prepared --> Prepared: Prepare
    Prepared --> Approved: Approve
    Prepared --> Refused: Refuse
    Approved --> Revoked: Revoke
    Approved --> [*]
    Refused --> [*]
    Revoked --> [*]
```

| State | The record |
|---|---|
| Prepared | presents a release for the decision |
| Approved | lets the state it names go out, and no other |
| Refused | keeps why the release did not go out |
| Revoked | keeps an approval that no longer lets anything go out, with the reason |

## Transitions

Move the record between its states only by the transitions below.
Where a decision on a Prepared record neither approves nor refuses the release, such as a hold, record it under Decision.
The record stays Prepared.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | a release is ready to be checked against its criteria, or a result in a Prepared record is no longer true | every criterion with its result, and the release presented for the decision where none covers it yet |
| Approve | the party that decides on the releases of the project; the agent, who records the decision | the record passes the checks of `SKILL.md` | the decision recorded, and those who carry out the release informed |
| Refuse | the party that decides on the releases of the project; the agent, who records the decision | the party decides that the release does not go out | the decision recorded with what has to change |
| Revoke | the party that decides on the releases of the project; the agent, who records the decision | a decision ends the approval or puts the approved release on hold, such as after an error found in it, or approves another state in its place | the decision recorded with its reason, and those who carry out the release informed |
