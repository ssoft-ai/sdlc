# Typical customer support procedure

The example below is the procedure of a small web service used by hotels: the page the hotels see, and the page of those who answer.
Follow its form: where to turn and what to expect first, then how a request is worked on inside.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Help with the Booking API

For hotels that use the Booking API, versions 1.5 and later, on `booking.example` or on their own server. Guests turn to their hotel.

| You have | Turn to | You hear from us |
|---|---|---|
| a question, a wish or something that does not work | support@booking.example | the next working day |
| no guest can book, a booking is lost or doubled, or the guests' data is open to anyone | 555-0140, day and night | within 30 minutes |
| found a way to see or change what you should not | security@booking.example | the next working day |

Working days are Monday to Friday, 08:00 to 18:00. We answer in English and German.

Please send the name of the hotel, the number of the booking and the time it happened. Do not send passwords, or lists of guests. What you send stays in our company.

Not content with an answer? Write to Olga Smirnova, olga@booking.example. She looks into it with someone who has not dealt with it and answers within 5 working days. Still not content: Jonas Weber, who manages our company, jonas@booking.example.

Version 1.5 is supported until 2027-06-30. After that, please use 2.0.

Answers to common questions: `booking.example/help`.
````

````markdown
# How we answer the hotels

Version 4, 2027-02-02, by the decision of Olga Smirnova. For Elena Volkova and whoever stands in for her.

1. Every mail to support@ becomes a request in the tracker by itself, with the sender and what was attached. Elena Volkova adds the hotel, its version, the booking, and what the hotel cannot do meanwhile. The phone goes to the person on call, who writes the request with the same. What stops the work of a hotel goes first, then the oldest.
2. Elena Volkova answers what the help pages or the guide answer, with the link. Petr Ivanov does it when she is away.
3. Something does not work: she tries it with a made-up booking, on staging or, for 1.5, on `staging-15`. Then she reports the problem by "How we handle problems", links the request, and tells the hotel what will happen.
4. A wish: she enters it as "Improvement" and tells the hotel that Olga Smirnova looks at the wishes once a month.
5. The request is closed when the hotel says that it is content, or 10 working days after our answer. It opens again when the hotel writes.

A mail to Olga Smirnova, or the word "complaint", makes a request a complaint. It carries the label `complaint`, comes before other requests, and only she closes it. When she is away, Jonas Weber does it.

On the first Monday of a month Elena Volkova counts the requests by their subject. A question asked five times gets an answer on the help pages.
````
