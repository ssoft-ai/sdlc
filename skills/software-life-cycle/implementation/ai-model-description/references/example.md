# Examples of an AI model description

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The page of a small company on a model it has trained itself:

````markdown
# The night reader 1.0.1: how it was made, and what it can do

It reads a mail to support@booking.example that comes outside working hours, and says whether somebody has to look at it before the next working day. It wakes the person on call, or lets them sleep.

**It is a list of words with weights, and rules before it. It lets few mails wait that cannot, and wakes us for nothing about once a month. It is not for judging how well anyone answers the hotels, for answering them, or for mails of other companies.**

Released on 2028-08-09 by Olga Smirnova, who answers for it. Built by Nora Lindqvist. A mail it judged wrongly: to her, `#booking`.
Tag `reader-1.0.1` in the repository `night-reader`, for all that is named here.

## What it consists of

A mail goes through these parts in their order. The first that says `wake` ends it.

| | Part | Where |
|---|---|---|
| 1 | The switch `all=on`: each mail wakes us. For when we do not trust the reader | `config.toml` |
| 2 | A mail neither in German nor in English wakes us | `rules.py` |
| 3 | **New in 1.0.1:** a mail that says that a phone or a tablet is lost or stolen wakes us | `rules.py` |
| 4 | The model: subject and text go in, a number from 0 to 1 comes out. From **0.30** on it wakes us | `weights.json`, SHA-256 beginning `b27f40e1` |

The number is not a probability. It only says which of two mails speaks more for `wake`.

**The model** is a logistic regression over the words of a mail. It has learned for each of 1,874 words how much it speaks for `wake` or against it.

## What it was made from

- "Night mails 1", tag `data-1`: `train`, 650 mails, taught it; `choose`, 138, served to choose between candidates and to set the limit; `test`, 201, was opened by Petr Ivanov at the end, when nothing was to be chosen any more.
- "Which mails cannot wait until the morning": version 1 through the labels of the mails. K-5 of version 2 is part 3. K-6, on "urgent", went into the choice of the mails only; counting it by itself did not help, see E-5.

| Setting | | How it was found |
|---|---|---|
| words taken in | those in at least 3 mails of `train`, without capitals | set by us, so that no single mail can be read out of it |
| `C`, how freely it may weigh words | 1 | of 0.1, 0.3, 1, 3 and 10 the best on `choose` |
| weight of a `wake` mail | 4 times that of another | of 1, 2, 4 and 8 the best on `choose` |
| limit | 0.30 | the highest at which it missed none of `choose` |

## What we tried

Measured on `choose`, 23 mails that cannot wait and 115 that can, except for E-1. Each at the highest limit at which it misses none, except for E-2, which has no limit.

| | Day | What | Missed | Woke for nothing | So |
|---|---|---|---|---|---|
| E-1 | 2028-04-13 | Can it be learned from words at all? 40 mails that cannot wait, all from before December, each judged by a model taught with the others | 8 of 40 | not counted | promising; twice as many mails needed. Not to be compared with the others |
| E-2 | 2028-05-15 | 34 words chosen by hand from K-1 to K-5, nothing learned | **9** | 12 | dropped: the worst mails use words nobody had thought of |
| **E-3** | 2028-05-16 | **logistic regression over words** | 0 | 14 | **taken** |
| E-4 | 2028-05-17 | E-3, and pairs of words too | 0 | 14 | dropped: 9 times as many weights, and no better |
| E-5 | 2028-05-17 | E-3, and "urgent" and exclamation marks counted by themselves | 0 | 17 | dropped: worse, as K-6 had said |
| E-6 | 2028-05-19 | an open language model of 110 million weights from the web, trained further with `train` | 0 | 11 | not taken, see below |

`experiments/` holds the settings and each answer, by the number.

**Why E-3 and not E-6.** Petr Ivanov, 2028-05-22, after hearing Olga Smirnova; record "What the night reader is built with" in `docs/decisions/`:

- Of 115 mails E-6 wakes us for 3 fewer. With about 8 mails a month that is one night in five months, and with so few mails it may be chance.
- With E-3 each of us can see which words woke them. With E-6 nobody can.
- E-6 takes 2 GB of memory in place of 90 MB, and nobody could tell us which texts it was first trained on.

**Not tried:** a language model of a provider. The mails would leave our company, which NR-3 forbids.

## How well it does

Tested by Petr Ivanov on 2028-05-23, version 1.0, `test` of "Night mails 1", limit 0.30:

| | Let wait wrongly | Woke for nothing |
|---|---|---|
| all | **0 of 60** | **19 of 141** |
| in German | 0 of 50 | 12 of 115 |
| in English | 0 of 10 | 7 of 26 |
| *for comparison: `train`, which it knows* | *0 of 80* | *31 of 570* |

- **NR-1, at most 1 in 20 may wait wrongly:** met by this test, as with 0 of 60 we can be fairly sure of it. **But** 3 mails of the test on lost phones were labelled `wait`, and it let them wait. Labelled rightly, that is 3 of 63, and NR-1 is not shown for 1.0.
- **NR-2, for nothing at most twice a month:** met. 19 of 141 among some 8 mails a month is about one.
- **NR-3, no mail to anyone outside:** met, it runs on our platform.

