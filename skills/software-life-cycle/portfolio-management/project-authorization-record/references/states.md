# States of the authorization

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> InForce: Enter afterwards
    Draft --> Draft: Ask again
    Draft --> InForce: Authorize
    Draft --> Refused: Refuse
    Draft --> Refused: Withdraw
    Refused --> Draft: Take up again
    InForce --> InForce: Extend
    InForce --> InForce: Change
    InForce --> Suspended: Suspend
    InForce --> Lapsed: Lapse
    Suspended --> InForce: Resume
    Suspended --> Ended: End
    Lapsed --> InForce: Extend
    Lapsed --> Ended: End
    InForce --> Ended: End
    Ended --> [*]
    Refused --> [*]
    InForce: In force
```

| State | The authorization |
|---|---|
| Draft | is written and not decided on, and nothing is spent or promised by it but what it takes to write it |
| In force | is what the project works by, up to the point it names |
| Refused | was not given, and is kept with the reason |
| Suspended | rests by a decision; what is needed to keep the results safe goes on, and nothing else |
| Lapsed | has run out by its day, its event or its money while the project is not finished, and no new work is begun by it |
| Ended | gives no authority any more, and is kept as long as someone may ask by what right the project acted |

## Transitions

Move the authorization between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for whoever proposes the project or is to lead it | a project was chosen, or someone is asked to begin with something that takes more than their own time | a draft with what is known, what is open marked, and the lead asked whether they take it on |
| Ask again | the agent | no answer has come by the day the work would have to begin | the one who decides told what the waiting costs, or the day of the project moved |
| Authorize | whoever may start projects; the agent, who records it | the draft passes the checks of `SKILL.md`, the one who is to lead it and those who give people or money have agreed, and it is presented for the decision | the decision recorded, the lead, the team and those who give something told, and the project entered as under way where the projects are listed |
| Refuse | whoever may start projects; the agent, who records it | the project is not wanted, or not now | the reason and what would change it recorded, and those who counted on it told |
| Withdraw | whoever proposed the project; the agent, who records it | it is no longer wanted by those who asked for it | the reason recorded, and what was held free for it given back |
| Take up again | the agent, for whoever proposes it | what stood against it has changed | a draft that says what is different now |
| Enter afterwards | whoever may start projects; the agent, who records it | work is found under way that nobody has authorized, and it is to go on | what was done and spent so far written down, and the authorization given from that day on; until then the work rests or goes on by the word of someone who may give it |
| Extend | whoever authorized it; the agent, who records it | the point it names is reached or near, and the project is still worth it | the next point, the means for it and the day recorded, and the team told |
| Change | whoever authorized it; the agent, who records it | the lead, the means, the scope, the period or a condition changes, or the lead leaves | the change with its reason and its day, those who plan by it told, and the plan brought in line |
| Suspend | whoever authorized it; the agent, who records it | something else needs its people, or it is doubtful whether it is to go on | until when or until what it rests, what is kept safe meanwhile, and who tells those who wait for its results |
| Resume | whoever authorized it; the agent, who records it | the reason for the pause is gone | what still holds of means, period and people, and what changes |
| Lapse | the agent | the day, the event or the money it goes to is reached without a new word | the lead and the one who authorized it told, with what is unfinished and what it takes |
| End | whoever authorized it; the agent, who records it | the results are accepted, the project is stopped, or it rested or lapsed and is not taken up again | the day recorded, what is left of the means given back, the rights given for it taken away, and the lead released |

Where whoever authorized the project is gone, the word of whoever may start projects now takes the place of theirs.
