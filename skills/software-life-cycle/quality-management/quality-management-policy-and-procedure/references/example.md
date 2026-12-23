# Example of a quality management policy and procedure

Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

The policy of a small company, kept as a page in its handbook:

````markdown
# What our customers can rely on

Version 1, issued on 2027-04-26 and in force from 2027-05-03 by the decision of Jonas Weber, who leads the company.

Hotels run their business on what we make. When it fails at night, a guest stands at a locked door. So we promise little, and keep it.

**We owe every hotel three things: that no booking is lost, that a guest is never left without help, and that we say at once when something is wrong.**

This holds for the Booking API, the self check-in terminal and everything we build for them. For what we buy we answer to the hotels in the same way. It leaves out what a hotel builds itself on our interface, since we can neither test nor correct it.

## What comes first

1. The safety and the data of the guests.
2. No booking lost or doubled.
3. The service is there.
4. The day we have named.
5. New functions.

What stands higher does not give way to what stands lower. On 2027-01-27 the disk was full and no guest could book. We put version 2.0 aside until the job that had filled the disk was corrected, less than a week before the day we had named. That was right.
In doubt ask whoever answers for the product; Jonas Weber, if the money or the contract is concerned.

## Goals

Each product has two to five, in its quality plan, each with a figure or a state that can be missed. They come from the contract, and from what hotels complain about.
Whoever answers for the product proposes them each January; Jonas Weber decides. A goal that was never in danger for two years is made harder or dropped.

For all of us: no hotel leaves because of a fault of ours. In 2026 one did.
And nobody who works here wants to leave because of the work. Jonas Weber asks each of us every January.

## Everyone's part

- **Whoever talks to a hotel** promises nothing before those who have to do it have said yes.
- **Whoever builds** shows that it works, by a test that can fail.
- **Whoever reviews** asks what they do not understand. Nobody approves their own work.
- **Whoever answers a call** writes down what the hotel said, not what we think it meant.
- **Whoever sees something wrong** says so the same day. Nobody is blamed for a fault they report.

## Who answers for it

| | |
|---|---|
| Olga Smirnova | the Booking API |
| Jonas Weber | the terminal; the quality of all we do and that this page is kept; the time and the money it takes |

## How we go about it

| | What | Told in |
|---|---|---|
| Before we sign | those who will build and run it read the contract, and say what they cannot keep | this page |
| Before we build | someone other than the author reads what is wanted: can it be told when it is done? Whoever will try it writes down how | "How we work" of the product; the quality plan |
| While we build | tests at each change, a review by another person | the quality plan |
| Before it goes out | the criteria of the release are met; whoever answers for the product says yes | the quality plan |
| In use | we measure what we have promised, and ask the hotels once a year | "What we measure" |

Each row starts from what the row above it leaves. A fault found in a row goes back to the row it comes from, and what is found in use goes into the next contract.

Each product has a quality plan. It may ask for more than this page, and for less only if Jonas Weber agrees and the plan says why.

## When it goes wrong

A fault goes the way of "How we handle problems". When the same cause comes back, we change the way we work, not only the program.
When a goal is missed, whoever answers for the product tells Jonas Weber the same week why, and proposes what will be different. He decides. If a hotel was promised it, the hotel hears it too.

## How we get better

On the third Monday of January, April, July and October we go through the goals, the complaints and the faults that came back. What we decide is written on the board "Quality", with a name and a day.
Each January we read this page again.

The contract with the hotels asks for 99.5 % of the requests answered and a mail before each release; the quality plan of the Booking API carries both. We hold no certificate. We follow no standard as a whole, and say so when a hotel asks.
````
