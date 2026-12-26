# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Begin
    Draft --> PointsOpen: Name what is open
    PointsOpen --> Draft: Settle
    Draft --> Closed: Close
    PointsOpen --> Dropped: Drop
    Draft --> Dropped: Drop
    Closed --> Closed: Supplement
    Dropped --> [*]
    Closed --> [*]
    PointsOpen: Points open
```

| State | The record |
|---|---|
| Draft | is being formed, and the agreement still binds |
| Points open | names what keeps the agreement open, with whoever settles it |
| Closed | says that nothing is known to be owed but what goes on by the agreement itself, such as secrecy, and is kept |
| Dropped | was given up, as the agreement goes on, and is kept with the reason |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | the last duty of the agreement is about to be done, its term is about to end, or a side ends it | each duty of both sides entered from the text of the agreement and its changes |
| Name what is open | the agent | a duty is not done, or a side claims something | each open point entered, both sides told, and agreed how and by when it is settled |
| Settle | whoever the point names; the agent, who records it | the point is done, the side it is owed to has let it go, or the other side does not answer and whoever speaks for the project has decided how to go on | what came of it entered, with the evidence |
| Close | the party that speaks for the project in the agreement; the agent, who records the decision | the checks of `SKILL.md` pass and no point is open | the decision recorded, the other side told, and those who keep the money, the contracts and the project told |
| Drop | the agent, on the decision that drops it | the agreement is prolonged, or its end is taken back | the reason recorded, with the new term |
| Supplement | the agent | something comes up afterwards, such as a late bill or a copy of data that was found | what it is and what was done added with its date, and the other side told |
