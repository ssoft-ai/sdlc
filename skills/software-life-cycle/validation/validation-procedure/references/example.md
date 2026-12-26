# Typical validation procedure

The example below is the procedure of a session in which a receptionist tries a page of a small web service.
Follow its form: what is to be shown, then what has to be ready, then the words and the tasks, then what is written down.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# VP-2: A receptionist books for a group

Version 2, 2027-02-12. For the sessions of the plan "Can receptionists book for a group?", on a build of 2.1.0.
Change from version 1: task 2 no longer says "group booking", the words on the button.

Elena Volkova conducts and plays the caller; she knows how the desk of a hotel works. Petr Ivanov writes, and does not speak.

Success: task 1 done in 5 minutes without help; after task 1 and task 2 no room booked twice or on a wrong date.

## Before each session

1. Reset the hotel "Trial" on staging: 20 rooms free from 2027-03-05 to 2027-03-08.
2. Log in as `reception-trial` on the receptionist's own computer, with the start page open.

## Opening, read aloud

> We are trying a new page, not you. If something is hard, the page is at fault, and that is what we want to know.
> Please say aloud what you are looking for. I will play the caller. I will help with the page only if you are stuck, and you can stop at any time.
> We record the screen, without your face and voice. Is that all right?

Start the recording once the receptionist has agreed.

## Tasks

| | Read aloud | Done when |
|---|---|---|
| 1 | "Hello, this is Maria from the choir. We are eight, coming from the 5th to the 7th of March. Two of us share a room, the others sleep alone." | seven rooms stand booked from 2027-03-05 to 2027-03-07, one of them for two |
| 2 | "It is Maria again. One of us cannot come. Can you take that room off?" | six rooms remain, and the others are unchanged |

The time of task 1 runs from the end of the call's text to the message that the rooms are booked.

## Helping

To a question about the page answer: "What would you do if I were not here?"
Help after 2 minutes without progress, with a single hint. The task then counts as not done alone.

## Written down

For each task: the time, done alone, with help or not, the rooms booked, each place where the receptionist hesitated or went back, and their words as spoken.
What the observer thinks of it goes into a column of its own.

## Asked at the end

- What did you expect to happen when you chose the dates?
- How do you book a group today?

## Stopping and closing

Stop where the receptionist wants to, or a guest needs them.
Afterwards log out, put the recording into the folder of the trial and enter the row of the session in the sheet.
````
