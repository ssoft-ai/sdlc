# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    InForce --> Completed: Complete
    Draft --> Dropped: Drop
    InForce --> Dropped: Drop
    Completed --> [*]
    Dropped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being written; nobody has to keep a day free by it |
| In force | is what the reviews are held by, and shows which have been |
| Completed | has no review left to be held, and is kept as long as the project keeps its plans |
| Dropped | is not followed any more, as the work ended early or another plan took its place, with the reason |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | work begins whose results have to be judged before they are built on, or somebody asks which reviews are held | a draft holding what is known for each part of the form, with a proposal for each review |
| Put in force | the party that decides on the work the plan covers; the agent, who records it | the draft passes the checks of `SKILL.md`, and each person named has agreed to their days | the decision with its date, and the days with those who take part |
| Revise | the agent for a date within what was decided; the party that decides, for a review added, left out or given to others | the work or a date moves, a reviewer falls out, a risk comes up, or somebody asks for a review that is not planned | the change with its reason, and those told whom it concerns |
| Complete | the agent | the last review was held or left out | for each review its result or the reason it was left out, findings still open passed to those who follow them, and the figures, where collected, looked at |
| Drop | the party that decides on the work; the agent, who records it | the work is given up, or its reviews are planned elsewhere | the reason, the days given back, and findings still open passed on |
