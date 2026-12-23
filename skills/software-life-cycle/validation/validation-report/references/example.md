# Typical validation report

Follow the form of the example below, and replace the content with that of the trial at hand.

````markdown
# Can receptionists book for a group while the caller waits?

The page "Group booking" of the Booking API, build `2.1.0-beta.1`, tried from 15 to 17 February 2027 by six receptionists of three hotels, two of them in their first year. The notes are in the folder of the trial.

**Yes, at the desk: 5 of 6 booked the group within 5 minutes and alone, as many as were needed.** By the plan the page goes into 2.1.0. We propose to correct 1 below before, as it cost the sixth the time. Olga Smirnova decides on 19 February.

## What counted

| | Came out | Met |
|---|---|---|
| at least 5 of 6 book a group of eight within 5 minutes, without help | 5 of 6, in 2:40 to 4:30; the sixth took 7:10, with a hint | yes |
| no room is booked twice or on a wrong day | none was | yes |

## What went wrong

| | Happened to | In use | Proposed |
|---|---|---|---|
| 1. They looked for how two share a room, which stands behind "More" (#98) | 3 of 6; it cost one of them 4 minutes | the caller waits, or two single rooms are booked | show the choice beside each room |
| 2. To take a room off they first opened the booking of a single guest (#97) | 4 of 6, all of whom found the way | up to two minutes are lost | leave it as it is |

Why 1 happens is a guess: in their own system the choice stands beside the room.

After the correction, two other receptionists book a group with shared rooms by 24 February; each has to manage within 5 minutes and alone.

## What the trial does not show

- Elena Volkova played the caller, and no guest stood at the desk: how long a real call takes stays unknown.
- Five of six is the least that was asked for; how many of all receptionists will need longer, six people do not tell.
- Nobody tried it on the screen of a phone; whether it can be used there stays unknown.
````
