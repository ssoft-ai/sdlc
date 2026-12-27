# States of the request

## States

```mermaid
stateDiagram-v2
    [*] --> Submitted: Submit
    Submitted --> Evaluated: Evaluate
    Evaluated --> Approved: Approve
    Approved --> Verified: Verify
    Verified --> Approved: Return
    Verified --> Closed: Complete
    Evaluated --> Submitted: Rework
    Approved --> Submitted: Rework
    Verified --> Submitted: Rework
    Evaluated --> Closed: Reject
    Approved --> Closed: Reject
    Verified --> Closed: Reject
    Closed --> [*]
```

| State | The request |
|---|---|
| Submitted | carries a proposed change, recorded; the evaluation of the change as the request now holds it is not complete |
| Evaluated | holds the evaluation and the category of the change, submitted to the party that decides it; no decision on its current evaluation approves or rejects it |
| Approved | holds a change a decision in force approves; its implementation, as it now stands, is not verified |
| Verified | holds a change implemented and verified; the change is not yet in each baseline or release the Decision places it in |
| Closed | is no longer worked on: the change is in each baseline or release the Decision places it in, or the request is rejected; kept as a record |

## Transitions

Move the request between its states only by the transitions below, recording with each its new State and its date.
Record a decision on the request that neither approves nor rejects it, such as a deferral to a later release, under Decision, the request keeping its state.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Submit | the agent, or whoever else records the request, such as its requester | a change of a configuration item or of an accepted output is sought, such as a problem report reaching Analysed with a response that needs the change, a modification request reaching Approved, a decision, a review, an explicit request of the user | the request in the place the project keeps its change requests, holding its parts as far as Checks |
| Evaluate | those who evaluate the request, the agent among them | the request is analysed, evaluated and categorized as the step Evaluation of `configuration-management` requires, and the impact of its change evaluated as the steps from Impact to Process as a system require | the category and the evaluation recorded, and the request submitted to the party that decides it, as the step Approval requires |
| Approve | the party that decides the request, such as a configuration control board the strategy names or the process that owns the output the change concerns; the agent, who records the decision | a decision approves the change the request holds | the Decision recorded, and the request passed to the processes that implement the change, among the receivers `configuration-management` names for the change request |
| Verify | the agent, with the verification process | the change is implemented in each item the Decision names, and the verification required before it enters the next baseline the Decision places it in, as the step Verified of `configuration-management` requires, has passed, such as the review of the changed code and its tests | what was changed, where and in which version recorded under Done, with a reference to the results of the verification |
| Return | the agent | before the change is in each baseline or release the Decision places it in, it is found not to meet the Decision, or its verification no longer holds, such as where a configuration audit or a release criterion fails on it | the finding recorded under Done, and the implementation open to change under the Decision in force |
| Complete | the agent, through the configuration management process | the change verified enters each baseline or release the Decision places it in, such as by the merge into the line of development the project releases from and the approval of the release that carries it | the day and the baseline or the release that carries the change recorded under Done, the change traced to the request, its implementation and its release, as the step Traced of `configuration-management` requires |
| Reject | the party that decides the request; the agent, who records the decision | a decision rejects the request, an approved request included, before its change is in each baseline or release the Decision places it in, such as where the change is no longer needed, as when the problem report it serves is closed without its resolution or the modification request it serves is closed without its completion | the decision, its reason and the day recorded under Decision |
| Rework | the agent | before a decision on the current evaluation, the change asked for or what its evaluation rests on changes, such as where the requester changes the request; or a decision returns the request to evaluation, such as where its implementation finds that the change approved cannot be made as approved | the reason recorded with the evaluation, and the evaluation open to revision; a Decision recorded earlier kept on record, no longer in force |

Where the request is a merge request, its host holds what these transitions record: the review the decision, the checks the verification, the merge the completion.
Write neither the decision nor the merge into its description.
