# Typical system element description

Follow the form of the example below, and replace the content with that of the element at hand.

````markdown
# Key dispenser (EL-3) of the check-in terminal

Version 1.0, baselined on 26 April 2027.

It writes a key card for a room and gives it to the guest. Who gets which card, the program of the terminal decides.

Bought: CardFeed 60, revision C, in a frame our workshop makes by drawing TF-12. Its data sheet, edition 4, is in `docs/parts/`.

## What it has to meet

| | Needed | From | Shown by |
|---|---|---|---|
| K-1 | its cards open the locks of the hotel Lindenhof | F-1 | 20 cards tried on three rooms |
| K-2 | from the order to the card in the slot at most 6 seconds, from -20 to 40 degrees | P-1, E-1 | 60 cards at each end, after 4 hours there |
| K-3 | gives no second card for the same order, even when the power goes in between | X-5 | the power cut 30 times, at different moments |
| K-4 | a card not taken opens no door | S-1 | 10 such cards tried on the locks |

## What the others rely on

| With | What passes |
|---|---|
| housing | at most 180 mm wide, 240 high, 310 deep; four screws M4, which come with the frame |
| power supply | 24 V, 10 % more or less, and at most 2 A by the data sheet, switched by the computer; both cables belong to the terminal |
| program | USB, commands by chapter 5 of the data sheet. An order has a number, the room and the days. The answer is `given` within the time of K-2, then `taken` or `returned` within 25 seconds. The same number again gets the same answers; after `returned` a new one is needed. Switched on, it draws in a card left standing and is ready within 10 seconds |
| guest | the card stands out 30 mm for 20 seconds, then it is drawn in and wiped |
| receptionist | the drawer opens at the back with the key of the housing |

## When it fails

| One sees | It does | The rest does |
|---|---|---|
| `low`: fewer than 5 cards | goes on | the program tells the reception |
| `empty` or `jammed` | stops | the program shows the number to call |
| no answer in its time | nothing | the program switches it off and on and, once it is ready, sends the order again; then as above |

## Upkeep

The receptionist empties the box of drawn-in cards each week, and changes the feed roller after 20,000 cards, at the latest after two years.

## Why this one

The other dispenser is 300 EUR cheaper but knows no order numbers, which K-3 needs. If CardFeed 60 is no longer sold, we look at it again.
````
