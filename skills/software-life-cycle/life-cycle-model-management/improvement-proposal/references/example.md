# Example of an improvement proposal

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A proposal that came out of an assessment, kept as an issue in the tracker:

````markdown
# Someone reads each change of the terminal before it goes in

Lena Brandt and Elena Volkova, 2028-02-18, label `how-we-work`. Carried out, see the end.

**Petr Ivanov reads each change of the terminal before the merge, and Nora Lindqvist when he is away.** Please decide on 2028-02-21: the terminal goes to a second hotel on 2028-04-10.

## What goes wrong

6 of the last 10 changes of the terminal were read by nobody but me, by the assessment of this month. 2 of them concern the giving of a key.
On 2027-12-14 I changed how the terminal asks the dispenser, and the notice "empty" no longer came. I saw it in the workshop the next day, by luck: the dispenser happened to run empty. At the Lindenhof a guest would have stood at night before a screen that says "your key is coming".

**Why.** "Who does what" says that nobody approves their own change, but for the terminal it names nobody who could. I work alone, and nobody else has its repository open. It is not a matter of time: Petr Ivanov read each change I asked him about within a day.

## What it brings

A second person sees what I no longer see, before a guest does. And someone knows the terminal when I am ill. It serves what we owe the hotels: no guest is left without help.
We can tell by two things: every change since the beginning has been read, and we count the faults found in reading.

**If we leave it,** the same can happen in two hotels in place of one, each two hours away.

## What it costs

| | |
|---|---|
| Petr Ivanov | a day to get to know the terminal, then about 2 hours a week, by his own estimate for 3 changes a week |
| Nora Lindqvist | half a day to get to know it |
| me | a change waits up to a working day |

It could go wrong in this way: Petr Ivanov does not know the device, and says yes to what he does not understand. So for the first month I go through each change of the dispenser with him.

It concerns the terminal alone. "Review of a change" then holds for it too, with an exception for a fault at night, as it has for the Booking API.

## Instead

- An agent approves the changes. We turned that down for the Booking API in February 2027, as nobody could say which are small enough. It can read first and leave remarks.
- Only the changes that touch the keys are read. Cheaper by half; but the change of December did not look as if it touched them.

## Decision

2028-02-21, Jonas Weber: accepted as proposed, since a fault at night leaves a guest without a key. Petr Ivanov and Lena Brandt carry it out by 2028-03-06. Olga Smirnova gives the time.

## Done

2028-03-06: "Review of a change", version 6, holds for the terminal. Since 02-28 Petr Ivanov has read all 5 changes and found a fault in a message on the screen. On 2028-04-03 we look at it again, before the second hotel.
````

A proposal to take up something new, put off:

````markdown
# A staging of its own for each change

Nora Lindqvist, 2027-11-15. Put off until 2028-03-06.

The platform team tries out a way to start the whole service for a single change, with an address of its own. The reviewer sees the change run, and nobody waits until staging is free. We should be among the first to try it.

- **Today:** for 3 of my last 10 changes the reviewer waited for staging, half a day each. I do not know how it is with the others.
- **What is known of it:** the calendar team has used it since October and is content; it takes 4 minutes to start. It has not been tried with a database of our size.
- **We would need:** 2 days of Petr Ivanov, 12 EUR a month, and `hotel-samples` in place of the copy of the real data.
- **Left as it is:** about a day of waiting a month.
- **May go wrong:** it is still a trial of the platform team, who may end it.
- **To try it small:** a month, only for changes of the booking pages.

Olga Smirnova, may we try it in January?

> 2027-12-06, Olga Smirnova: not yet. A day a month does not pay for 2 days of work on something that may end. I look at it again on 2028-03-06, when the platform team has decided whether it stays. If it does, I am for the small trial.
````

A proposal as it is raised, with what is known:

````markdown
# Two of us answered the same hotel today

The Seeblick got a mail from Elena Volkova and from me within ten minutes, with different days. I think that we do not see who has taken a request. Could the tracker show it?
Nora Lindqvist, 2027-10-18
````
