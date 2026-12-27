# Typical decision making strategy

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# How we decide on the Booking API

For people and agents, since 22 September 2027, by the decision of Olga Smirnova.

**Settle a C yourself, with your reviewer. Where a question fits two rows, the upper one counts.**

## Which kind is it?

| | It | Such as | Decides; stands in | Is heard before | Weighed | Answer within | Written in |
|---|---|---|---|---|---|---|---|
| **A** | changes what the hotels get or were promised | a version ends | Olga Smirnova; Jonas Weber | Petr Ivanov, Elena Volkova | two real options, and leaving it as it is | a week | `docs/decisions/` |
| **B** | takes more than three days to undo, or changes what other programs read | a library we build on | Petr Ivanov; Elena Volkova | another developer; Jana Kovac, where the calendar reads it | two real options, with a trial | 3 working days | `docs/decisions/` |
| **C** | is anything else | a new check in the pipeline | whoever does the work, with the reviewer | nobody | a talk | the review | the merge request |

Those heard advise; they stop nothing. If you cannot agree on a C, it is a B.

**An agent** settles a C, with the reviewer as everybody does, only where taking back a single commit undoes it. It brings the rest to whoever gave it the work: the options, the one it recommends and why. It never deletes data, spends money or publishes without a person's yes.

## Until the answer

- Write an issue, label `decision`: the question, by when it is needed, what waits for it.
- First comes what keeps a guest from booking, then what a date hangs on.
- Go on with what does not depend on it.
- Silence is no yes. When the time is over, whoever stands in decides within a day.
- If Petr Ivanov and Olga Smirnova disagree whose it is, it is an A.

## Afterwards

Whoever decided tells it in `#booking`; Elena Volkova tells the hotels it touches.

A decision holds until something it rests on has changed or something new is known. Then whoever would take it today decides, in a new record that names the old one.

One you find taken past this page goes to whoever should have taken it, who confirms it or has it undone.

In January and July Petr Ivanov goes through the records: how long each took, which were taken twice. Olga Smirnova decides what changes here.

## Settled elsewhere

Releases in the release plan, risks in "How we handle risks", money that is in no plan by Jonas Weber.
````
