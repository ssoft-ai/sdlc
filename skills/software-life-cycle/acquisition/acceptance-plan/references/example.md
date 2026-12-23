# Example of an acceptance plan

Leave out an element whose condition does not hold.
Replace the content with that of the delivery at hand.

The plan for an app another firm has built, sent to the firm before the delivery:

````markdown
# Is the arrivals app what we ordered?

2027-10-18, version 1. Petr Ivanov. In force by the decision of Olga Smirnova. Ingrid Halden of Halden Mobile has read it and agreed on 2027-10-20.

By point 7 of the contract of 2027-08-02: from the delivery on 5 November we have until **19 November** to try it. Olga Smirnova decides.

## What we try

On four phones: Android 11 and 16, iOS 17 and 26. On staging, with the hotel "Test" and 200 arrivals made up. The app is installed from the test channel of the stores; its page "About" shows 1.0.0. Petr Ivanov buys the phones by 1 November, for the 1,100 EUR of the acquisition plan.

For every row: whoever tries writes down the day, the phone and what happened, a try that failed too. While we try, Halden puts a new version into the test channel only after telling us.

| | It is met when | How | Who |
|---|---|---|---|
| A-1 arrivals | today and the 7 next days are those of the page "Arrivals" of our service, 20 compared by hand | test | Elena Volkova |
| A-2 without a network | in flight mode the last list is there, with its time | test on each phone | Elena Volkova |
| A-3 check in without a network | 10 guests are checked in in flight mode; when the network is back, each is checked in once. The same with the network going away in the middle of sending | test, 5 times on each phone; compared in the database | Petr Ivanov |
| A-4 fast | the list of 200 is there within 2 seconds, in 10 of 10 tries on each phone | measured with the camera of another phone | Petr Ivanov |
| A-5 forgets | with the clock two days after the departure no name is left in the storage of the app | the storage read out | Petr Ivanov |
| A-6 phones | the app installs and opens on the four phones, and A-1 to A-3 are met on each | with the rows above | both |
| A-7 languages | each page in English and German; a third language from a file, by the guide alone | shown by Halden, then tried by us | Elena Volkova |
| no arrival missing, no guest checked in twice | a week with the Lindenhof and the Seeblick, each at its desk; every evening Elena Volkova compares their day with the service | in use, with the bookings of these hotels | the desks, Elena Volkova |
| code, tests, guide | Petr Ivanov builds and releases a version by the guide, without a question | tried | Petr Ivanov |
| components of others | each one in the build is in the list, with MIT, BSD or Apache-2.0 | the list compared with that of the build | Petr Ivanov |

## Days

| | |
|---|---|
| 5 November | delivery; Halden shows A-1 to A-7, an hour by video |
| 8 to 10 November | our tests; A-3 first |
| 9 to 15 November | the week at the two hotels, once A-3 is met |
| 12 November | Petr Ivanov and Elena Volkova go through the results so far with Ingrid Halden, half an hour by video |
| until 18 November | what was corrected is tried again |
| 19 November | decision |

If A-3 is met only after 11 November, the week and the decision move by as many days. The contract gives 5 working days for a correction, and 5 for the second try.

We begin when 1.0.0 is in the test channel and the guide is in the repository.
Halden is there for questions from 09:00 to 16:00, and does no test for us.

## Something fails

Whoever finds it writes an issue with the number of the requirement and the label `acceptance`, on the same day. Petr Ivanov sends it to Ingrid Halden. By the contract it is corrected within 5 working days. We then try this requirement again, and A-1 to A-3 with it. What was corrected while the hotels work with the app and concerns their arrivals begins their week anew.

## The decision

- **Accepted:** every row is met.
- **Accepted with an exception:** a row is missed that does not hinder the desks, and Ingrid Halden and Olga Smirnova have agreed in writing until when it is corrected.
- **Not accepted:** anything else. Then points 7 and 12 of the contract say what comes next.

Then the last part of the price is paid, and Petr Ivanov puts the app into the stores on 1 December.
````
