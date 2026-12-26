# States of the record

## States

The states below belong to a single evaluation; the record holds them one after the other.

```mermaid
stateDiagram-v2
    [*] --> Expected: Set the expectations
    Expected --> Expected: Note
    Expected --> Expected: Change the expectations
    Expected --> Draft: Evaluate
    Expected --> [*]: Give up
    Draft --> Given: Give
    Draft --> [*]: Give up
    Given --> Given: Follow up
    Given --> Given: Correct
    Given --> Disputed: Dispute
    Disputed --> Given: Settle
    Given --> [*]: Delete
```

| State | The evaluation |
|---|---|
| Expected | has not been made yet; the person knows what is expected, and what bears on it is noted |
| Draft | is being prepared, and is known only to those who prepare it |
| Given | was talked over with the person, and is what decisions may rest on |
| Disputed | is held to be wrong by the person, and no decision rests on what is in dispute |

## Transitions

Move an evaluation between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Set the expectations | whoever leads the person, with the person; the agent, who records them | the person takes a role, or a new period begins | the expectations recorded and in the hands of the person |
| Note | whoever leads the person; the agent, who records it | something happens that bears on an expectation, or the organization has decided on a disciplinary measure | what happened and when entered, and the person told at the time |
| Change the expectations | whoever leads the person, with the person; the agent, who records it | the work asked for changes | the change recorded with the date from which it holds, the work before it judged by what held then |
| Evaluate | the agent, or whoever leads the person | the period ends, the person changes the role, or a decision on them waits for it | a draft with what speaks for and against each expectation, and the questions for the talk |
| Give up | whoever leads the person | the person leaves before the evaluation is given, and nothing rests on it | the notes and the draft deleted |
| Give | whoever leads the person; the agent, who records it | the draft passes the checks of `SKILL.md` | the talk held, the judgement given, the word of the person and what was agreed entered, the record in the hands of the person, and the drafts and notes deleted |
| Follow up | those who took something on; the agent, who records it | something agreed is done or its date has passed | its state entered, and what is overdue put to whoever leads the person |
| Correct | whoever leads the person; the agent, who records it | a fact is found wrong | the correction noted, a judgement that rested on it given anew, and those told who decided by it |
| Dispute | the person | they hold the evaluation to be wrong, and a talk has not settled it | the objection recorded in their words and passed to someone other than the one who judged |
| Settle | the one the organization has named for it, other than the one who judged | the objection is with them and both sides have been heard, or the person takes it back | the result recorded with its reason, the evaluation changed where it was wrong, and the person told |
| Delete | whoever keeps the records | the time of keeping has ended | the evaluation gone, copies included |
