# Typical document templates

The first example below is the template of a runbook, a file on the shelf from which several teams copy.
Follow its form: a note for the writer that is deleted, then the parts in their order, each asking for what its reader needs, with the condition where a part does not always belong.
The second is the form behind a new merge request, which the tool offers by itself.
Leave out an element whose condition does not hold.
Replace the content with that of the kind of document at hand.

````markdown
> **Template: runbook.** For a service someone has to bring back at night; not for a device in a hotel, which needs a page for its staff.
> Copy this file, fill in what stands in `<...>`, and take out the sections that do not apply. Keep the order: the person on call looks for the alarm first.
> Taken from the runbook of the Booking API, where it has been in use since 2026. Version 1; template, `operation`. Taken onto the shelf by Elena Volkova on 2027-05-24, tried. It needs nothing, and no fault is known. Enter your product in `users.md`.
> Keeper: Petr Ivanov.
>
> English, short sentences, one command a line that can be copied as it stands. Say "you" to the person on call, who is tired and may not know the service. Dates as 2027-05-24. Put in **bold** what cannot be undone.
> Well filled in: `docs/runbook.md` in the repository `booking`. A search for `<` has to find nothing but the commands when you are done. Then delete this note.

# Runbook of <service>

For <versions> on production, `<address>`. Last changed <date>, by <who>. A copy for the case that the repository cannot be reached: `<place on another server>`.

<In two or three sentences: what the service does, in how many instances it runs, what it needs, and who needs it.>
You need <role or access>. <Who> gives it.

## All is well when

- <a request one can send, and the answer it gives>
- <where one sees errors and times, and which values are normal>

## Alarms

| Alarm | Raised when | Go to |
|---|---|---|
| `<name, as it stands in the message>` | <value and time> | <heading below> |

<!-- One section for each alarm. Name it by what is seen, not by its cause. -->
## <What is seen>

1. <The first thing to look at, and what to do when it shows this.>
2. <The next one.> **<What this step destroys or cannot undo, before the command.>**
3. None of this, or no better after <minutes>: <how to keep the harm small>, and call <who>.

It is over when <what one sees then>.

<!-- Only when the service keeps data. -->
## Backup

<When, where to, how long it is kept, how one is made by hand, and what to do when it fails.>

Restore, about <minutes>. **<What is lost, and who has to agree.>**

1. <Command, and how one sees that it worked.>

Last tried on <where>: <date>, <who>, <minutes>.

<!-- Only when something has to be done by hand again and again. -->
## Regularly

| What | When | How |
|---|---|---|
| <task> | <day> | <command or section> |

## Who

The person on call: <number>. <Who decides on going back or restoring, who knows the data, who runs the platform, each with a number.>
````

````markdown
<!-- Form of a merge request in `booking`, version 2, 2026-11-23, in force. Kept by Petr Ivanov; a change goes through a merge request.
     It lies in the folder from which the tool puts it into each new request. This text does not show there.
     New in version 2: "Checklist" is gone, everyone ticked it unread. Well filled in: !98.
     English, whole sentences; author, day and branch come from the tool. -->

Closes #<number>

## Why

<!-- What was wrong or missing, for whom. Two sentences do. -->

## What changes for those who use it

<!-- Or: nothing. Goes into the changelog as it stands here. -->

## How I tried it

<!-- What you did and saw. The pipeline need not be named. -->

## Look here first

<!-- Only if you are unsure of a place, or it can do harm. Otherwise delete the heading. -->
````
