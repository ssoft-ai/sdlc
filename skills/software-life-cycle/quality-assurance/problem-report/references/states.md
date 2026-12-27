# States of the report

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Report
    Open --> Analysed: Analyse
    Analysed --> Deferred: Defer
    Deferred --> Open: Resume
    Analysed --> Resolved: Resolve
    Analysed --> Open: Rework
    Resolved --> Open: Rework
    Resolved --> Closed: Close
    Analysed --> Closed: Close without resolution
    Deferred --> Closed: Close without resolution
    Open --> Closed: Consolidate
    Analysed --> Closed: Consolidate
    Deferred --> Closed: Consolidate
    Closed --> [*]
```

| State | The report |
|---|---|
| Open | carries a problem reported and entered into the problem resolution process; its analysis is not complete |
| Analysed | holds the analysis of the problem and the response agreed; a temporary solution may stand |
| Deferred | holds a problem whose resolution a decision has deferred |
| Resolved | holds a problem whose resolution is carried out and checked by a review; the evaluation of the resolution is not complete |
| Closed | is no longer worked on: the problem is resolved, closed without its resolution, or carried in another report; kept as a record |

## Transitions

Move the report between its states only by the transitions below.
Consolidate closes no problem: the problem stays in the report kept for it, and is resolved there.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Report | the agent, or whoever else detects the problem | a problem, a nonconformity included, is to be entered into the problem resolution process, and no report of the project that is not closed carries it | the report in the place the project keeps its problem reports, holding its parts as far as Seen in |
| Analyse | those who analyse the problem, the agent among them; the parties concerned, who agree the response, the agent presenting it for their agreement and recording the answer | the analysis the step Analysis of `quality-assurance` requires is complete, the response determined and its agreement recorded | the cause, the fix agreed and what keeps the problem from coming back recorded in the report |
| Defer | the party that decides on the problem; the agent, who records the decision | a decision defers the resolution of the problem | the decision recorded, with who took it, its reason and the release, the date or the condition on which the resolution resumes |
| Resume | the agent | the release, the date or the condition the decision to defer names is reached, or a decision resumes the resolution | the reason recorded beside that decision, and the analysis open to revision |
| Resolve | the process that owns what changes, which carries out the actions as the step Response of `quality-assurance` states; the agent, who records the solution | the actions that eliminate the problem are carried out and their implementation is checked by a review, such as the change a change request carries made and verified | the permanent solution, the version that carries it and the state of each corrective action recorded |
| Rework | the agent | the analysis or the response agreed no longer holds, such as where a change request the response needs is rejected, a new occurrence changes the cause or the impact, or the evaluation of the resolution finds a criterion not met | the reason recorded with the cause, and the analysis and the response open to revision |
| Close | the agent | the evaluation the step Evaluation of the resolution of `quality-assurance` requires shows each of its criteria met | the day and what the evaluation showed recorded as the outcome |
| Close without resolution | the party that decides on the problem; the agent, who records the decision | a decision accepts the problem as it is or closes it without its resolution, such as on an analysis that finds no nonconformity | the day, the decision, who took it and its reason recorded as the outcome |
| Consolidate | the agent | the report is found to carry the problem of another report of the project that is not closed, and that report is kept for the problem | what the report holds and the other lacks recorded in the other, which refers to the report among those it consolidates, and the day and a reference to the report kept recorded as the outcome |
