# Typical system element description

The example below is the description of a bought part of a small system: the dispenser that gives out the key cards in a terminal at which hotel guests check in by themselves.
Follow its form: what the element is for, what it has to meet, what the others rely on, then how it is checked.
Leave out an element of Content whose condition does not hold.
Replace the content with that of the element at hand.

````markdown
# Element EL-3: key dispenser

| | |
|---|---|
| System | self check-in terminal, system requirements 1.1 |
| Version, state | 1.0, baselined on 2027-04-26 |
| Obtained | bought: CardFeed 60, with the frame made by our workshop (drawing TF-12) |
| Data sheet | CardFeed 60, edition 4, in `docs/parts/`; it holds all that is not said here |

## What it is for

It writes a key card for a room and gives it to the guest. It does not decide who gets which card: the program on the terminal does.

## What it has to meet

| Id | Requirement | From |
|---|---|---|
| K-1 | writes cards the locks of the hotel Lindenhof open with | C-1 |
| K-2 | from the order to the card in the slot: 6 seconds at most | P-1 |
| K-3 | takes 40 cards or more, filled in 5 minutes without a tool | H-2 |
| K-4 | never gives a card twice for the same order, a power cut in between included | X-2 |
| K-5 | tells when fewer than 5 cards are left, and when it is empty or jammed | X-3 |
| K-6 | works from -20 to 40 degrees | E-1 |
| K-7 | the hotel replaces the feed roller in 15 minutes | Q-2 |
| K-8 | a card the guest has not taken opens no door | S-1 |
| K-9 | the card can be taken from a wheelchair | H-1 |

## What the others rely on

| Characteristic | Value | Source |
|---|---|---|
| width, height, depth in the frame | 180, 240, 310 mm, each up to 2 mm less, never more | drawing TF-12 |
| cards | 60; 0.76 mm thick, from 0.70 to 0.82 mm | data sheet |
| time for a card | 4 seconds, 6 at -20 degrees | measured, 2027-04-20 |
| power | 24 V, 2 A at the most | data sheet |

| Interface with | |
|---|---|
| the computer of the terminal | USB. The program sends an order with a number of its own, the room and the days. The answer is `taken`, `returned` for a card not taken, `empty` or `jammed`, with `low` when fewer than 5 cards are left. A number already carried out gets its first answer again. After `returned` the program sends an order with a new number. The commands: data sheet, chapter 5 |
| the power supply of the terminal | 24 V, up to 2 A; the computer can switch it off and on |
| the housing | four screws M4; the slot lies 95 cm above the ground |
| the guest | the card stands out 30 mm and is drawn back after 20 seconds |
| the receptionist | the drawer opens to the back with the key of the housing |

## When it fails

| It shows | It does | The rest of the system |
|---|---|---|
| `jammed` | tries twice, then stops | shows the number to call before the next guest begins |
| `empty` | stops | the same |
| no answer for 10 seconds | - | switches its power off and on once, then the same |

## Protection

A card drawn back is wiped before it falls into the box inside. The box and the drawer open only with the key of the housing, which the reception keeps.

## Upkeep

The feed roller is replaced every 20,000 cards, about every two years. A roller is kept at the hotel. The receptionist does it, wipes the slot and empties the box each week, with the page beside the dispenser.

## How it is checked, before it goes into the terminal

| Requirements | How |
|---|---|
| K-1 | 20 cards tried on the locks of three rooms |
| K-2, K-5 | filled with 60 cards and run empty, twice, with the times recorded; a bent card put in |
| size, power, height of the slot, the 20 seconds | measured on the dispenser delivered |
| K-9 | tried with a guest in a wheelchair |
| K-3, K-7 | a receptionist who has not seen it before, with the page only |
| K-4 | the power cut 30 times during an order |
| K-8 | 10 cards left in the slot, then tried on the locks |
| K-6 | 4 hours at -20 and at 40 degrees, then 60 cards |

## Why this one

The locks accept cards of two makers. The other dispenser is cheaper by 300 EUR and does not know the number of an order, so K-4 would be left to the program. If CardFeed 60 is no longer sold, the other is looked at again.
````
