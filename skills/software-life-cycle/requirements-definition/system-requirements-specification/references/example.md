# Typical system requirements specification

The example below is the specification of a small system of equipment, software and people: a terminal at which hotel guests check in by themselves.
Follow its form: what belongs to the system, then the requirements with their identifiers, then how each is shown met.
Leave out an element whose condition does not hold.
Replace the content with that of the system at hand.

````markdown
# System requirements: self check-in terminal

| | |
|---|---|
| Version, state | 1.1, baselined on 2027-04-12 |
| Agreed by | Jonas Weber; the manager of the hotel Lindenhof, on 2027-04-09 |

## The system

A guest who arrives late checks in and gets the key without a receptionist.

| Belongs to the system | Does not |
|---|---|
| the terminal: screen, reader for identity cards, key dispenser | the locks of the rooms |
| the program on the terminal | the Booking API, 2.0 |
| the receptionist who fills the dispenser | ExamplePay |
| the person who helps by phone at night | the telephone line |

## Requirements

Must: without it the terminal is not accepted. Should: may follow later.

| Id | Requirement | Priority | Why | From |
|---|---|---|---|---|
| F-1 | A guest with a booking for the current night gets the key to the room booked, after midnight too | must | the reception is empty from 22:00 to 06:00 | St-1 |
| F-2 | A guest whose booking is not found is connected with a person by voice | must | no one stands outside at night | St-1, St-4 |
| F-3 | A guest pays what is still open before getting the key; where payment does not work, the bill waits until the departure | should | the bill is open at half of the arrivals | St-3 |
| P-1 | From the first touch to the key: 90 seconds for 9 of 10 guests, never more than 4 minutes without help offered | must | three guests can arrive together | St-1 |
| H-1 | A guest can use the terminal in German and English, standing or from a wheelchair | must | the guests of the hotel | St-2 |
| H-2 | The receptionist fills 40 keys in 5 minutes without a tool | must | done each evening beside other work | St-5 |
| I-1 | The system reads bookings and marks arrivals through the Booking API, version 2.0 | must | the bookings are there and nowhere else | St-1 |
| I-2 | The system takes payments through ExamplePay only | must | the contract of the hotel | St-3 |
| I-3 | The voice line goes through the telephone line of the hotel | must | it is there and paid for | St-4 |
| E-1 | It stands under a roof outdoors, at -20 to 40 degrees, on 230 V | must | the entrance of the hotel | St-6 |
| E-2 | It is not wider than 60 cm | must | the way to the door stays free | St-6 |
| Q-1 | In a month, 99 of 100 check-ins need no help | must | a call at night costs more than the terminal saves | St-4 |
| Q-2 | A part that wears is replaced by the hotel in 15 minutes | should | the supplier is two hours away | St-5 |
| S-1 | A key is given only for the room and the days booked, and only to the person who booked | must | anyone can reach the terminal | St-7 |
| S-2 | The system keeps nothing read from an identity card after the check-in | must | the hotel does not want to hold it | St-7 |
| X-1 | Without a connection to the Booking API the system still checks in the arrivals of the night it had loaded before, and marks them once the connection is back | must | the line of the hotel fails about once a month | St-4 |
| X-2 | After a power cut the system is ready again within 5 minutes, with no key given twice | must | the power of the street fails a few times a year | St-4 |
| X-3 | When it cannot give a key, such as with an empty dispenser, it says so on the screen before a guest begins and shows the number to call | must | the guest needs a room, not a terminal | St-4 |
| X-4 | Where the voice line does not work, the screen shows the number to call | must | the last way to a person | St-4 |
| D-1 | No one can touch a live part, with the housing wet or open | must | it stands outdoors on 230 V | St-7 |
| C-1 | The key dispenser is the model the locks of the hotel accept | must | the locks stay | St-6 |

The success hangs on P-1, which carries the 2 minutes of St-1, and on F-2 and X-1 to X-4, which carry St-4: no guest is left outside.

F-2 rests on a person who answers the phone at night. The hotel has this until the end of 2027.

## Operation and upkeep

| Id | Requirement | Priority | Why | From |
|---|---|---|---|---|
| O-1 | A page beside the dispenser says how it is filled and cleaned, and whom to call | must | the receptionists change | St-5 |
| O-2 | A receptionist can fill and clean it after being shown for half a day | must | done beside other work | St-5 |
| O-3 | The program is updated from afar, without a guest at the terminal | should | the supplier is two hours away | St-5 |

## How each is shown met

| Requirements | How | Where |
|---|---|---|
| F-1 to F-3, I-1 to I-3, S-1, X-1 to X-4, O-3 | test | the terminal in the workshop, with the staging of the Booking API and the test account of ExamplePay |
| P-1, H-1, H-2, Q-2, O-2 | trial with 40 guests, a guest in a wheelchair among them, and two receptionists | the hotel, a week |
| E-1, D-1 | the certificate of the maker for the temperatures and the housing, and a week outdoors | the yard of the workshop |
| E-2, C-1, S-2, O-1 | inspection | the terminal and its store |
| Q-1 | the counts of a month of trial use before the acceptance | the hotel |

What the program on the terminal has to do for this stands in its own specification.
````
