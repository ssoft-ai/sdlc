# Typical data set description

Follow the form of the example below, and replace the content with that of the data set at hand.

````markdown
# Night mails, version 1

Tag `data-1` in `night-reader`; the file is `night-reader-data/1/mails.csv`, SHA-256 `5c1e09d4…`. Released on 12 May 2028. Nora Lindqvist looks after it.

Mails of hotels to our support, to teach and test the night reader: does this one have to wake somebody? Not for judging how well we answer, nor for how often something is urgent.

## What is in it

A sample is the first mail of a request, in German or English.

| Part | Mails | `wake` | To |
|---|---|---|---|
| `train` | 650 | 80 | teach |
| `choose` | 138 | 23 | choose among candidates |
| `test` | 201 | 60 | test the one chosen, once |

| Field | |
|---|---|
| `text` | subject and text |
| `part`, `day` | as above; when the mail came |
| `hotel` | our number for it; `0`: made up for us |
| `label` | `wake`: somebody has to see it before the next working day; `wait`: any other |

> hotel `0`, `wake`: "Since nine nobody gets past the payment. Three guests have called. `<name>`"

## How it came to be

| 2028 | Step | By | Mails after it |
|---|---|---|---|
| 24 April | taken from our tracker, January 2026 to March 2028; by contract we may use them for 3 years to help the hotels | `export.py` | 871 |
| 24 April | taken out: 25 not written by a hotel, 6 in other languages, 6 sent twice; names replaced | `clean.py` | 834 |
| 3 May | added: 80 made up by two of us, 75 by receptionists | `add.py` | 989 |
| 10 May | labelled by `labels.md`, version 2; of 200 labelled by both, 189 were the same; they differed on single guests who cannot book | Elena Volkova, Nora Lindqvist | 989 |
| 11 May | divided: into `test` the real mails since December 2027 and those of the receptionists; into `choose` five hotels and 20 made up | `split.py` | 989 |

## What to mind

| | So |
|---|---|
| 3 mails in `test` on a lost phone say `wait` and should say `wake` | the test does not show that the reader lets them wait |
| Of the 60 `wake` in `test`, 51 are made up | it hardly shows how the reader does with real ones |
| Nearly all were written by day | it may miss how mails read at night |
| Hotels in `train` are in `test` too | it says little on a new hotel |

## Who may see it, until when

Elena Volkova and Nora Lindqvist, on the platform only: a story can betray a guest without a name. The job `drop-old` deletes each mail 3 years after it came, from January 2029 on. Night reader 1.0 and 1.0.1 were made from it.
````