**1.0.1** was tried by Petr Ivanov on 2028-08-08 with 16 mails: those 3, S-1481, and 12 written by Elena Volkova. All 10 on lost phones woke us by part 3, and none of the 6 that only speak of a phone did. The model is the same, and part 3 can only wake us more often. So of the 63 none waits now. As part 3 was made after such mails, that does not show that it finds the next thing nobody thought of.

Most of the mails that cannot wait were written for us, in `test` too. How it does with real ones shows in "The night reader: is it still right?".

## Why it says what it says

For each mail the log keeps the version, the part that decided, the number and the five words that weighed most. `night-reader why S-1481` shows them:

> S-1481, 0.22, `wait`. For `wake`: gone, since. Against: phones, app, do

It had met "phones" only in mails that could wait. So one sees why it erred, but only afterwards.

## Where it errs

| | What it does | What we do |
|---|---|---|
| Something bad that no mail of `train` tells of, as lost phones were | lets it wait, and a hotel is without help until the next working day | Elena Volkova reads every mail of the night the next working day. New rule or new mails |
| English | wakes us for nothing in 7 of 26 mails, German in 12 of 115 | nothing: only 112 mails of `train` are English. More with the next version |
| Other languages | wakes us always | as we want it, until it has learned them |
| Mails with many words it has never seen | says something, and it means little | they are counted each month |
| Pictures that come with a mail | does not see them | not tried; Elena Volkova sees them the next working day |

When in doubt: `night-reader all=on`.

## Making it again

`make reader` at the tag, on the platform: 40 seconds, versions of all libraries in `requirements.txt`. It needs access to the mails.
It was first built on a machine with a graphics card, which only E-6 needed; the mails on it were deleted on 2028-05-26. Petr Ivanov built it again on the platform on 2028-05-24 and got the same `weights.json`.
**From 2029-01-02 on that ends:** each night the mails that are 3 years old go, and with fewer mails other weights come out. So `weights.json` itself is kept.

It runs on the platform, looks for mails each minute, and needs less than a second for a mail and 90 MB. It costs nothing beyond the platform.

**People.** It holds words and weights, no mails. Names had been replaced before it was taught; Elena Volkova read all 1,874 words on 2028-05-23 and found none. It stays in our company all the same.

## What has changed

| Version | In use | |
|---|---|---|
| 1.0.1 | since 2028-08-09 | part 3, by the decision of Olga Smirnova of 2028-08-07, after S-1481 had waited for 34 hours. Model and limit as before |
| 1.0 | 2028-06-01 to 2028-08-09 | the first. Out of use, replaced by 1.0.1. Going back: `reader-1.0`, a minute, and lost phones wait again. Its page names them since 2028-07-25 |
````

The lines beside the prompt of a small open project, for a model of a provider:

````markdown
# The labeller, prompt 4, 2028-07-10

Puts `storage`, `documentation`, `question` or `other` on a new issue, so that lost data are seen first. Built by the agent; Marta answers for it. A wrong label: just change it. **Not for** closing issues, or for telling whether they are right.
In use since 2028-07-10. Prompt 3 went out of use on the same day.

- **Consists of:** `prompt.md`, version 4, with the rules of "What the labeller knows" of 2028-05-05 and an example for each label, none of them among the 50 issues below; the model `small-2028-06` of ExampleAI, called by this name; temperature 0. Title and text of the issue go in, a label comes out. Any other answer counts as `other`.
- **Why this model:** the version before it ends on 2028-09-30, and `large` costs 12 times as much and had only one more right in May; it was not tried again. Marta, 2028-07-06.
- **How ExampleAI built it:** not known. Its page names texts from the web until 2027 and no more.
- **How well:** 47 of the 50 issues in `eval/issues.csv`, version 1, and no `storage` under another label. Wanted: 45, and none. The same 50 have helped to choose the prompt, so expect a little less with new issues.
- **Why it chose a label:** which prompt and which model did it, the day of the label tells. Why, it cannot tell. Asked for a reason it writes one, but that need not be the reason. Whoever is in doubt reads the issue.
- **Where it errs:** `question` and `documentation` are mixed up now and then. Not tried: other languages than English. The same issue can get another label the next day: prompt 3 had 46 or 47 right with nothing changed.
- **Calling it again:** `node eval/run.js`, a minute and 3 cents for the 50, key in the settings of the project. It ends when ExampleAI ends the version; then the 50 issues are put to the next one.
- **Runs:** as a job of the tracker, once for each new issue. An answer takes a second or two and far less than a cent.
- **What goes there:** issues, which anyone can read.

What was tried, each on the 50 issues:

| Day | Prompt | Model | Right | `storage` missed | |
|---|---|---|---|---|---|
| 2028-07-10 | **4:** says first what lost data look like | `small-2028-06` | 47 | 0 | taken by Marta |
| 2028-07-07 | 3, with 8 examples in place of 4 | `small-2028-06` | 44 | 1 | no: more examples do not make up for it |
| 2028-07-05 | 3 | `small-2028-06` | 41 | 3 | the provider's new version; no |
| 2028-05-11 | 3 | `large-2028-03` | 47 | 0 | no: 12 times the price for one more |
| 2028-05-11 | **3:** the rules, and an example for each label | `small-2028-03` | 46 | 0 | taken by Marta |
| 2028-05-10 | 2: the rules | `small-2028-03` | 44 | 1 | no |
| 2028-05-09 | 1: only the names of the labels | `small-2028-03` | 40 | 3 | no |
````
