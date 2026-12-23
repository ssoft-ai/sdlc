# Typical customer satisfaction survey

The example below is the yearly survey of a small web service among the hotels that use it.
Follow its form: what the project wants to decide, whom it asks, then the mail and the questions as the hotels see them, then how the answers are read.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# How content are the hotels? February 2027

We decide by it what comes first after 2.0: the pages for phones, or a better support. It covers the time since February 2026.

**Asked:** the manager and a receptionist of each of the 24 hotels, and the 2 hotels that left in 2026; 52 people. We need answers from 15 hotels. The hotels that left are asked about their last months with it.
**When:** mail in English or German on 2027-02-08, a reminder on 2027-02-15, open until 2027-02-19.
**Fewer than 15:** Elena Volkova calls the hotels that have not answered.

## The mail

> Dear Ms Brandt,
>
> how content are you with the Booking API? Five questions, three minutes: `booking.example/survey`. Please answer by 19 February. Your answers decide what we improve first after version 2.0.
>
> Elena Volkova and Olga Smirnova read your answer with the name of your hotel and whether you are its manager or a receptionist. No one else does. We delete it at the end of 2027, and tell you in March what we make of the answers.

## The questions

| | Question | Answer |
|---|---|---|
| 1 | How content are you with the Booking API? | 1 not at all to 5 very |
| 2 | How well can you do your daily work with it? | 1 not at all to 5 very well |
| 3 | You wrote to us or called: how content were you with our answer? | 1 not at all to 5 very; did not write |
| 4 | Where do your guests book most? | phone, computer, at the desk, do not know |
| 5 | What should we change first? | free text |

## Reading the answers

For questions 1 to 3 the share of 4 and 5, for all and for managers and receptionists apart, beside all in 2026: 78 %, 71 %, 84 %. These three keep their wording each year; 4 is new.
Question 5 is sorted by subject by hand.
Elena Volkova calls each hotel that gives a 1 or a 2 within a week.

The report is due on 2027-03-05, a summary goes to all hotels by 2027-03-12.
````
