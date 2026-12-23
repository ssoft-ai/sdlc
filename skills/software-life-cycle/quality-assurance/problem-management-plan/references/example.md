# Typical problem management plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# When something is wrong with the Booking API

Holds from 26 October 2026.

## Reporting

Whatever does not work as the guide says goes into an issue of the form "Problem": what you did, what came, what you expected, the version. Support writes it for the hotels. A wish goes into "Improvement". What is critical is called in, see "What cannot wait".

A hole somebody could use, or guests seen by a stranger, go to security@booking.example instead, and are called in if it is happening now. Petr Ivanov, or Elena Volkova when he is away, finds out what was seen; Olga Smirnova decides what follows.

## Severity

| | By what you tell it | Answer | Corrected |
|---|---|---|---|
| critical | no guest can book, or a booking can be lost or doubled, or strangers can see guests | within 30 minutes, day and night | at once |
| high | a hotel or a guest is stuck, and there is no way around | the next working day | aim: 2 weeks |
| medium | there is a way around | within 3 working days | aim: 3 months |
| low | nobody is held up | within 10 working days | when somebody works on that part |

In doubt take the graver. Of two alike, the one more hotels have comes first.

## The way of a problem

1. Each working morning Elena Volkova gives new issues a severity and a person, and tells the reporters what comes next and a way around. Petr Ivanov stands in for her.
2. That person writes the cause into the issue; for a low one a guess will do.
3. Elena Volkova, or Petr Ivanov where she corrected it, tries the reporter's case on staging. With the release she tells the reporter and closes it.

Where a time will be missed, she tells the reporter the new day, and Olga Smirnova, who takes somebody off other work. She closes an issue whose reporter owes us an answer for 4 weeks. Only Olga Smirnova leaves a problem as it is, and the reporter gets the reason.

## What cannot wait

1. Call 555-0140. After 10 minutes without an answer it rings at Olga Smirnova's, after 10 more at Elena Volkova's. Whoever answers leads.
2. First stop the harm: they may turn a function off or take back the last release without asking, but change or delete no booking without Olga Smirnova.
3. Within the hour they send the hotels the prepared mail, and another every 2 hours.
4. Once it is over, they open an issue for the cause, as "high"; a hole goes to security@booking.example.
````
