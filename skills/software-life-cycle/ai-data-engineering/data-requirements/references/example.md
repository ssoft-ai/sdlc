# Typical data requirements

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Which mails the night reader needs

Agreed by Olga Smirnova on 19 April 2028.

The reader takes a mail to our support and answers `wake` or `wait`. Of the mails that cannot wait it may let 1 in 20 wait at most ("The night reader, requirements", NR-1). The tracker has 871 mails; of 50 picked by lot 3 could not have waited, so perhaps 52 of all, a third of what we need.

## What is needed

A sample is the first mail of a request as it arrives, with the right answer.

| To | Mails | of them `wake` | Why so many |
|---|---|---|---|
| teach | 600 | 75 | a guess: twice as many as in the trial, which missed every fifth. If that does not fall, we ask for more |
| choose among candidates | 100 | 20 | tells a good one from a bad one |
| test the one chosen, once | 200 | 60 | if none of 60 is missed, NR-1 is likely met; with 20 we could not say so |

## What they have to be

| | Seen by |
|---|---|
| In the test only mails from December 2027 on, or by people who wrote none to teach with | `check.py` |
| In each set 1 in 6 in English, as in the 50; 1 in 10 shorter than 10 words, a guess | `check.py` |
| No mail twice; no name, number or address | `check.py`; Elena Volkova reads each mail |
| Labels by `labels.md`; of the first 200, labelled by two people apart, 190 are the same, a guess | Nora Lindqvist compares them before the rest is labelled |
| A CSV file with text, language, hotel and label | the training script reads it |

## Where they come from

| Source | Gives | Who, by when |
|---|---|---|
| our tracker | the 871 mails; by contract ours for 3 years, to help the hotels | Nora Lindqvist, 24 April |
| written by Elena Volkova and Petr Ivanov | 60 that cannot wait and 20 that only look so, to teach and to choose | both, 3 May |
| written by receptionists of three hotels | 55 that cannot wait and 20 others, for the test | Elena Volkova asks them, 3 May |
| labels | all mails | Elena Volkova, the first 200 also Nora Lindqvist, 10 May |

Made-up mails are enough to teach. In the test they show only how such a mail is thought to read, so the 9 or so real ones since December are counted apart.

If the receptionists do not write, NR-1 cannot be shown. Then Olga Smirnova decides on 8 May whether we wait for more mails, or begin with a reader that wakes us when in doubt.
````
