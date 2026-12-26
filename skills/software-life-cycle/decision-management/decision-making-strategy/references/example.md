# Typical decision making strategy

The first example is the page of a small team, the second the lines of a small open project for its agent.
Follow the form of the one nearest to the work: which questions need a decision at all, then who takes which and how, then what holds until then and afterwards.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# How we decide on the Booking API

Version 1, 2027-09-20, by Petr Ivanov. In force by the decision of Olga Smirnova of 2027-09-22.
Elena Volkova, Nora Lindqvist and Jana Kovac read it before.

**Decide yourself what you can undo within a day and nobody else notices. For the rest, look into the table.**

From June to August we took 14 decisions that went beyond a single change. The library for spreadsheets was chosen in June and again in August, as nobody had written down the first choice. Whether hotels may set a price for a group lay for three weeks, as each of us thought that another would decide. We want each question to have someone who answers it, and an answer that stays.

It holds for the Booking API, for people and for agents. The calendar decides for itself.

## Which kind is it?

Take the first row that fits.

| | It | Such as | Decides | Is heard before |
|---|---|---|---|---|
| **A** | changes what the hotels get, or what we have promised them | hotels may do something new; a version ends; a day we have named moves | Olga Smirnova | Petr Ivanov on the design; Elena Volkova for the hotels |
| **B** | takes more than three days to undo, or changes what the programs of others read | a database, a library we build on, an answer of the interface | Petr Ivanov | another developer; Jana Kovac, where the calendar reads it; Olga Smirnova, where it takes more than five days or any money |
| **C** | is noticed by others, and can be undone | the name of a field not released yet, a new check in the pipeline | whoever does the work, with the one who reviews it | nobody |
| **D** | stays inside your own change | a name, the order of steps, how a test is built | whoever does the work | nobody |

Whoever decides answers for what follows from it.
Away: Petr Ivanov decides for Olga Smirnova what cannot wait, Elena Volkova for Petr Ivanov.
Two who cannot agree within a day on what is a C go to Petr Ivanov. If Olga Smirnova and Petr Ivanov cannot agree, they go to Jonas Weber.

**An agent** decides a D. For anything above it brings the options with a recommendation, and the person who gave it the work takes it from there.

**Settled elsewhere:** the words the hotels read are Elena Volkova's, by "How we work on the Booking API". Releases in the release plan, risks in "How we handle risks", errors in "How we handle problems", what is reviewed in "Review of a change". Money that is in no plan and contracts: Jonas Weber.

## Where they come from

Mostly from an issue or a review. Also from a risk graded "act", from a problem that comes back, from a figure below its limit, from an idea of a hotel, and from the plan of a new main version, before each of its stages.
Whoever meets one writes an issue with the label `decision`: the question, by when it is needed, and what waits for it.

## How it goes

| | A | B | C |
|---|---|---|---|
| Options | two that could really be taken, and leaving it as it is | two that could really be taken | what comes to mind |
| Weighed by | what we want of it and the limits, written down before we look at the options | the same, and a trial of a day at most | a talk |
| Answer within | a week | three working days | the review |
| Written down in | a record in `docs/decisions/` | a record in `docs/decisions/` | the merge request |
| Told to | `#booking`, and the hotels it touches | `#booking`, and whoever has a program that reads it | - |

First comes what keeps someone from working or a guest from booking, then what a date hangs on, then the rest. On Mondays Olga Smirnova and Petr Ivanov go through the label.

**Figures.** We add up weighted points only where more than two things count and none of them settles it alone. Whoever decides writes the weights down before the values are known. The sum shows where to look; the person still decides.
A value says whether it was measured or estimated. Where the choice would turn with an estimate, we measure first, by "How we find out before we decide". Where a result speaks against what we wanted, it stands in the record all the same. Where two results contradict each other, we find out why before we decide.

## Until then, and after

Go on with what does not hang on the question. Silence is no yes. When the time is over, ask again; after another day, whoever stands in decides.

A decision holds until it is changed. It is opened again when something it rests on has changed or something new is known, and not because someone likes another way better. Whoever would take it today decides, in a new record that names the old one.

## Why like this

We weighed three ways by how fast an answer comes and who bears what follows. That all four decide together costs an hour each and leaves nobody to answer for it. That Olga Smirnova decides everything makes work wait when she is with a hotel. So each question goes to the one who has to live with it.
It could fail in that everyone calls their question a D. So the one who reviews asks: "Is this a D?"

We tried the table on the 14 of the summer: 2 A, 5 B and 7 C, and none fitted two rows.

## Is it any good?

In January and July Petr Ivanov goes through the records: how long each took, and which were opened again and why. More than one that was taken twice, and we change this page. Olga Smirnova decides on it; anyone may propose a change, label `how-we-work`.
````

The lines for the agent of a small open project, in its instructions:

````markdown
## What you decide, and what you ask

- Decide yourself: names, the structure inside a change, the order of the work.
- Ask Marta before: a new package, a change of a function others call, anything that deletes data, anything that costs money.
- Ask once, with the options, the one you recommend and why, so that a "yes" is enough.
- No answer yet: go on with what does not depend on it, and say in the issue what waits.
- Write each answer into the issue, with the reason. What is decided there holds; do not open it again without something new.

In force since 2027-04-12, Marta.
````
