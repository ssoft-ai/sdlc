# Typical coding standard

The example below is the standard of a small web service, kept as a section of its guide for contributors.
Follow its form: a heading per element, each rule decidable from the code or by a tool the standard names, what a tool enforces left to its settings.
Its rules fit most languages and may be proposed to a project that has none; replace the language, the tools and the names with those of the project at hand.

````markdown
# Coding standard

Approved by Olga Smirnova, maintainer, on 2026-11-02; earlier versions in the history of this file.

## Scope

The standard covers the Python code of `booking/` and `tests/`.
It does not cover `booking/generated/` and `vendor/`.

## Language

Python 3.13, run by CPython. `import *` is not used, as it hides where a name comes from.

## Compatibility

The code works with PostgreSQL 14 and later, as some of those who install the service run their own.
The integration tests of the pipeline run with 14 as well as with the version in production.

## Tools

| Tool | Settings | Command |
|---|---|---|
| Ruff, format and checks | `pyproject.toml` | `ruff format`, `ruff check` |
| mypy | `pyproject.toml` | `mypy booking` |

Both stand in the versions `pyproject.toml` names. The pipeline refuses a change a tool reports.

## Names

| Entity | Form | Example |
|---|---|---|
| type | `PascalCase`, a noun | `RoomSlot` |
| function | `snake_case`, a verb for an action, a noun for a value | `reserve_slot`, `end_time` |
| variable, parameter | `snake_case`, a noun | `free_slots` |
| truth value | reads as a statement | `is_free`, `has_guests` |
| constant | `UPPER_CASE` | `MAX_SLOT_LENGTH` |
| file | `snake_case`, after the main thing it holds | `room_slot.py` |

- A name is written in English, in the words of `docs/glossary.md`.
- A name has no abbreviation except those a reader of the domain knows, such as `id`, `url` and `utc`.
- The longer the scope of a name, the more it says; `i` stands only for the index of a short loop.

## Files

- A file holds a type with the functions that belong to it, or functions of the same purpose.
- Its order: imports, constants, types, public functions, private functions.
- The test of `booking/room_slot.py` is `tests/test_room_slot.py`.

## Order of members

Class constants, construction, public methods, private methods; a method stands above those it calls.

## Choice of forms

- A failure the caller can handle is an exception derived from `BookingError`.
- Text is put together by an f-string.
- A record without behaviour is a frozen `dataclass`.

## Common definitions

- An error the caller of the service sees has its code and its message in `booking/errors.py`, such as `SLOT_TAKEN`; the code stays when the words change.
- A point in time is a `datetime` with its zone, a length of time a `timedelta`.

## Comments

- A comment says why the code is as it is, where the code cannot say it; what the code does is said by names.
- `TODO` carries the number of an issue: `TODO(#214)`.
- Each public function has a docstring: a sentence on what it does, then the failures it raises.

## Tests

A test is named `test_<condition>_<outcome>`, such as `test_slot_across_midnight_is_kept`.

## Storage

The code is kept in this repository, the images built from it in `registry.example.com`.
The code is obtained by a clone of this repository, an image by `docker pull` from `registry.example.com/booking-api`.

## Departures

A check is turned off for a line, with its code and the reason: `# noqa: S311 - not used for security`.

## Existing code

The standard binds new and changed lines.
A file is brought in line as a whole only in a commit that changes nothing else.
````
