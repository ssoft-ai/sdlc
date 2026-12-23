# Typical training documentation

Follow the form of the example below, and replace the content with that of the training at hand.

````markdown
# The first hour of an alarm

Afterwards you can tell from the board what is wrong, bring the service back by the runbook, and decide whether to wake somebody. For whoever goes on call for the Booking API; you have read the runbook and can work in a terminal. Two hours, in pairs. In use, for version 2.2. Questions: `#booking`.

## Set up, 15 minutes

- `https://staging.booking.example/health` answers `ok`.
- **Work on staging only. The address in your terminal begins with `staging`.**

## 1. Look before you act, 25 minutes

| Errors | Time to answer | Often |
|---|---|---|
| up on one instance | as usual | that instance |
| up on both | as usual | the database refuses, such as with a full disk |

So when only instance 2 shows errors, you look at its log first.

**Your turn.** You have two pictures of past alarms. Write down what you would look at first.

<details><summary>What it was</summary>

A: an instance had lost its connection. B: a full disk. Did you write "restart"? So did we, for nothing: the disk is as full afterwards.

</details>

## 2. By the runbook, 45 minutes

`clean-dumps` deletes without asking. Look at `backup list booking-production` before you run it.

**Your turn.** An alarm comes. Bring the service back, and say aloud what you do; your partner writes down the times. It has worked when the errors stay below 1 % for 5 minutes and a test booking goes through. Then change places, for another fault.

Most get stuck because they restart at once. Read the line of the alarm first.

## 3. Wake somebody or not, 20 minutes

**Your turn.** It is three in the morning. Decide, and say why.

1. An instance fails, the other holds.
2. You have tried for 15 minutes, and it is no better.

<details><summary>What we would do</summary>

1: restart it by the runbook, and let everybody sleep. 2: close the booking pages and call Petr Ivanov. Going on alone costs the hotels more.

</details>

## Afterwards, 15 minutes

See that `health` answers `ok` again. Write into an issue what the runbook lacked.

## For whoever teaches

- Send the set-up the day before.
- "Faults to make" holds the pictures, and how to cause and undo each fault. Take the full disk first, and undo each before going on.
- Do not help for the first ten minutes, unless somebody is about to delete something.
- Short of time: leave out picture A. Done early: a third fault.
- Reached: each has brought back their fault within 20 minutes and decided question 2 of part 3 as we would.
````
