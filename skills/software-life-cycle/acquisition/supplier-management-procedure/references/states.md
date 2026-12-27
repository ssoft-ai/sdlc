# States of the supplier management procedure

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The procedure |
|---|---|
| Draft | is being formed, and is not followed yet |
| In force | is followed |
| Dropped | was given up before it came into force |
| Superseded | is replaced by a later version |
| Ended | is no longer followed, and nothing replaces it |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the organization depends on suppliers and nothing says how they are dealt with | a draft holding the elements known |
| Revise | the agent | a supplier has failed in a way the procedure had no answer to, or the way of working has changed | a new version in Draft; the version in force stays so until then |
| Put in force | whoever answers for the purchases; the agent, who records the decision | the draft passes the checks of `SKILL.md` | the decision recorded, those who work with suppliers told, the suppliers told what changes for them, such as the address they write to, and the earlier version superseded |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | whoever answers for the purchases; the agent, who records the decision | the organization has no supplier it holds for, or a wider rule replaces it | the reason recorded, and those concerned told |
