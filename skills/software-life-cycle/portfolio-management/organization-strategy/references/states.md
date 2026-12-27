# States of the strategy

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Draft: Ask again
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Confirm
    InForce --> InForce: Change
    InForce --> InQuestion: Question
    InQuestion --> InForce: Confirm
    InQuestion --> InForce: Change
    InForce --> Superseded: Supersede
    InQuestion --> Superseded: Supersede
    InForce --> Ended: End
    InQuestion --> Ended: End
    Superseded --> [*]
    Ended --> [*]
    Dropped --> [*]
    InForce: In force
    InQuestion: In question
```

| State | The strategy |
|---|---|
| Draft | is being thought about, and no project is chosen by it |
| In force | is what projects, plans and means are chosen by |
| In question | still holds, while something it rests on is known to have changed; what cannot be undone waits for the answer |
| Superseded | is replaced by a later version, and is kept, since it tells why the projects of its time were chosen |
| Ended | holds no longer, as the organization or the project it was for has ended |
| Dropped | was given up before it came into force, and is kept where someone knew of it |

## Transitions

Move the strategy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, from what the lead of the organization and those who know the business say | nothing is written down and a choice needs it, or the time of the strategy in force runs out | a draft in which each goal and each limit comes from someone who may set it, and what the agent added is marked |
| Ask again | the agent | the lead has not answered, and a choice waits for it | the single goal or limit the choice depends on asked for, and the choice made by what was said on it or put off |
| Put in force | whoever leads the organization; the agent, who records it | the draft passes the checks of `SKILL.md`, those who answer for the goals agree with them, and it is presented for the decision | the decision recorded with its date, and everyone who chooses, plans or works by it told |
| Drop | whoever leads the organization | the draft is given up | the reason recorded, and those who knew of it told what holds |
| Confirm | whoever leads the organization; the agent, who records it | the day to look at it has come, or a question is answered, and it still holds | the day recorded below Looking at it, with how each goal stands |
| Change | whoever leads the organization; the agent, who records it | a goal is reached, missed or no longer wanted, a limit moves, or an answer to a question calls for it | the new wording with the reason and the day, the former one kept, and the projects that rest on it named to those who decide on them |
| Question | whoever notices it; the agent | something it rests on has changed, such as a law, a customer lost or money gone, or two goals prove impossible together | what has changed and which goals it touches told to whoever leads the organization, with a day for the answer |
| Supersede | whoever leads the organization; the agent, who records it | a strategy formed anew, such as for the years that follow, comes into force | the earlier one marked and retrievable, and each project chosen by it looked at against the later one |
| End | whoever takes the decision; the agent, who records it | the organization or the project ends, or goes over into another one | the day recorded, with what holds in its place for the work that goes on |
