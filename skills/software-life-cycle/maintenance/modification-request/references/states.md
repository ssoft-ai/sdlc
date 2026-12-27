# States of the request

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Submit
    Open --> Analysed: Analyse
    Analysed --> Approved: Approve
    Approved --> Confirmed: Confirm
    Confirmed --> Approved: Return
    Confirmed --> Closed: Complete
    Analysed --> Open: Rework
    Approved --> Open: Rework
    Confirmed --> Open: Rework
    Analysed --> Closed: Reject
    Approved --> Closed: Reject
    Confirmed --> Closed: Reject
    Open --> Closed: Consolidate
    Analysed --> Closed: Consolidate
    Closed --> [*]
```

| State | The request |
|---|---|
| Open | carries a request to modify the system in use, recorded; its analysis is not complete |
| Analysed | holds the analysis, the options and the recommendation; no approval of an option of its current analysis is recorded |
| Approved | holds the option approved; its modification is not confirmed |
| Confirmed | holds a modification carried out and confirmed; the approval of its completion is not obtained |
| Closed | is no longer worked on: the modification is completed, or the request rejected or its modification stopped, or another request carries it; kept as a record |

## Transitions

Move the request between its states only by the transitions below, recording with each its new State and its date.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Submit | the agent, or whoever else records the request, such as its requester | a request to modify the system in use reaches maintenance from the acquirer, a user or a process, such as an explicit request of the user or the analysis of a problem that calls for an enhancement | the request in the place the project keeps its modification requests, holding its parts as far as Done when, and the requester given the feedback the maintenance strategy or the problem management plan sets |
| Analyse | those who analyse the request, the agent among them | the steps from Analysis to Options of `maintenance` are complete for the request, and the step Record of analysis has recorded their results | the kind and the priority confirmed or corrected by the analysis, the options and the one recommended recorded, and the request presented to those who decide on it |
| Approve | the party that approves the option; the agent, who records the approval | the approval of an option of the request is obtained as the step Approval of `maintenance` requires | the Decision recorded |
| Confirm | the agent, with the verification process | the modification is carried out, and the step Confirmation of `maintenance` shows its criteria met, with each point of Done when | the day and the test results it rests on recorded |
| Return | the agent | the modified system is found not to meet the option approved, by the step Integrity review of `maintenance` or by the refusal of the approval of the completion of the modification | the finding recorded beside the confirmation, and the work under the option approved resumed |
| Complete | the party that approves the completion of the modification; the agent, who records it | the approval of the satisfactory completion of the modification is obtained, as the step Completion of `maintenance` requires | the day and the release that carries it recorded under Decision |
| Rework | the agent | a decision returns the request to analysis or makes the option approved no longer hold, such as the rejection of a change request the modification needs; or, before an option is approved, the analysis no longer holds | the reason recorded with the options, and the analysis, the options and the recommendation open to revision; a Decision recorded earlier kept |
| Reject | the party that decides on the options of the request; the agent, who records the decision | a decision rejects the request, approving none of its options, or stops the modification approved for it before its completion is approved, such as where its need is to be met by a new project of development | the Decision recorded with the day of the end |
| Consolidate | the agent | the request is found to ask for the modification another request that is not closed asks for, and that request is kept | what the request holds and the other lacks recorded in the other, which refers to the request, and the day of the end recorded |
