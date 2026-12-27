# Typical risk management plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# How we handle risks

For the Booking API. ExamplePay and the calendar team handle their own risks. In force since 7 December 2026 by the decision of Olga Smirnova.

## Grades

Grade a risk as it stands today. In doubt take the higher.

| | Likely | Harm |
|---|---|---|
| low | we would be surprised to see it within a year | only we notice |
| medium | it can well happen within a year | a hotel has extra work, or a promised date slips |
| high | it has happened in the last year, or we expect it to | a booking is lost or doubled, nobody can book for an hour, a hotel has no bookings for a day, or a guest's data get out |

## What follows

| Likely | Low harm | Medium harm | High harm |
|---|---|---|---|
| **High** | live with it | act | stop, act, be ready |
| **Medium** | live with it | watch | act, be ready |
| **Low** | live with it | live with it | be ready |

- **Watch:** name the figure or the event that would show it growing.
- **Act:** put options before whoever decides, and recommend one: first doing without what brings the risk, then making it less likely or less harmful.
- **Stop:** the work that brings it waits for the decision.
- **Be ready:** write down what we do on that day; the owner tries it each January and July. For the database: the recovery plan.

## Who decides

Olga Smirnova. When she cannot be reached and it cannot wait, Petr Ivanov decides what is done, and tells her the same day. Only she lets us live with a risk that asks for more, writing down why, until when.

Petr Ivanov gives out the tenth of each release kept free for what nobody foresaw.

## Finding and following

| When | What | Who |
|---|---|---|
| somebody sees a risk | a line in "Risks of the Booking API", with its grades and an owner; for a vulnerability only the number of its secret issue | whoever sees it |
| a release is planned, a supplier chosen, the database changed | look for risks on purpose | whoever leads that work |
| Mondays | go through what is new or watched; an action two weeks late goes back to whoever decided on it | Petr Ivanov, with the owners |
| the calendar cannot keep a date | tell Petr Ivanov | the calendar team |
| we act on a risk that can touch a hotel, a vulnerability apart | tell it what may happen, and when | Elena Volkova |
| a risk has come true | go on by "How we handle problems"; if the page lacked it or graded it too low, propose a change here | its owner |
````
