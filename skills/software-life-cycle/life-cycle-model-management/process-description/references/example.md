# Typical process description

Follow the form of the example below, and replace the content with that of the process at hand.

````markdown
# Review of a change

In force since 22 February 2027 by the word of Olga Smirnova. It keeps from the hotels the faults a second person sees, without a change waiting longer than it must.

## What it reaches

- Somebody who did not write it has understood each change.
- Each fault found is corrected, or stands in an issue.
- The author knows by the next working day what stands in the way of the change.

## Where it begins and ends

It begins when the author asks for the review. By then the pipeline has passed, and the request names the issue and what to look at closely. It ends when the change is merged or withdrawn.

## Steps

The author of a change an agent wrote is whoever gave it the work. Petr Ivanov reviews what Elena Volkova writes, and she what he writes.

| | Who | What | Handed on | By when |
|---|---|---|---|---|
| 1 | the author | asks for the review | the request, assigned to the reviewer | |
| 2 | the reviewer | looks it over first, so that nobody waits a day to hear that it is too large: is it clear, and can it be read in a sitting? | if not, back to step 1, with a question or to be split | the same working day |
| 3 | the reviewer | reads it: does it do what the issue asks and nothing else, also at midnight, with two at the same moment, when a payment fails? Would the tests notice? | remarks, each saying whether the merge waits for it | the next working day |
| 4 | the author | corrects or answers each remark; what is put off becomes an issue, if the reviewer agrees | the new version, assigned to the reviewer again, back to step 3 for what is new | |
| 5 | the reviewer | approves the version that goes in | the approval | with the last remark settled |
| 6 | the author | merges | the change in `main`, for the next release | |

## When it goes otherwise

- A change of a text or a comment: step 3 falls away.
- A critical fault: Olga Smirnova has the correction merged at once, and it is read the next working day.
- An answer of the API changes: the author asks the calendar team in `#calendar`, who answer within two working days, before step 5.
- A change to signing in or paying, a critical one too, never goes in before both others have read it whole. An agent may leave remarks, and never approves.
- No answer in time, or no agreement on a remark: Olga Smirnova reviews or decides.
````
