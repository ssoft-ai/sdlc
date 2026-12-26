# Typical reuse plan

The example below is the plan of a small company whose products have solved the same problem several times.
Follow its form: what it is to bring, what is shared and why this first, the rules for the projects, then the work with its cost.
Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

````markdown
# Reuse across our products

Weber Hotel Software. Version 1, 2027-05-10, by Olga Smirnova.
In force by the decision of Jonas Weber of 2027-05-12, with the 16 days it asks for. Petr Ivanov, Elena Volkova, Jana Kovac and Lena Brandt have agreed to their parts.

**What several of our products need, we make once. We begin with the time and the night at a hotel.**

On 2027-03-28 the clock changed, and the calendar and the calendar file of the Booking API both showed arrivals at the wrong hour. The same mistake, made twice; the terminal was about to make it a third time.

## What we want to reach

| | Goal | By |
|---|---|---|
| on the way | the Booking API, the calendar and the terminal take the time and the night from the same part | 2027-07-31 |
| G-1 | no hotel reports a wrong hour after the clock changes on 2027-10-31 | 2027-11-30 |
| G-2 | each part we share is used by two products | 2027-12-31 |
| G-3 | the parts have saved 13 days, by the estimate of those who would have done the work | 2027-12-31 |

## What it covers

The Booking API, the calendar, the terminal, and what we order from others for them. Code, data for tests and templates. Not the work of the platform team, whose servers have little in common with our products.

All of these are about the same thing: hotels, nights and arrivals. That is the only field we take up; payments may be the next, if this works.

**Why so small.** We could have built a common base for all products. It would take months, and the terminal cannot wait for it. So a part comes out of the product that has the best one, and the others move to it.

## What we share

A part is chosen when a product has it, another is going to need it within half a year, and a mistake in it would harm a hotel or cost us days.

| Part | Comes from | Who will use it | How to get and use it |
|---|---|---|---|
| `hoteltime`, the time and the night at a hotel | the Booking API | Booking API, calendar, terminal | its description on the shelf |
| `hotel-samples`, made-up hotels with bookings | the staging data | terminal, whoever builds an app for us | its description on the shelf |
| `runbook-template` | the runbook of the Booking API | Booking API, calendar | its first lines |

## What a project does

1. **Look first.** Before you write something that has to do with hotels, nights or bookings and that takes more than a day, look on the shelf, the list of our shared parts in the repository `shelf`.
2. **Take what fits.** Try it, and propose it in an issue of your product; whoever answers for the product decides. It goes in unchanged. If something is missing, ask its keeper.
3. **Or say why not.** Write the reason into the issue. Nobody has to ask for leave. Olga Smirnova reads these reasons each quarter: the same one twice is a fault of the part.
4. **Offer yours.** If you see that another product needs what you have, offer it in an issue of `shelf`.
5. **Tell how it went**, a month after you have taken a part.

New versions are taken with the next release of the product.

## How a part is made

It has a single purpose, its own tests and a description of what it is for, how it is used and where it does not fit. No fault that stops a product may be open. Its name says what it does, in small letters, without the name of a product. Its users change nothing for a new version unless the first number changes.
How it is let in, kept and dropped: "How we keep what our products share".

## The field: hotels, nights and arrivals

Each product has its own words and its own idea of when a night ends. So we write down the words, the rules that hold everywhere, and where the products may differ.

| Step | Who | By |
|---|---|---|
| gather the words and the rules from the products and from two hotels | Petr Ivanov, Elena Volkova | 2027-05-21 |
| write the model: a table of the words, a diagram, the rules as sentences | Petr Ivanov | 2027-05-27 |
| go through it together, with the manager of the hotel Lindenhof | Petr Ivanov, Jana Kovac, Lena Brandt | 2027-05-31 |

Then it lies on the shelf, and Elena Volkova has it.

## The work

| | Who | Days | By |
|---|---|---|---|
| the shelf set up: the list, the registry, the rules | Elena Volkova | 1 | 2027-05-26 |
| the model of the field | Petr Ivanov and the others | 2 | 2027-05-31 |
| `hoteltime` taken out of the Booking API and tested over the changes of the clock | Petr Ivanov | 4 | 2027-06-04 |
| the terminal takes it | Lena Brandt | 1 | 2027-06-25 |
| the calendar takes it in place of its own | Jana Kovac | 2 | 2027-07-16 |
| `hotel-samples` made | Elena Volkova | 2 | 2027-09-17 |
| questions and faults, until the end of the year | the keepers | 3 | |
| the look back | Olga Smirnova | 1 | 2028-01-17 |
| **together** | | **16** | |

No money beyond that: the registry is part of our repository host. The days come off the work for the Booking API 2.3, the calendar and the terminal.
We expect 13 days saved by the end of the year, so it does not pay yet. After that the parts cost about 6 days a year, and each further product saves about 5 on the time alone. We want it all the same: a wrong hour costs a hotel more than it costs us.

Nobody but Petr Ivanov has made a package. He shows the others on 2027-06-08.

## Who

| | |
|---|---|
| Jonas Weber | backs it and gives the time; each January he says whether he still does |
| Olga Smirnova | runs it |
| Jonas Weber, Olga Smirnova, Jana Kovac | decide on what is shared and on changes of this plan, on the third Monday of January, April, July and October |
| Elena Volkova | keeps the shelf |
| Petr Ivanov | works out the field |

## When something is wrong

With a part: an issue in `shelf`, for its keeper. With the words or the rules of the field: the same, for Petr Ivanov, who asks the other products before anything changes. With this plan: tell Olga Smirnova.
A change is told in `#shelf` and in an issue of each product it touches.

What can upset it: Petr Ivanov is away and a fault in `hoteltime` waits. Lena Brandt reviews every change of it, so that a second person knows it.

## How we tell

Elena Volkova keeps the list of who uses what since when. On 2028-01-17 Olga Smirnova reports on the goals, the days and what we have learned, and we decide how to go on.
````
