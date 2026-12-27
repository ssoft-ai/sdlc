# Typical validation plan

Follow the form of the example below, and replace the content with that of the trial at hand.

````markdown
# Can receptionists book for a group while the caller waits?

The trial shows whether the page "Group booking" of the Booking API 2.1.0 can be used without training. Olga Smirnova decides by the result on 19 February 2027 whether the page goes into 2.1.0.

## What counts

| | Success | Reached | Missed |
|---|---|---|---|
| Do they manage alone? | at least 5 of 6 book a group of eight within 5 minutes, without a word of help | the page goes in | with 4 of 6, what stopped the others is corrected, and three more try it on 24 February; with fewer, the page waits for 2.2.0 |
| Is the booking right? | no room is booked twice or on a wrong day | the first question decides | the page waits for 2.2.0 |

The time runs from the first sentence of the caller until the page shows "booked".

## The trial

Six receptionists come from three hotels and take such calls each week; two are in their first year, and none has seen the drafts. What stops many people shows up among six.

Each sits at their own desk, on staging with the build `2.1.0-beta.1`. Elena Volkova plays the caller: "We are eight, for two nights from Friday, two of us in single rooms." Petr Ivanov, who built the page, watches and says nothing. He writes down the time, each help and where it stopped.

They hear that the page is tried and not they, and that they can stop at any time. The screen is recorded only if they agree, and the hotel does not learn how anybody did.

## Steps

| When | What | Who |
|---|---|---|
| by 11 February | have the hotels name them, and four who can step in | Elena Volkova |
| 12 February | put the build on staging, and try the session with a colleague who does not count | Petr Ivanov |
| 15 to 17 February | two sessions a day | Elena Volkova, Petr Ivanov |
| 18 February | send the result, without names | Elena Volkova |
| 31 March | delete the recordings | Elena Volkova |

## What it will not show

Whether they manage with guests waiting at the desk, and how many of all receptionists will. That a room is booked twice happens seldom; six sessions without it prove little, and the tests of 2.1.0 look for it.
````
