# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> InReview: Begin
    InReview --> PointsOpen: Ask
    PointsOpen --> InReview: Answer
    InReview --> Decided: Decide
    Decided --> InReview: Review again
    InReview --> Withdrawn: Withdraw
    PointsOpen --> Withdrawn: Withdraw
    Withdrawn --> [*]
    Decided --> [*]
    InReview: In review
    PointsOpen: Points open
```

| State | The record |
|---|---|
| In review | is being formed, and the project has not bound itself |
| Points open | holds points the other side, or someone inside, has yet to answer |
| Decided | says whether the project binds itself and on which text, and is kept |
| Withdrawn | was given up, as nothing is agreed or offered, and is kept with the reason |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent, at the request of the user, or where a text that binds the project is about to be signed or sent | the text is at hand with its annexes | the version, the occasion and the reviewers entered |
| Ask | the agent, or whoever speaks with the other side | points are found that need an answer | the points sent as whoever speaks for the project has approved them, with the day an answer is needed |
| Answer | the agent | an answer or a new text has come, or the day named for it has passed | the answer, or that none came, entered with each point, and the new text compared as a whole with the one reviewed before |
| Decide | whoever may bind the project; the agent, who records the decision | the checks of `SKILL.md` pass, and no point is open on which the signature depends | the decision, the text it holds for and the risks accepted recorded |
| Review again | the agent | the text changes after the decision, or the agreement in force is to be changed or reviewed | the new occasion entered, and what was decided before kept |
| Withdraw | the agent, on the decision that withdraws it | the project or the other side gives up the agreement or the offer | the reason recorded |
