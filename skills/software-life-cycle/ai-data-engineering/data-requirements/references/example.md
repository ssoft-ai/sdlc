# Examples of data requirements

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The page of a small company for a model it trains itself:

````markdown
# Which mails the night reader learns from

Version 1, 2028-04-19, by Nora Lindqvist. Agreed by Olga Smirnova on the same day; Elena Volkova read it before.
**Met since 2028-05-12**, see the last section. The mails they led to are described in "Night mails 1".

**We have enough mails, and far too few that could not wait: about 52. We need 155. So people who write such mails write us some.**

## What for

The night reader takes the text of a mail to support@booking.example and answers `wake` or `wait`. By "The night reader, requirements" of 2028-04-05 it

- NR-1: lets at most 1 in 20 of the mails wait that cannot,
- NR-2: wakes us for nothing twice a month at most; about 8 mails come outside working hours,
- NR-3: gives no mail to anyone outside our company, as "How we protect the data" says.

## What we saw

On 2028-04-11 I read 50 mails, picked by lot from the 871 in the tracker, of 2026-01 to 2028-03.

| | | So |
|---|---|---|
| could not have waited | 3 | about 52 of all, too few |
| with the name or the number of a person | 37 | they are taken out before anyone else works with the mails |
| German; English | 41; 9 | both have to be in each set |
| with an older mail quoted below | 8 | what is quoted is cut off |
| written by programs | 2 | left out |

In a trial on 2028-04-13 with 40 mails that could not wait, the reader missed every fifth.

## What we need

A sample is the first mail of a request, as text, with `wake` or `wait` as the right answer.

| | Used to | Mails | of them `wake` | For | Why so many |
|---|---|---|---|---|---|
| D-1 | teach the reader | 600 | 75 | NR-1, NR-2 | a guess: about twice as many as in the trial. If the error does not fall, we stop there and ask for more |
| D-2 | choose between candidates and set the limit from which it wakes | 100 | 20 | NR-1, NR-2 | enough to tell a good one from a bad one, no more |
| D-3 | test the one chosen | 200 | 60 | NR-1, NR-2 | if none of 60 is missed, we can be fairly sure of NR-1; with 20 we could not |

Each set has to

- D-4: hold at least 1 English mail in 6, and mails on bookings, the calendar, the app and hotels on their own server;
- D-5: hold short mails, below 10 words, at least 1 in 10; these are the ones people let wait;
- D-6: hold the doubtful cases K-2, K-5 and K-6 of "Which mails cannot wait until the morning", each at least once;
- D-7: hold no mail twice, and at most 1 label in 20 that can be disputed;
- D-8: hold no name, telephone number, address or booking number;
- D-9: be a CSV file with the number of the request, the text, the language, the hotel and the label, as the training script reads it.

**The labels** come from Elena Volkova, who has answered these mails, by `labels.md`. I label 200 of them without seeing hers. If we agree on fewer than 190, the instructions are not clear enough: we reword them and label again.

**To test with** we take what the reader cannot have seen in another form: only mails from 2027-12-01 on, while it learns from older ones, and mails written for the test by receptionists, while Elena Volkova writes those it learns from. D-3 is opened only once, at the end, by someone who has not trained the reader.

**How we see that all this is so:** `check.py` counts D-1 to D-3, the languages and the short mails, and looks for mails that are there twice. What a mail is about (D-4) and the doubtful cases (D-6) Elena Volkova ticks off in a list while they label. D-7 is shown by the 200 labels; for D-8 Elena Volkova reads every mail; for D-9 the training script reads each set.

## Where from

| | | Who, by when |
|---|---|---|
| the tracker | the 871 mails, with all that could not wait | I export and clean them, 2028-04-24 |
| written by us | about 60 that cannot wait and 20 that only look so, for D-1 and D-2 | Elena Volkova, Petr Ivanov, 2028-05-03 |
| written by receptionists of the Lindenhof, the Seeblick and the Rosengarten: "It is ten at night, and this has happened. Write to us" | about 50 that cannot wait and 25 others, for D-3 | Elena Volkova asks them, 2028-05-03 |
| labels | | Elena Volkova and I, 2028-05-10 |

It takes 3 days of Elena Volkova and 6 of mine, and no money.
Not taken: a set of support mails sold on the web for 400 EUR. They are from shops, and nobody could tell us who had written them.

**They may be used:** the hotels have our word that their mails stay with us and serve to help them, and that we keep them for 3 years. Olga Smirnova has found on 2028-04-05 that the night reader is such help. Elena Volkova told the hotels on 2028-04-18; whoever does not want it says so by 2028-04-28, and their mails are taken out again.
Only she, Petr Ivanov and I open the mails, and only on our platform. They are deleted when the mail itself is, after 3 years.

**It could fail** in that the receptionists have no time. Then the test has only the 9 or so real ones since December, and we cannot show NR-1. In that case Olga Smirnova decides on 2028-05-08 whether we wait for more or start with a reader that wakes us when in doubt.

**Later:** new mails each January, or as soon as what we watch in use shows that they have changed.

## What came of it

Looked at by Elena Volkova and me, 2028-05-12.

| | | |
|---|---|---|
| D-1 | 650 mails, 80 of them `wake` | met |
| D-2 | 138, 23 | met |
| D-3 | 201, 60 | met |
| D-4 to D-6 | for each set | met |
| D-7 | labels: we agreed on 189 of 200, a mail short. K-2 was unclear and was reworded; of 100 others we then agreed on 97. No mail twice | met at the second try |
| D-8 | Elena Volkova read all 989: 14 names found and taken out | met |
| D-9 | the script has read each set | met |

No hotel objected.
Short of real ones: 111 of the 163 mails that cannot wait are written for us. Olga Smirnova has accepted this on 2028-05-12, as we watch from the first night what the reader misses.
````

The lines in an issue of a small open project, for a language model that is only prompted:

````markdown
**Which issues do we try the labeller with?** Met, 2028-05-09. Marta agreed on 2028-05-06.

It reads a new issue and gives it a label: `storage`, `documentation`, `question` or `other`. We want 45 of 50 right, and no lost data hidden under another label.

- 50 closed issues, with title, text and the right label: as many as two people read in half an hour each. At least 15 `storage`, as an error there does harm; at least 8 of each other, a guess.
- 10 of them should be ones we labelled wrongly at first.
- None that stands as an example in `prompt.md`.
- They are public; only the names of those who wrote are cut out.
- The agent looked at 20 of the 412 closed ones on 2028-05-05: 4 had been labelled wrongly at first, and only 1 was `storage`. So it picks by lot, then fills up what is missing. Ivo looks at the `storage` labels, Sanne at the others, by 2028-05-09, half an hour each.

*2028-05-09, the agent: 18 `storage`, 12 `documentation`, 12 `question`, 8 `other`; 11 labelled wrongly at first. Ivo and Sanne changed 4 labels. All there, in `eval/issues.csv`.*
````
