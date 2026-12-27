# Tests a person carries out

The form of `SKILL.md` and `references/example.md` are for tests a tool runs, and so are the rules on running alone, in any order and in parallel, on restoring after each test case and on seeing one fail.
The form below is also for tests a tool runs where a document of them is asked for; the document then names the tool and refers to the tests.

## Form

Use these parts and no others, unless the project sets another form:

| Part | Holds |
|---|---|
| Title with an identifier, lines below it | which requirements of which software a pass shows met; when it is run, by whom, until when, each where that is settled, or where the project records it |
| Before the run | the environment, the version tested and how one reads it, the test data, the state to begin from, and what the tester does to set each up |
| Steps, numbered | what is done and what one sees; once, where the cases differ only in their values |
| Cases, a table | in the order they are run: a short identifier, what is tested, the input values, the expected result; what a single case needs besides, such as the case it rests on |
| Passed when | what has to hold for a case and for the whole, with the tolerance |
| When something goes wrong | a problem foreseen and what to do; when to go on or stop; where a failure is recorded; which cases are run again after a correction |
| After the run | what is restored or removed |

- Say in a sentence by what the cases were chosen, where the table does not show it.
- For a qualification test say also who attends, what stays unchanged during the run and what is kept of it.
- Refer to what stands elsewhere, such as a plan or a file of test data, with the limits within which the data hold.

## Rules

- Word what is expected so that two testers write down the same.
- Have each case begin in the state the one before leaves, or say how the tester gets to its state; name the case it rests on.
- Count a case not run, or whose result nobody saw, as not passed.
- Where a step cannot be carried out as written, have the tester note it, and count the cases it stops as not run.
- Where the software, its settings or the data change during the run, begin anew.
- You should leave to a tool what a tool can check.

## Checks

- Go through the document as a tester who did not write it: it can be set up, carried out and evaluated from what it holds and refers to alone.

## Example

````markdown
# TP-3: Book a room

A pass shows that the Room booking service, through its web client, keeps F-1, a slot of 15 to 480 minutes, and F-2, no overlap. Run on staging for each release candidate before the decision to release it, by a tester of the Reservation API team.

## Before the run

- The start page shows the version of the candidate. Note it in the test log.
- Run the job `load-staging-data`. It leaves the rooms R-305 and R-306 without a booking from 12 to 14 January 2027.
- Set the browser to the time zone Europe/Berlin; in another one the slots shift.
- Sign in as `test.booker`. No other test runs on staging until the end.

## Steps, for each case

1. Open the start page, and choose the room and 12 January. You see its bookings of that day.
2. Enter start and end, and confirm. The slot is booked or rejected, as the case expects.
3. Open the day again. A slot booked stands there once, a slot rejected does not.

## Cases

The limits of F-1, a minute past each, and midnight, where slots were wrongly rejected before.

| Case | Tests | Room | Slot | Expected |
|---|---|---|---|---|
| 1 | F-1 | R-305 | 10:00 to 10:15 | booked |
| 2 | F-1 | R-306 | 10:30 to 10:44 | rejected |
| 3 | F-1 | R-305 | 11:00 to 19:00 | booked |
| 4 | F-1 | R-306 | 11:00 to 19:01 | rejected |
| 5 | F-2, after case 1 | R-305 | 10:00 to 10:30 | rejected |
| 6 | F-1, across midnight | R-306 | 23:00 to 01:00 of the 13th | booked |

The test has passed when steps 2 and 3 show in every case what is expected.

## When something goes wrong

- **A booking you have not made, or the candidate or its settings change during the run:** load the data again and begin anew.
- **Another result than expected:** note it in the test log, report it with the label `test-incident`, and go on. After its correction run the whole test again.
- **A step that cannot be carried out:** stop, and note the cases left as not run.

## After the run

Run `load-staging-data` again. It removes the bookings made.
````
