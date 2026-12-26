# States of the report

## States

```mermaid
stateDiagram-v2
    [*] --> Gathering: Begin
    Gathering --> Gathering: Ask
    Gathering --> Draft: Evaluate
    Draft --> Issued: Issue
    Issued --> Issued: Look again
    Issued --> Issued: Correct
    Issued --> Answered: Answer
    Answered --> Answered: Look again
    Answered --> Answered: Correct
    Gathering --> Dropped: Drop
    Draft --> Dropped: Drop
    Issued --> [*]
    Answered --> [*]
    Dropped --> [*]
```

| State | The report |
|---|---|
| Gathering | is not written yet; what it needs is asked and noted |
| Draft | is being formed from what was gathered |
| Issued | is with those who decide on the training |
| Answered | holds what they decided, and is kept to compare the next with |
| Dropped | was given up, as nobody is going to decide by it |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | a training is to be evaluated, at best before it begins | it is settled what is compared, what is asked, when and of whom, and how things stood before is noted as far as it is known |
| Ask | the agent, or whoever teaches | the training ends, or the time has come to see what is done at work | the answers with the one who evaluates, and nobody else |
| Evaluate | the agent | the answers are in or their date has passed, or a decision on the training waits for it | a draft holding the elements known |
| Issue | the agent | the draft passes the checks of `SKILL.md`, and those who can be recognized in it have seen it | the report with those who decide, and what it says told to those who took part |
| Look again | the agent | the effect at work can be seen better than at the issue | what was found added with its date, and those told whom it makes decide otherwise |
| Correct | the agent | an error is found after the issue | the correction noted, and those who decided by the report told |
| Answer | those who decide on the training; the agent, who records the answer | they have the report | the decision recorded, and the training plan and the material changed by it |
| Drop | the agent, on the decision that drops it | nobody is going to decide by it | the reason recorded |
