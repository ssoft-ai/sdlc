# States of the agreement

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Conclude
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The agreement |
|---|---|
| Draft | is being formed or negotiated, and promises nothing |
| In force | is what the service is run and judged by |
| Dropped | was not concluded |
| Superseded | is replaced by a later version |
| Ended | no longer holds, and nothing replaces it |

## Transitions

Move a version of the agreement between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for the side it works for | a service is to be used by others who rely on it | a draft with the points not decided yet marked |
| Revise | the agent, for the side that wants the change | a target no longer fits what the users need or what the service can do | a new version in Draft; the version in force holds until then |
| Conclude | the persons authorized by each side; for a published agreement, whoever answers for the service | the draft passes the checks of `SKILL.md` and the parties agree | the agreement of each side recorded, and those who run and support the service told |
| Drop | the agent, on the decision that drops it | the parties do not agree, or the service is not offered | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | the side that has the right to, or both | the service ends, or a side leaves it | the end told to the other side in the form agreed |
