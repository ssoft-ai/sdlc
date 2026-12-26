# Example of an acceptance record

Leave out an element whose condition does not hold.
Replace the content with that of the thing at hand.

The record of a delivery, sent to the firm that had built it:

````markdown
# Acceptance of the arrivals app 1.0.1

2027-11-19. Delivered by Halden Mobile, accepted by Weber Hotel Software.
By point 7 of the contract of 2027-08-02 and the plan "Is the arrivals app what we ordered?", version 1.

**The app is accepted, with an exception for A-4.** Decided by Olga Smirnova on 2027-11-19.

Delivered on 2027-11-05 as 1.0.0, on 2027-11-11 as 1.0.1. Accepted is 1.0.1: tag `v1.0.1` in our repository `arrivals-app`, build 34 in the test channel of both stores, with the guide and the list of components of the same tag.

| | Result | Checked |
|---|---|---|
| A-1 arrivals | met | 2027-11-08 and 2027-11-11, Elena Volkova |
| A-2 without a network | met | 2027-11-08 and 2027-11-11, Elena Volkova |
| A-3 check in without a network | **missed in 1.0.0, met in 1.0.1** | 2027-11-08 and 2027-11-11, Petr Ivanov |
| A-4 list within 2 seconds | **missed on Android 11: 2.4 seconds**; met on the three other phones | 2027-11-10 and 2027-11-12, Petr Ivanov |
| A-5 forgets | met | 2027-11-12, Petr Ivanov |
| A-6 phones | met | with the rows above |
| A-7 languages | met; Dutch added by the guide | 2027-11-12, Elena Volkova |
| a week at two hotels | met with 1.0.1: 412 arrivals, none missing, none twice | 2027-11-12 to 2027-11-18, Lindenhof and Seeblick |
| code, tests, guide | met | 2027-11-12, Petr Ivanov |
| components of others | met: 23, all MIT or Apache-2.0 | 2027-11-12, Petr Ivanov |

**A-3.** When the network went away in the middle of sending, a guest was checked in twice, in 2 of 5 tries (`arrivals-app` #41). Reported on 2027-11-08, corrected in 1.0.1. A-1 to A-3 were tried again with it, and only then did the hotels begin their week.

**A-4, the exception.** On the oldest phone the list takes 0.4 seconds too long. The desks were not hindered. Olga Smirnova and Ingrid Halden agreed in writing on 2027-11-18: it is corrected by 2027-12-17, and 750 EUR of the last part are paid then.

What follows:

- From today we answer for the app. Petr Ivanov puts 1.0.1 into the stores on 2027-12-01.
- The last part of the price, 7,500 EUR, is due by 2027-12-03, less the 750 EUR.
- The 12 months in which Halden corrects faults have begun, and end on 2028-11-19.
- With this record we accept the licences of the 23 components, MIT and Apache-2.0. They ask that their texts go along with the app. The texts have stood on its page "About" since 1.0.0, and stay there as long as the app is given out; Petr Ivanov looks at it with each release.

Sent to Ingrid Halden on 2027-11-19 by mail.
````

The lines with which the same team took a library in, in the text of the commit:

````text
Add phonenumbers 9.2.1 for the telephone numbers of guests

From PyPI, checksum compared. Apache-2.0, accepted with this commit:
the licence text stands in THIRD-PARTY.md from now on, as long as we use the library.
Needed: numbers of all countries, Python 3.13. Both tried with the 40 numbers of tests/numbers.csv.
Documented, last release in September, 5 maintainers. Brings no other package.
Accepted by Petr Ivanov, 2027-10-04, #131.
````
