# Example of a training record

Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

The record of a person, kept in the personnel folder of a small company:

````markdown
# Nora Lindqvist - what they have learned and can do

Kept by Olga Smirnova since 2027-06-14. Readable by Nora Lindqvist, Olga Smirnova and Jonas Weber. Deleted two years after Nora leaves.
Seen by Nora on 2027-08-02.

Role: developer on the Booking API, with on-call duty. It asks for the first four skills in the first table at level 2, and for the instruction on information security each year.

| Skill | Level | Shown by |
|---|---|---|
| running the Booking API by the runbook | 2 | each section done on staging without help, 2027-07-16, Petr Ivanov |
| finding a fault from the board | 2 | three made-up faults, 2027-07-30, Petr Ivanov |
| writing to hotels | 2 | two notices, 2027-07-30, Elena Volkova |
| changing the service | 2 | two corrections released, 2027-06-30 |
| changing the database | 1 | a migration carried out with Petr Ivanov, 2027-07-08 |
| Kubernetes | 2 | certificate, see below |
| answering hotels in Swedish | - | their own word |

1: does it with help. 2: does it alone. 3: teaches it to others.

| Learned here | When | From |
|---|---|---|
| how a hotel works, a day of support calls | 2027-06-16, 1 day | Elena Volkova |
| information security, first instruction | 2027-06-14, 1 hour | Olga Smirnova |
| "The first hour of an alarm", version 1 | 2027-07-06, 2.5 hours | Petr Ivanov |
| on call by day, accompanied at night | 2027-07-19 to 2027-07-30 | Petr Ivanov, Elena Volkova |

| Certificate | Issued by | Holds until |
|---|---|---|
| Certified Kubernetes Administrator, 2026-03-02 | CNCF | 2028-03-02 |

From before: five years of running web services, by day only.

**Next:** information security again by 2028-06-14. Changing the database at level 2, with Petr Ivanov, in autumn.

Corrected on 2027-08-02: the day of support calls was the 16th, not the 15th. Noticed by Nora.
````

What the team sees, on a page of its own; everyone on it has agreed:

````markdown
# Who can help with what

| | Olga Smirnova | Petr Ivanov | Elena Volkova | Nora Lindqvist |
|---|---|---|---|---|
| the service at night | - | yes | yes | yes |
| the database | - | yes | with help | with help |
| what the hotels read | yes | - | yes | yes |
| payments, ExamplePay | - | yes | yes | - |

Only Petr Ivanov changes the database without help. Nora Lindqvist learns it in autumn.

2027-08-02
````
