# Typical acceptance record

Follow the form of the example below, and replace the content with that of the delivery at hand.

````markdown
# Acceptance of the arrivals app 1.0.1

From Halden Mobile, for Weber Hotel Software. Checked by point 3 of the contract of 30 July 2027 and the acceptance plan, version 1.
Tag `v1.0.1` in our repository `arrivals-app`, build 34 in the test channel of both stores, delivered on 11 November 2027.

**Accepted with an exception for the speed on Android 11** by Olga Smirnova on 19 November 2027.

## Results

A-1 to A-3 were checked again with 1.0.1, all others only with it.

| | Result | Checked |
|---|---|---|
| A-1 arrivals are shown | met | 8 and 11 November, Elena Volkova |
| A-2 also without a network | met | the same |
| A-3 check in without a network | **missed in 1.0.0**: when the network went away while sending, a guest was checked in twice in 2 of 5 tries (#41). **Met in 1.0.1**, 20 of 20 | 8 and 11 November, Petr Ivanov |
| A-4 guests are forgotten a day after they leave | met | 12 and 13 November, Petr Ivanov |
| A-5 runs on Android 10 and iOS 17, in English and German | met | 12 November, Elena Volkova |
| list of 200 within 2 seconds, by the plan | **missed on Android 11: 2.4 seconds**; met on the three others | 12 November, Petr Ivanov |
| code and guide, by the plan | met: built by the guide alone | 12 November, Petr Ivanov |
| a week at two hotels | met: 412 arrivals, none missing, none twice | 12 to 18 November, Lindenhof and Seeblick |
| parts of others, by point 4 | met: the 23 of `licenses.csv`, all MIT or Apache-2.0 | 12 November, Petr Ivanov |

## Exception

Halden Mobile corrects the speed on Android 11 by 17 December, and we hold back 750 EUR of the last part until then. Agreed with Ingrid Halden in writing on 18 November.

## What follows

- We answer for the app from the acceptance on. Petr Ivanov puts it into the stores on 1 December.
- The last part of the price, less the sum held back, is due by 3 December: 6,750 EUR and VAT.
- Halden corrects faults free of charge until 19 November 2028.
- With this record we accept the licences of the 23 parts. Their texts have to go along with the app; Petr Ivanov keeps them on its page "About".

---

```text
Add phonenumbers 9.2.1 for the telephone numbers of guests

From PyPI, checksum compared. Apache-2.0, accepted with this commit;
its text stands in THIRD-PARTY.md as long as we use the library.
Tried with Python 3.13 and the numbers of 40 countries in
tests/numbers.csv.
Accepted by Petr Ivanov, 4 October 2027, #157.
```
````
