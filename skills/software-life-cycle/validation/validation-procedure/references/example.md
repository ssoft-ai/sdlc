# Typical validation procedure

Follow the form of the example below, and replace the content with that of the trial at hand.

````markdown
# Session: a receptionist books for a group

Version 2, 12 February 2027, for the build `2.1.0-beta.1`. Elena Volkova conducts and plays the caller; Petr Ivanov writes and does not speak. What counts as success stands in the plan "Can receptionists book for a group while the caller waits?".

## Before each session

1. Run `reset-trial`: the hotel "Trial" has 20 free rooms and no booking; "Trial 2" holds the five rooms of task 1, booked.
2. On the receptionist's own computer, open the start page in a private window, logged in as `trial`.

## Said at the start

> We are trying a new page, not you. I play a guest who calls. Do what you would do at the desk, and tell me when you think you are done. I help only if you are stuck for a while. You can stop at any time. Petr takes notes.
>
> May we record the screen? Only the two of us see it, and it is deleted by the end of March. Your hotel does not hear how you did.

Record only after a yes.

## Tasks

| | Elena says | Done when |
|---|---|---|
| 1 | "Hello, this is Maria from the choir, 555-0195. We are eight, for two nights from Friday, the 5th of March. Two of us want a room alone, the others share by two." | five rooms stand booked for the nights of 5 and 6 March, two of them for one person |
| 2 | in "Trial 2", for everyone: "Maria again. One of those with a room alone cannot come. What now?" | four rooms remain, unchanged |

The time runs from the first word until "booked" or "changed" stands on the screen.

## While they work

- To a question about the page: "What would you do if I were not here?"
- After 2 minutes without a step forward, a single hint; the task then counts as not done alone. After 2 more, the next task.
- Where the page fails, the task counts as not done. Where all of staging is down, the session does not count.
- Stop at once where they want to or a guest needs them.

Petr writes for each task the time, a hint, the rooms and nights booked, where they went back, and what they said; what he concludes stands apart.

## Afterwards

1. "What did you expect when you chose the days?"
2. Log out, and put the recording and the notes into `trials/group-booking/`, open to the two of you, under a number, not the name.
3. Elena deletes the recording by 31 March.
````
