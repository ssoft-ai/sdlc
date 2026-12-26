# Typical project authorization records

The first example below is the word by which a small company starts a project with a customer, with a change made on the way.
Follow its form: what may be done from now on in a sentence, what is to come out, then who leads it and may decide what, then what it gets, then the points at which one looks at it.
The second is the word for a small trial, as a comment on an issue.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# The terminal goes to a second hotel

Weber Hotel Software. P-7 in "Our projects". Version 2, 2028-02-21; first given on 2027-12-13. In force.

**Lena Brandt may build a second terminal, and make it ready for the hotel Rosengarten. It goes to the hotel only when Jonas Weber says so on 2028-04-06.**

## What it is for

At the Rosengarten the last receptionist leaves at 20:00. Who comes later waits for Ms Peters, the manager, who drives over from home. It has wanted a terminal since the summer, and has signed on 2027-12-10.
For us it is goal 2 of "Where we want to go": we want to know whether a terminal runs in a house we did not know when we made it. Before that we build no third one.

## What is to come out

| | Told by | By |
|---|---|---|
| a terminal in the entrance of the Rosengarten, which lets a guest check in, pay and get a key at night | Ms Peters accepts it by the list of the contract | 2028-04-14 |
| four weeks of use | on 19 nights of 20 nobody had to be called | 2028-05-12 |
| a page from which someone else than Lena Brandt can put up the next one | Petr Ivanov has read it and asks nothing | 2028-05-12 |

It meets what guests and hotel need by "What we ask of the self check-in terminal", St-1 to St-7.
**Not in it:** new functions; terminals for more hotels; the locks of the Rosengarten, which take our cards, as tried on 2027-12-02.

## Who leads it

**Lena Brandt**, from 2027-12-13 until 2028-05-19 or until Jonas Weber ends it. She answers for the terminal being safe, on time and within the money, and has said yes.

| She decides alone | Jonas Weber decides |
|---|---|
| how it is built, and in which order | whether it goes to the hotel |
| orders within the 5,000 EUR, up to 1,000 EUR each | more money; a single order above that |
| days with the Rosengarten up to a week later | later than that; anything that changes the contract |
| to stop the terminal at once when a guest or a key is in danger | when it starts again |

| | Does | Days |
|---|---|---|
| Lena Brandt | builds, tries, puts it up; writes the page | 35 |
| Petr Ivanov | the way to the Booking API | 6 |
| Elena Volkova | shows it to the staff of the Rosengarten, is there on the first morning | 4 |

Olga Smirnova has agreed to the days of the two on 2027-12-13. The next version of the Booking API gives way by them.
Someone is ill for more than a week: Lena Brandt tells Jonas Weber, and the day at the hotel moves. Nobody stands in for her on the devices yet; we accept that until then.

## What it gets

| | EUR |
|---|---|
| parts, as listed in the plan | 4,140 |
| transport and putting up | 260 |
| kept back, for Lena Brandt to use | 600 |
| **together** | **5,000** |

And 45 days of ours, and the workshop, with room for two terminals from 2028-02-04. The hotel pays by the contract when it has accepted.
What our insurance asks for in the workshop, and the rules on equipment under 230 V, hold here too.

## When we look at it

Each Monday Lena Brandt writes three lines into `#terminal`: what is done, what is next, what worries her. A danger for a guest, or a day that will not hold, she tells Jonas Weber the same day.

| By | There has to be | Then |
|---|---|---|
| 2028-01-10 | the plan, agreed with those who work in it | Jonas Weber allows the parts to be ordered. *Done on 2028-01-10* |
| **2028-04-06** | the terminal has run ten days in the workshop; both conditions met | **Jonas Weber says whether it goes on 04-10.** If not, he calls Ms Peters himself |
| 2028-05-12 | the three results | the project ends by 05-19, or we say what is missing |

## Allowed

- 2027-12-13: to plan. Jonas Weber, who leads the company.
- 2028-01-10: to build and to try, by the plan of 2028-01-07.
- Not yet: to bring it to the hotel.

## Changed

**2028-02-21, Jonas Weber, by the assessment of 2028-02-18.** The terminal goes to the hotel only if by 2028-03-06 each of its changes is read by someone else before it goes in, and the way back of its release has been tried in the workshop. Elena Volkova says on 03-06 whether both are so. Money and days stay as they were; the time for the reading is given beside them by Olga Smirnova.
Told to Lena Brandt, Petr Ivanov, Olga Smirnova and Elena Volkova, who were there. Ms Peters need not know: the day stays.
````

````markdown
**Yes, try it.** Jonas Weber, 2027-10-04

- **What:** the platform starts the whole service for a single change, with an address of its own, so that two changes no longer wait for the same staging. Asked for by Jana Kovac in this issue.
- **Marek Dahl** leads it, and has said yes. He sets it up as he thinks best.
- **At most** 15 days of his and 60 EUR for servers, from today until 2028-03-03. The move of the backups to other disks waits for it.
- **With the calendar team only.** Whoever else wants to take part asks him and whoever answers for their product.
- **Not:** in production, and nothing with real data of guests.
- **On 2028-03-06** he tells all of us: does it work, how many waits did it save, what would it cost in a month? Then I decide whether it stays.
- If the money is gone earlier, stop and write here.
````
