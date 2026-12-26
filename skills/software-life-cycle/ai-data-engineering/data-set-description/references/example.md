# Examples of a data set description

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The page beside the mails a small company trains a model on:

````markdown
# Night mails 1

989 mails of hotels to our support, each with `wake` or `wait`. **To teach and to test the night reader, and nothing else.**

Released on 2028-05-12 by Olga Smirnova. This page as of 2028-08-09: a fault added, see "What is wrong with it". Looked after by Nora Lindqvist, `#booking`.
Tag `data-1` in the repository `night-reader`, for the scripts and this page. The mails themselves: `night-reader-data/1/mails.csv` on the platform, SHA-256 beginning `5c1e09d4`, with the backup of each night.

## What is in it

| Part | Mails | `wake` | English | below 10 words | Used to |
|---|---|---|---|---|---|
| `train` | 650 | 80 | 112 | 92 | teach |
| `choose` | 138 | 23 | 25 | 17 | choose between candidates, set the limit |
| `test` | 201 | 60 | 36 | 31 | test the one chosen, once |

| Field | |
|---|---|
| `id` | the number of the request, such as `S-311`, or `W-` and a number for a mail written for us |
| `text` | subject and text of the first mail of the request; UTF-8 |
| `language` | `de`, `en` |
| `hotel` | a number of ours; `0` for a mail written for us |
| `label` | `wake`: somebody has to look at it before the next working day. `wait`: all others |
| `part` | as above |

> `W-41, en, 0, wake, test`: "Since nine nobody gets past the payment. Three guests have called. `<name>`"

## Where it comes from

- **834 real mails**, from hotels to support@booking.example, 2026-01-02 to 2028-03-31. They came into our tracker by themselves.
- **80 written by Elena Volkova and Petr Ivanov** in April 2028, 60 of them `wake`: 60 are in `train`, 20 in `choose`.
- **75 written by receptionists** of the Lindenhof, the Seeblick and the Rosengarten in April 2028, 51 of them `wake`: all in `test`.

What a hotel writes belongs to the hotel. It may stay with us and serve to help the hotels, for 3 years, by our agreement with them. They were told on 2028-04-18 that the night reader learns from their mails; none objected.

**Whose hand is in it.** A few hotels write often: 317 of the real mails come from three of them. Nearly all come from desks and managers by day, though the reader works at night. What counts as urgent is what we have promised, seen by Elena Volkova, who has answered these mails.

## How it was made

| Day | | By | Mails after it |
|---|---|---|---|
| 2028-04-24 | the first mail of each request that came by mail, S-1 to S-1306 | `export.py` | 871 |
| 2028-04-24 | taken out: 14 not from an address of a hotel, as anyone can write to us; 11 written by programs; 6 in other languages; 6 sent twice. Signatures and quoted mails cut off. Names, numbers and addresses replaced by `<name>`, `<number>`, `<address>` | `clean.py` | 834 |
| 2028-05-03 | the mails written for us added | `add.py` | 989 |
| 2028-05-04 to 05-10 | labelled, by `labels.md` version 1, and from the 200 on by version 2 | Elena Volkova, `labels.csv` | 989 |
| 2028-05-11 | divided, see below | `split.py` | 989 |
| 2028-05-12 | all read again: 14 names were left, and replaced | Elena Volkova, `corrections.csv` | 989 |

`make data-1` does it again in 4 minutes and gives the same file. It needs the tracker, so only the three of us with access to the mailbox can run it. The scripts have 23 tests with made-up mails.

**Labels.** Nora Lindqvist labelled 200 mails without seeing the first labels: 189 were the same. Most of the others were about a single guest who cannot book. After `labels.md` had been made clearer there, 97 of 100 others were the same, and Elena Volkova went through her labels of that kind again. Where we differed, we settled it together.

**Parts.** All real mails from 2027-12-01 on are in `test`, 126. Of the older ones, all of five hotels are in `choose`, 118, and the others in `train`, 590. So no mail and no request is in more than a part. But a hotel in `train` can also be in `test`.

## What it stands for, and what not

- Mails that cannot wait are 163 of 989 here, and about 6 in 100 in the mailbox. **Do not read from it how often something happens.**
- Only 52 of the 163 are real. The others are how some of us and some receptionists think that such a mail reads.
- Not in it: other languages than German and English, mails on the terminal, pictures that came with a mail.
- It is not for judging how well anyone answers the hotels, nor for a program that answers them.

## What is wrong with it

- **3 mails about a lost phone, all in `test`, are labelled `wait`.** By the rule of 2028-08-07 they are `wake`. Found on 2028-07-24, after the night reader had let such a mail wait. So its test on this set could not show the fault. The labels stay as they are in this version, and are put right in the next.
- About 3 labels in 100 can be disputed.
- Looked for and not found: mails twice, mails in more than a part, names, by reading all of them.

## Who may see it, and until when

Elena Volkova, Petr Ivanov and Nora Lindqvist, on the platform only. No copy anywhere else; the one on the machine that trained the reader was deleted on 2028-05-26.

A mail goes when it is 3 years old: from 2029-01-02 on the job `drop-old` takes such mails out of every version each night, and writes here how many are left. When a hotel wants its mails out, Elena Volkova does it the same week. A mail is then still in the backups for 30 days.
The rest is deleted when no night reader made from it is in use any more. This page stays.

## Made from it

Night reader 1.0, in use since 2028-06-01, and 1.0.1, since 2028-08-09: the same model with a rule before it. The model keeps no mails, only how much each word speaks for `wake`; `<name>` is all it has seen of a person.
````

The lines beside a file of questions, in a small open project:

````markdown
# eval/issues.csv, version 1, 2028-05-09

50 closed issues with the right label, to see whether `prompt.md` still works. Not for the prompt itself: an issue that stands there as an example must not be in here.
Released by Marta. She looks after it; a wrong label is an issue like any other.

- **Fields:** `number`, `title`, `text`, `label` (`storage` 18, `documentation` 12, `question` 12, `other` 8). CSV, UTF-8.
- **From:** our public tracker, 2025-03 to 2028-04, written by whoever uses the library; its terms allow it. 30 picked by lot from 412 by the agent, 20 added by hand, so that `storage` and what we labelled wrongly at first (11) are well in it. So the shares are not those of the tracker.
- **Labels:** proposed by the agent by the rules of 2028-05-05; all read by Ivo or Sanne, who changed 4.
- **Done with it:** the names of those who wrote cut out by `eval/pick.js`, tested in `test/pick.test.js`. Run again it picks others: the file is the master.
- **Not in it:** other languages than English, issues with pictures only.
- **Known faults:** none. Looked for: issues twice, examples from `prompt.md`.
- **Used by:** the checks in `eval/log.md`.
- **Kept** as long as the labeller. Someone who wants their issue out tells Marta; it goes the same week, and the number of issues changes here.
````
