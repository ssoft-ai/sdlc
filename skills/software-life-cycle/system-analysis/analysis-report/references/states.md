# States of the report

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Issued: Issue
    Draft --> Dropped: Drop
    Issued --> Issued: Correct
    Issued --> Issued: Use again
    Issued --> Superseded: Supersede
    Dropped --> [*]
    Superseded --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed, and is no ground for a decision |
| Issued | is with those who asked, and can be relied on within its scope and its assumptions |
| Dropped | was given up, as nobody needs the answer any more |
| Superseded | does not hold or has been replaced by a later analysis, and is kept with a word on that |

## Transitions

Move a report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, or whoever does the analysis | the question and its scope are set | a draft holding the elements known, the question and the criteria first |
| Issue | the agent | the draft passes the checks of `SKILL.md`, and the assumptions have the agreement `system-analysis` requires or are marked as not agreed | the report with those who asked and those who decide |
| Drop | those who asked the question; the agent, who records it | the answer is no longer needed | what was found so far kept, where it can serve a later question |
| Correct | the agent | an error is found that can be put right from the data at hand, by the same method | the report corrected, the change noted below the title with its day, and those who relied on the former version told what it means for them |
| Use again | the agent | another question is to be answered by it | the scope, the assumptions and the versions compared with those of the new question, each difference named to those who ask, and said whether the answer holds for the new question, holds in part, or a new analysis is needed, and, where something it rests on has changed, whether it still holds for its own |
| Supersede | the agent | a later analysis gives another answer, or the answer no longer holds or never did, such as after a change of an assumption or an error in the method, and a correction does not mend it | the report marked with the reason, and with the reference to what replaces it where there is one, and those who relied on it told |
