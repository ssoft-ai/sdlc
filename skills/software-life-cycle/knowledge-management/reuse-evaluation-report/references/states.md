# States of the report

## States

The use data are kept while reuse goes on; the states below belong to the report of a period.

```mermaid
stateDiagram-v2
    [*] --> Gathering: Begin
    Gathering --> Gathering: Record
    Gathering --> Draft: Evaluate
    Draft --> Issued: Issue
    Issued --> Issued: Correct
    Issued --> Answered: Answer
    Answered --> Answered: Correct
    Gathering --> Dropped: Drop
    Draft --> Dropped: Drop
    Issued --> [*]
    Answered --> [*]
    Dropped --> [*]
```

| State | The report |
|---|---|
| Gathering | is not written yet; the use, the cost and what users say are recorded for it |
| Draft | is being formed from what was gathered |
| Issued | is with those who steer the reuse |
| Answered | holds what they decided, and is kept to compare the next with |
| Dropped | was given up, as nobody is going to decide by it; the use data are kept |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | assets begin to be reused, or the former report is written | it is settled what is recorded, by whom or by which tool, and when the report is due |
| Record | the agent, or a tool | a product takes in an asset, changes its version or stops using it, or a user tells how it went | the use entered with the asset, the product, the version and the date |
| Evaluate | the agent | the report is due, or a decision on the reuse or an asset waits for it | a draft holding the elements known |
| Issue | the agent | the draft passes the checks of `SKILL.md`, and those whose estimates it gives have seen them | the report with those who steer the reuse and the managers concerned |
| Correct | the agent | an error is found after the issue | the correction noted, and those who have decided by the report told what it changes |
| Answer | those who steer the reuse; the agent, who records the answer | they have the report | the decision recorded with who carries it out, the reuse plan and the work on the assets changed by it, and the makers and users of the assets told what concerns them |
| Drop | the agent, on the decision that drops it | the program ended and nobody asks for the result | the reason recorded, and the use data kept with the assets still in use |
