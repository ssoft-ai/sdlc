# States of the report

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> HandedOver: Hand over
    HandedOver --> InTest: Take in
    HandedOver --> Refused: Refuse
    InTest --> Refused: Refuse
    Refused --> HandedOver: Hand over again
    HandedOver --> HandedOver: Correct
    InTest --> InTest: Correct
    InTest --> Closed: Close
    Closed --> InTest: Test again
    Closed --> Closed: Correct
    Draft --> Withdrawn: Withdraw
    HandedOver --> Withdrawn: Withdraw
    InTest --> Withdrawn: Withdraw
    Refused --> Withdrawn: Withdraw
    HandedOver --> Replaced: Replace
    InTest --> Replaced: Replace
    Refused --> Replaced: Replace
    Closed --> Replaced: Replace
    Withdrawn --> [*]
    Replaced --> [*]
    Closed --> [*]
    HandedOver: Handed over
    InTest: In test
```

| State | The report |
|---|---|
| Draft | is being written, and nobody tests by it |
| Handed over | has reached the testers, who have not looked at the item yet |
| In test | is the one the tests are run by |
| Refused | came back, as the item cannot be tested as it is, with the reason |
| Closed | has had its tests; it is kept as long as their results, and serves again where the same item is tested again |
| Withdrawn | is not to be tested by any more, with no newer item in its place |
| Replaced | has given way to the report of a newer item, and is kept with a reference to it |

## Transitions

Move a report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an item is to go to the tests | a draft holding the elements known |
| Hand over | the agent, once those whose agreement it needs have agreed | the item is finished as far as the report says, and the draft passes the checks of `SKILL.md` | the item in the place the report names, and the report with the testers |
| Take in | the one who leads the tests, or the tool that runs them | the testers turn to the item | the version compared with the one that is there, and the day noted below the report |
| Refuse | the one who leads the tests | the item is missing, is another version, does not start, or lacks what the tests need | the reason with the one who handed it over, and results already found kept with the version they are about |
| Hand over again | the agent | what was missing is there, and the item itself is the same | the report brought up to date, and the testers told |
| Correct | the agent | the report is found wrong, or something becomes known about the item | the correction visible as one, and the testers told, who decide which results it touches |
| Replace | the agent | a newer version of the item goes to the tests | the newer report naming this one, and the testers told which tests are to be repeated |
| Withdraw | the one who answers for the item; the agent, who records it | the item is not to be tested any more | the testers told to stop, with the reason, and results already found kept |
| Close | the one who leads the tests; the agent, who records it | the tests it was given for are done or ended | the place of the results noted below the report, and a thing sent back or kept as the report says |
| Test again | the one who leads the tests; the agent, who records it | the same version is to be tested again, such as after a fault of the environment | the day and the reason noted below the report, and whoever handed it over told |
