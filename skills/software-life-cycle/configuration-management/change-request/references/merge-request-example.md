# A typical description of a merge request

The example below belongs to a small web service that names the item answered in the title.
Follow its form: the problem without the solution; what changes for a user; the decisions with their constraints; the checks with a result that can be observed.
A small change takes the form of the second one.
Replace the content with that of the change at hand.

````markdown
# 214: Accept a booking that crosses midnight

## Problem

A booking from 23:00 to 01:00 is refused as too short, against F-1.
The night shift of the operations team cannot book a room, and splits each booking at midnight by hand.

## Changes

- A slot that crosses midnight is checked by its true length.
- A slot longer than 480 minutes stays refused.

## Decisions

- `SlotValidator` computes the length from the full timestamps: the times of the day alone do not show the change of the date.
- The interface of `SlotValidator` stays as it is, since `BookingService` is released apart.

## Checks

- [x] `mvn -pl booking-api test` passes; `SlotValidatorTest` holds the slots 23:00 to 01:00 and 23:30 to 00:30, which fail without the change.
- [x] On staging, a booking from 23:00 to 01:00 is accepted and shown in the list of the day it starts on.

Not checked: the night of the change to winter time, which the office excludes by its calendar.
````

````markdown
# 223: The review checklist asks for tests across midnight

Twice a wrong length of a booking passed the review, as nobody asked for such a test (#198, #214). The checklist now asks for one.
````
