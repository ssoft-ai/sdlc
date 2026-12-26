# States of the guide

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    InForce --> Ended: End
    Draft --> Dropped: Drop
    Ended --> [*]
    Dropped --> [*]
    InForce: In force
```

| State | The guide |
|---|---|
| Draft | is being written, and nothing is moved or deleted by it |
| In force | is what everyone stores, fetches and sends by |
| Ended | covers nothing any more, as what it covered was passed on or destroyed, and is kept as long as somebody may ask what became of it |
| Dropped | was given up before it came into force, with the reason |

## Transitions

Move a guide between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | something has to be kept or sent and nothing says how, or somebody asks where it is | a draft holding the elements known, with what nobody could answer marked as open |
| Put in force | the party that answers for the items; the agent, who records it | the draft passes the checks of `SKILL.md`, and each way of getting something back has been tried once | the decision with its date, and the guide where those who need it can reach it, also when the stores cannot be reached |
| Revise | the agent, for a correction; the party that answers for the items, for what is kept, where, how long and who may reach it | a store, a tool or a rule changes, a check or a restore fails, or somebody could not find something by the guide | the change with its reason, those told who work by the guide, and what lies in the stores already brought in line or left on purpose |
| End | the party that answers for the items; the agent, who records it | nothing is kept by the guide any more | it noted what became of the items, and where |
| Drop | the party that answers for the items; the agent, who records it | the items are not kept after all, or another guide covers them | the reason recorded |
