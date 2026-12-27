# Typical AI model description

Follow the form of the example below, and replace the content with that of the model at hand.

````markdown
# The night reader 1.0.1

Released on 9 August 2028, tag `reader-1.0.1` in `night-reader`. Olga Smirnova answers for it.

A mail of a hotel at night goes in; `wake` or `wait` comes out, and `wake` calls the person on duty. Not for judging how well we answer.

## What it consists of

The first part that says `wake` ends it.

| Part | Made from |
|---|---|
| rule: neither German nor English | set by us |
| rule, new: a phone or tablet is lost | K-4 of "Which mails cannot wait", version 2 |
| `weights.json`: a logistic regression over 1,874 words | `train` of "Night mails 1"; `C` 1, the best of five on `choose` |
| limit 0.30; the number is no probability | the highest that missed none of `choose` |

## What was tried

On `choose`, 23 mails that cannot wait and 115 that can:

| | Missed | Woke for nothing | |
|---|---|---|---|
| E-1: 34 words chosen by hand | 9 | 12 | dropped |
| **E-2: regression over words** | 0 | 14 | **taken** |
| E-3: a small language model | 0 | 11 | dropped |

E-3 would save a night in five months, but nobody could see why it woke us.

## How well it does

On `test`, 201 mails that 1.0 had not seen:

| | Wanted | 1.0 | 1.0.1 |
|---|---|---|---|
| let wait wrongly | at most 1 in 20 | 3 of 63 | 0 of 63 |
| woke for nothing | at most 2 of 8, a month's mails | 19 of 138 | 19 of 138 |

The new rule was made after those 3, so for 1.0.1 this is no test; what it misses, only new mails will show. 51 of the 63 were made up.

## Where it errs

| | So |
|---|---|
| Trouble no mail of `train` tells of waits until morning, and a hotel is without help | Elena Volkova reads every mail of the night the next working day |
| It wakes us for nothing in 7 of 26 English mails | more English mails in the next version |

## Making and running it

`make reader` takes 40 seconds and gives the same weights until January 2029, when the oldest mails go; so `weights.json` is kept. It runs on our platform, and no mail leaves it. Elena Volkova read all words: no names. `night-reader why <mail>` shows the version, the part and the words that decided.

---

Beside a prompt:

> **Labeller, prompt 4**, 10 July 2028, Marta. Labels new issues; not for closing them. `small-2028-06` of ExampleAI, whose training is not known. Right in 47, 46 and 47 of the 50 issues in `eval/`, which helped to choose the prompt; always `question` would be right in 21. Prompt 3 had 41. It mixes up `question` and `documentation`.
````
