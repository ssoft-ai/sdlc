# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Prepare an audit
    InForce --> InForce: Conclude an audit
    InForce --> InForce: Revise
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and gives no one the right to audit |
| In force | is what the audits are held by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | has no audit left to hold, and is kept with the records of its audits |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | audits are asked for, or an agreement or a rule the records state calls for them | a draft holding what is known for each part of the form, with the days still to be agreed marked as such |
| Put in force | the party that asked for the audits; the agent, who records the decision | the draft passes the checks of `SKILL.md`, and those audited have given their answer to it, and have agreed where the audit cannot be held without that | the decision recorded, and the auditors and those audited told their days |
| Prepare an audit | whoever leads the audit; the agent, where the user has it do so | the time the course names before an audit is reached | the day, the questions, the records, the people and the access confirmed with those audited, and each departure from the plan noted |
| Conclude an audit | the agent | the report of an audit is issued, or the audit was given up | the day and the reference to the report, or the reason, entered in the plan, and the audits to come looked at anew by what this one showed |
| Revise | the party that asked for the audits; the agent, who records the decision | an audit has to move, or its subject, its criteria or the order no longer fits, such as after a serious problem | the change recorded with its reason and the decision, the earlier text retrievable, and the auditors and those audited told |
| Drop | the agent, on the decision that drops it | the audits are no longer wanted | the reason recorded, and those already told informed |
| End | the agent | the last audit is concluded, or a decision ends the audits or puts another plan in its place | the end recorded with its date, and each open finding passed to whoever follows it |
