# Examples of a validation log

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The page of a small company on a model it runs itself:

````markdown
# The night reader: is it still right?

It reads the mails to support@booking.example outside working hours, and wakes the person on call or lets them sleep. In use since 2028-06-01. Kept by Elena Volkova.

**Now:** with version 1.1 it reads French too. Whether that is enough shows on 2028-12-04.

- **How:** the next working day I read each mail of the night and write down whether it could have waited, before I look at what the reader did. On the first Monday of a month the job `night-reader-month` adds it up, and I write the entry.
- **Held against:** the limits in "What we watch of the night reader", version 1, 2028-05-29, and "Night mails 1", which it has learned from. In the test before its start it let none of 60 mails wait that could not, and woke for nothing at 19 of 141.
- **Unlike:** a mail in a language it has not learned, or with more than 3 in 10 words it has never seen. For one in another language it always wakes us.

## By month

| | Version | Mails | Woke us rightly | for nothing | Let wait wrongly | Unlike | Longest time |
|---|---|---|---|---|---|---|---|
| *Limit* | | | | *2* | *0* | *2* | *5 min* |
| October | 1.0.1; from 10-25 on 1.1 | 13 | 2 | **3** | 0 | **3** | 1 min |
| September | 1.0.1 | 14 | 1 | **6** | 0 | **5** | 1 min |
| August | 1.0; from 08-09 on 1.0.1 | 10 | 2 | 1 | 0 | 0 | 2 min |
| July | 1.0 | 8 | 1 | 1 | **1** | 0 | 1 min |
| June | 1.0 | 9 | 1 | 1 | 0 | 0 | 1 min |

Counts, not shares: with some ten mails a month a share would jump with each of them.

## 2028-11-06, October. Closed

Three times woken for nothing, three mails unlike: both beyond the limit, and both the matter of 2028-10-02. They are the same three mails, in French, from before 2028-10-25.
Since then 3 mails have come: one that could not wait, for which it woke us, and two that could, one of them French, for which it did not. That is too few to say more.

## 2028-10-02, September. Open until 2028-12-04

**Six times woken for nothing.** Five of the mails were in French.

- **Since:** 2028-09-04, when two houses came to us whose desks write French. The first such mail came on 2028-09-06.
- **Cause:** other mails than those it has learned from. On the test part of "Night mails 1" it still lets none of 60 wait, and wakes for nothing at 22 of 141; the 3 more than in May are the lost phones, for which it wakes us now as it should. So the reader is as it was, and the mails have changed.
- **What it does:** nothing was let wait that could not. The person on call was woken once a week more, for a question that had time.
- **At once:** nothing changed. The rule that wakes us for each French mail stays, as we cannot tell yet what it would make of them.
- **Proposed by Nora Lindqvist, 2028-10-02:** teach it French, with the 11 mails the houses have sent by day and 60 their desks write for us; 4 days. Or leave it, and be woken. Or let French mails wait: then one that cannot wait would lie until the morning. It learned last from mails up to 2028-03-31.
- **Decided by Olga Smirnova, 2028-10-04:** teach it. Change request "The night reader learns French".
- 2028-10-25: version 1.1 in use, taught with "Night mails 2", after the test of 2028-10-23.
- 2028-11-06: see October. Settled when November stays within the limits.

## 2028-09-04, August. Closed

Within the limits. On Saturday, 2028-08-19, a desk wrote that its tablet was lost, and the reader woke us: the rule of 2028-08-09 works.

## 2028-08-07, July. Closed

One mail let wait wrongly, see 2028-07-24. Otherwise within the limits.
**Not checked at its time:** how many mails were unlike, as the job had failed. Made up for on 2028-08-08: none.

## 2028-07-24, for a mail it let wait. Closed on 2028-09-04

Not a check of the month: I found it on Monday at 08:05.

> S-1481, Saturday, 2028-07-22, 21:40: "One of our phones with your app is gone since this afternoon. What do we do?"

- **Seen:** 0.22 for `wake`; it wakes us from 0.30 on. The mail lay for 34 hours, and with it a key that shows the names of guests. The hotel withdrew the key at 08:20. By the log of the gateway nobody had used it since Saturday noon.
- **At once, by me:** `night-reader all=on`, by which every mail wakes us, from 2028-07-24, 18:00, to 2028-08-09, 18:00. 5 mails came in that time. The table counts what the reader would have done. Olga Smirnova and the others on call heard of it the same morning.
- **Cause, found by Nora Lindqvist on 2028-07-25:** not drift. It did what we had taught it: our rule K-5 spoke of keys and not of phones, and the 3 mails on lost phones we have are labelled `wait`. Problem report "The night reader lets a lost phone wait".
- **Decided by Olga Smirnova, 2028-08-07:** a lost phone wakes us. A rule before the reader does that at once; it is taught anew with the next mails, not for this alone.
- 2028-08-09: version 1.0.1 with the rule in use.
- 2028-09-04: it has worked, see August.

## 2028-07-03, June. Closed

The first month. Within the limits. Woken for nothing once: "URGENT!!! We need the bill of May".
````

The file a small open project keeps on a model behind an API:

````markdown
# eval/log.md: is the labeller still right?

`prompt.md` with the model `small` of ExampleAI. The job `check-labeller` puts the 50 issues of `eval/issues.csv`, version 1, to it each Monday, and whenever an answer names another version of the model. It writes a line; the agent writes the rest.
Limits, by Marta, 2028-05-09: at least 45 of 50 right, and no `storage` under another label.

| | The model names itself | Prompt | Right | `storage` missed | |
|---|---|---|---|---|---|
| 2028-07-10 | `small-2028-06` | 4 | 47 | 0 | closed |
| 2028-07-05 | `small-2028-06` | 3 | **41** | **3** | closed on 2028-07-10, see below |
| 2028-07-03 | `small-2028-03` | 3 | 46 | 0 | closed |
| 2028-05-15 to 06-26, each Monday | `small-2028-03` | 3 | 46 or 47 | 0 | closed |

**2028-07-05.** ExampleAI has put a new version behind `small`. The issues and the prompt are the same, so it is the model; what has changed in it we cannot see. The 3 lost data reports got `question`.
At once, by the agent: the job asks for `small-2028-03` by its name. 4 issues had been labelled by the new one since the evening before; 1 was wrong and was corrected.
Marta, 2028-07-06: go to the new version, as the old one ends on 2028-09-30, and change the prompt until it is within the limits.
2028-07-10: prompt 4 says first what lost data look like. Within the limits, in use since today.
````
