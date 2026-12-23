# Example of a process description

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A process of a small team, kept as a page in the repository:

````markdown
# Review of a change

Version 3, in force from 2027-02-22 by the decision of Olga Smirnova.
Change from version 2: a first answer the same working day. Changes had waited too long; see the improvement plan of 2027-02-15.

The review is there so that no fault reaches the hotels that a second person would have seen, and no change waits without need.

## What it reaches

- Every change in `main` has been understood by someone who did not write it.
- Faults found are corrected before the merge, or stand in an issue.
- The author knows within a working day whether the change can go in.

## Where it begins and ends

It begins when the author asks for the review. By then the pipeline has passed, and the request names its issue and says what the reviewer should look at closely.
It ends when the change is merged or withdrawn.

## Who

| | |
|---|---|
| The author | asks, answers, corrects. For a change an agent wrote, the person who gave it the work |
| The reviewer | reads, asks, approves. Petr Ivanov for the changes of Elena Volkova, and she for his; Olga Smirnova when one of them is away |

## What is done

- **Look over**, the same working day. Is it clear what the change is for? Can it be read in a sitting? If not, it goes back at once: with a question, or to be split.
- **Read**, within a working day after that. Does it do what the issue asks for, and nothing else? What happens at midnight, with two at the same moment, when the payment fails? Would the tests notice?
- **Answer.** Each remark says whether the merge waits for it.
- **Correct.** The author answers each remark. What is not corrected now becomes an issue, if the reviewer agrees.
- **Approve and merge.** The reviewer approves the version that goes in. The author merges.

The look over comes first, so that nobody waits a day to hear that a change is too large. The rest goes back and forth as it needs.

## What comes in, what goes out

| Needed | From |
|---|---|
| the change, in a merge request | the author |
| the criteria | the issue |
| a run without errors | the pipeline |

| Given | For |
|---|---|
| the change in `main`, corrected by the remarks | the next release |
| the remarks and answers, in the request | whoever asks later why |
| issues for what was put off | Elena Volkova, who puts them in order |

When a change alters an answer of the API, the calendar team is asked in `#calendar` before the approval. They have promised an answer within two working days.

## How well

| | Expected | Before version 3 |
|---|---|---|
| Half of the changes are merged, counted from the request | within 2 working days | within 4 |
| Errors found by hotels for a release | no more than 3 | 3 for 1.5.1 |

These values serve the aim of "How we work": the hotels get what they ask for in weeks and can rely on the service.

## Otherwise than here

- A change of a text or a comment: looking over is enough.
- A critical problem: merged by the word of a maintainer, reviewed the next working day.
- A change of the way guests sign in or pay is always read in full, however small, by two people.

An agent may read a change first and leave remarks. It does not approve.

No answer by the end of the day, or no agreement on a remark: ask Olga Smirnova.
````
