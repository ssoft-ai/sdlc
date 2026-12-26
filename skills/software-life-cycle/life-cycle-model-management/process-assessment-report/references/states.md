# States of the report

## States

```mermaid
stateDiagram-v2
    [*] --> Gathering: Begin
    Gathering --> Gathering: Record
    Gathering --> Draft: Rate
    Draft --> Gathering: Look again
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
| Gathering | holds the evidence as it comes in, and no value yet |
| Draft | holds the ratings, and is known only to those who assess and those assessed |
| Issued | is with those the plan names |
| Answered | holds what was decided on it, and is kept to compare the next with |
| Dropped | was given up with the assessment, and its evidence is kept or deleted as was settled with those who gave it |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | the plan is in force | a place for the evidence, in the order of the processes and the levels |
| Record | the agent, or whoever assesses | something was seen or said that bears on a value | it noted with where and when, as it was found and without a judgement |
| Rate | those the plan names as assessors | the evidence planned is there, or it is settled that no more can be had | a value with its grounds for each process, and what those who rated did not agree on settled by the evidence |
| Look again | the agent | a value has no evidence, or those assessed show that a fact is wrong | the evidence that is needed named, and who gets it |
| Issue | whoever leads the assessment; the agent, who hands it over | the draft passes the checks of `SKILL.md`, and those assessed could correct the facts | the report with those the plan names, and with nobody else |
| Correct | the agent, on the word of whoever leads the assessment | an error is found after the issue | the correction noted, and those who have decided by the report told what it changes |
| Answer | the sponsor; the agent, who records the answer | the sponsor has decided on the proposals | each decision recorded with who carries it out, each proposal taken passed on as an improvement, and those assessed told |
| Drop | the sponsor; the agent, who records it | the assessment is stopped | the reason recorded, and those told who gave evidence |
