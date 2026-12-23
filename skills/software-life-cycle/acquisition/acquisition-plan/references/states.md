# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Dropped --> [*]
    Completed --> [*]
    Stopped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and nothing is asked for or bought by it |
| In force | is being carried out |
| Dropped | was given up before it came into force, and is kept with the reason |
| Completed | has been carried out: what was to be obtained is accepted, paid for, and in the hands of those who run it |
| Stopped | was given up on the way, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | something is to be obtained and the way is not laid down yet | a draft holding what is known for each part of the form |
| Put in force | whoever decides on the money and the supplier; the agent, who records the decision | the draft passes the checks of `SKILL.md` | the decision recorded, and those who take part told |
| Revise | whoever put the plan in force; the agent, who records the decision | the plan has to change, such as when no offer keeps to the cost | the change recorded with its reason, and the earlier text retrievable |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Complete | the agent | what was obtained is accepted, paid for, and in the hands of those who run it | the plan compared with what came of it, and what was learned recorded |
| Stop | the agent, on the decision that stops it | the need has gone, or no way remains to meet it | the reason recorded, and what is owed under an agreement named |
