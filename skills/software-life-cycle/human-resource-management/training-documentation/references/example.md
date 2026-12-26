# Example of training documentation

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The material of a session, kept beside the runbook it practises:

````markdown
# The first hour of an alarm

For whoever goes on call for the Booking API. Version 1, in use since 2027-06-28, for version 2.2 of the service and the runbook of 2027-06-14. Questions: Petr Ivanov, 555-0117.

Afterwards you can tell from the board what is wrong, follow the runbook under time pressure, and decide whether to wake someone.
You need to have read the runbook once, and to be able to work in a terminal.
Two hours and a half; at least two people, one of them has been on call before.

## Set up, 15 minutes before

- Staging runs, and `https://staging.booking.example/health` answers `ok`. **Never do these exercises on production. The address in the terminal has to begin with `staging`.**
- Everyone has the role `booking-operator` on staging.
- The one who teaches has the page "Faults to make" open. It has the commands that cause and undo each fault, and the three pictures for part 1. Both stand beside this page, in `docs/training/`.

## 1. Look before you act, 30 minutes

The board shows four curves: requests, errors, time to answer, disk. Most faults show in two of them, and which two tells where to look.

| Errors | Time to answer | Often |
|---|---|---|
| up on one instance | as usual | that instance |
| up on both | as usual | the database refuses, such as with a full disk |
| up on both | up | the database is slow, or something it waits for |

**Exercise.** On your screen are three pictures of the board from past alarms. For each, write down in two minutes what you would look at first. Then compare.

<details><summary>What it was</summary>

A: an instance that had lost its connection. B: the full disk of 27 January. C: nothing of ours; the platform was moving servers. If you wrote "restart" for B, you are in good company: that is what we did, and it cost 9 minutes.

</details>

## 2. By the runbook, 60 minutes

**Exercise.** An alarm comes to your phone. Bring the service back by the runbook. Say aloud what you do; the other writes down the times. You are done when the errors are below 1 % for 5 minutes and a test booking goes through.

Then change places. The second fault is another one.

People get stuck here:

- They skip the first step and restart at once. Read the line of the alarm first, even if you know it.
- `clean-dumps` asks nothing before it deletes. Look at `backup list booking` first, each time.
- It works again, and they stop. The runbook says when it is over.

## 3. Wake someone or not, 30 minutes

**Exercise.** Decide for each, in half a minute, and say why. It is three in the morning.

1. An instance fails, the other holds.
2. The hotel Lindenhof cannot book. The board is green.
3. You have tried for 15 minutes, and it is no better.
4. Someone writes that they could see the bookings of another hotel.

<details><summary>What we would do</summary>

1. Restart it by the runbook, and let everyone sleep. 2. Look into it, since a guest may be waiting; wake no one yet. 3. Close the booking pages and call Petr Ivanov. The runbook says 15 minutes, and it means it. 4. Act at once, as "How we protect the data of the Booking API" asks: stop it first, such as by withdrawing the key, and keep the logs. Then wake Olga Smirnova, 555-0111.

</details>

## Afterwards, 15 minutes

Undo the faults by the page "Faults to make", and see that `health` answers `ok`.
Each one says what is missing in the runbook. Write it into an issue before you leave the room.

To look things up: the runbook, and "How we handle problems". No one expects you to know them by heart.

## For the one who teaches

- Begin with your own worst night. It takes five minutes, and helps more than the table.
- In 2, choose the full disk first and an instance second. Do not help for the first ten minutes, unless someone is about to delete something.
- Short of time: leave out picture C and the questions 1 and 2.
- It has been reached when each has brought back their fault within 20 minutes and has answered 3 and 4 as we would. Tell them; Olga Smirnova writes it into the training record.
````
