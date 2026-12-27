# Typical document template

Follow the form of the example below, and replace the content with that of the kind of document at hand.

````markdown
> **Template of a runbook**, for a service somebody has to bring back at night; for a device in a hotel take `device-page.md`.
>
> Copy this file, fill in each `{{...}}`, and delete the section marked "only if" where it does not apply, the comments, and this note. A search for `{{` and for `<!--` then finds nothing.
>
> The reader is tired and may not know the service: one command a line, to be copied as it stands, and in **bold** what cannot be undone. Well filled in: `docs/runbook.md` of the Booking API.
>
> Version 2, in force since 7 June 2027, kept by Petr Ivanov.

# Runbook: {{service}}

For version {{number}}. Last gone through on {{day}} by {{name}}.

Without it {{who cannot do what}}. It runs on {{servers}}. You need {{role}}; {{name, number}} gives it to you.

## Alarms

| The message says | Go to |
|---|---|
| {{text as it stands in the message}} | {{heading below}} |

<!-- one section for each alarm -->
## {{What does one see? Not the cause}}

1. {{The command to look with first}}. When all is well it answers {{answer}}.
2. Otherwise, **{{what is lost by the next command}}**: {{the command that helps}}.
3. No better after {{minutes}}: call {{name, number}}.

It is over when {{what one sees then}}.

<!-- only if the service keeps data -->
## Restore

**What was entered after {{the last backup}} is lost.** {{Name, number}} has to agree.

1. {{The command}}. It worked when {{what one sees then}}.

It takes {{minutes}}, last tried on {{day}}.
````

The form of a merge request, which the tool puts into each new one and to which it adds the author and the day:

````markdown
<!-- For every change in `booking`. Delete each heading whose comment begins with "Only if" where that does not hold. The comments do not show in the request. Version 3, in force since 14 June 2027, kept by Petr Ivanov. -->

Closes #{{number}}

## Who was missing what?

## What becomes different for the hotels?

<!-- Only if they notice it. Goes into the changelog word for word. -->

## What did you see when you tried it?

<!-- Such as: moved a booking on staging, and the old room was free. The runs of the pipeline show by themselves. -->

## Where are you unsure?

<!-- Only if there is such a place. -->
````
