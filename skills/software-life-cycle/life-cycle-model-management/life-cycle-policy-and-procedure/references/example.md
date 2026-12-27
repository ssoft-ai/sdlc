# Typical life cycle policy and procedure

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# How we work on the Booking API

For all work on the Booking API, by people and agents, from 8 February 2027, by the decision of Olga Smirnova. What is in Build that day goes on as it began. The calendar has rules of its own.

Hotels have to rely on it day and night, and to get what they ask for in weeks.

## The way of a piece of work

| | What is done | You go on when | Says who |
|---|---|---|---|
| **Decide** | an issue tells who needs it, what for, and by what we will see that it works | it stands in a release | Olga Smirnova |
| **Build** | changes small enough to review in a sitting, each with its test | the pipeline is green, and somebody who did not write it has approved it | the reviewer |
| **Try** | somebody who did not build it goes through the issue on staging | each point of the issue holds there | whoever tried it, but no agent |
| **Release** | the steps of the release plan | its conditions are met | Olga Smirnova |
| **Look after** | the hotel that asked is told; a month later we look whether it is used | both stand in the issue | Elena Volkova, who closes it |

What fails goes back to Build. Jonas Weber stands in for Olga Smirnova, Petr Ivanov for Elena Volkova.

An agent may do any work, but approves nothing. What it writes counts as written by whoever gave it the task.

## What goes differently

- **A correction**, of what does not do what the guide says: "How we handle problems" says how soon, in place of Decide.
- **A new main version**: a plan takes the place of the issue. The design is reviewed before the code, and in Try hotels run their own programs against it.
- **Only a text or a comment**: Decide and Try fall away. The review never does.

## When it does not fit

- Something critical at night: whoever is on call acts alone. Somebody else reviews and tries it the next working day.
- Anything else: ask Olga Smirnova. She answers in the issue.
- A rule is in the way: write an issue `how-we-work`. She goes through them each month.

## Where the rest stands

"Configuration management", "Coding standard", "How we assure the quality" and the agreement with the hotels.
````
