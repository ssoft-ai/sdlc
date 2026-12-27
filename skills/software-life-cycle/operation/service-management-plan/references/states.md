# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the service is run by, or brought into use by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | has done its work or was replaced, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for a plan, or agrees to one where a service is run without one or is about to be brought into use; or `operation` has the operation strategy recorded | a draft holding what is known for each part of the form, and what nobody answers for marked |
| Put in force | the party that answers for the service; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision and the means granted recorded, and everyone with a duty in the plan told |
| Revise | the party that answers for the service; the agent, who records the decision | a change of the plan passes the checks of `SKILL.md` and is presented for the decision, such as after a failure, a new promise to the customers or a change among those on duty | the change recorded with its reason and the decision, the earlier text retrievable, and those whose duty changes told before it does |
| Drop | the agent, on the decision that drops it | the service is not brought in, or the plan is no longer wanted | the reason recorded, and those who had agreed to a duty told |
| End | the agent, on the decision that ends it | the service it covers ends, another plan takes its place, or the service it brings in is accepted and in use | the end recorded with its date, and what goes on taken into the plan the service is then run by |
