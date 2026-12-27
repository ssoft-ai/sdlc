# Typical process assessment report

Follow the form of the example below, and replace the content with that of the organization at hand.

````markdown
# How do our three teams review and release?

For Jonas Weber, 18 February 2028

**The terminal is not ready for a second hotel.** Most of its changes are read by nobody but their author, and for two releases nobody knew whether the way back works: at night a guest could stand before a door that does not open. Both can be put right before the second hotel starts on 10 April. The other two teams endanger no promise.

You decide by 21 February whether the hotel waits until 1 and 2 below are done. We advise it.

## Ratings

| | Booking API | Calendar | Terminal |
|---|---|---|---|
| Changes are read by somebody else | yes, 10 of 10 | yes, 10 of 10 | partly, 4 of 10; the 4 on payments were read, the 2 on keys were not |
| They are looked at the same working day | yes, 9 of 10, by a page the calendar can take over as it is | partly, 4 of 10; the others waited 2 to 5 days | no, 1 of 10 |
| The way back is tried before a release | yes, 3 of 3 | yes, 3 of 3 | partly, 1 of 3 |

"Yes" is more than 85 of 100 cases, "partly" more than 15, "no" fewer.

## To change

| | Cause | Endangers | Proposed |
|---|---|---|---|
| 1. The terminal's changes are not read | one person works on it, and has nobody to ask | that a guest gets in at night | somebody of the Booking API reads each change before it goes in |
| 2. Its way back is not tried | nobody asks for it before a release | the same, and help is two hours away | no release before it was tried in the workshop |
| 3. The calendar's changes wait | its page names no time | nothing; a correction comes up to a week late | it takes over the page of the Booking API |

## What this rests on

Of each team the last 10 changes and the last 3 releases before 1 February, read by Elena Volkova and Jana Kovac, neither for their own team. Three releases are few: a single one moves a value. Whether the reviews find what they should was not looked at.
````
