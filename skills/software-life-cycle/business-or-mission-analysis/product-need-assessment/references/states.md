# States of the assessment

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Presented: Present
    Presented --> Draft: Return
    Presented --> Decided: Decide
    Draft --> Decided: Decide
    Draft --> Dropped: Drop
    Presented --> Dropped: Drop
    Decided --> Draft: Reopen
    Dropped --> [*]
    Decided --> [*]
```

| State | The assessment |
|---|---|
| Draft | is being worked out |
| Presented | waits for the decision |
| Decided | holds the solution selected, or that none was |
| Dropped | was given up before the decision, and is kept with the reason |

## Transitions

Move an assessment between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an assessment is asked for, or an analysis by `business-or-mission-analysis` has results to record | a draft holding what is known for each part of the form |
| Present | the agent | the draft passes the checks of `SKILL.md` | the assessment before those who decide, with the recommendation |
| Return | those who decide | they need to know more, or ask for another solution to be weighed | what is asked recorded, and the assessment in Draft |
| Decide | those who decide; the agent, who records the decision | the assessment is presented, or the decision was taken before it | the decision recorded, and those who take the work on, or who asked for it, told |
| Drop | the agent, on the word of those who asked for the assessment | the question is no longer open, such as when the problem has gone | the reason recorded |
| Reopen | the agent | what the decision rests on has changed | what has changed recorded, the earlier text and decision retrievable |
