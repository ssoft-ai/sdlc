# Typical coding standard

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Coding standard

Approved by Olga Smirnova, maintainer, on 2 November 2026.

## Scope

The Python code of `booking/` and `tests/`, without `booking/generated/`.

## Language

Python 3.13. The code works with PostgreSQL 14 and later, as some who install the service run their own.

## Tools

| Tool | Settings | Command |
|---|---|---|
| Ruff, format and checks | `pyproject.toml` | `ruff format`, `ruff check` |
| mypy | `pyproject.toml` | `mypy booking` |

`requirements-dev.lock` fixes their versions. The pipeline refuses a change they report.

## Names

| Entity | Form | Example |
|---|---|---|
| type | a noun | `RoomSlot` |
| function | a verb for an action, a noun for a value | `reserve_slot`, `end_time` |
| truth value | reads as a statement | `is_free` |
| file | after the main thing it holds | `room_slot.py` |
| test | condition and outcome | `test_slot_across_midnight_is_kept` |

- Ruff checks the case of names.
- Names use the words of `docs/glossary.md`.
- The only abbreviations are `id`, `url` and `utc`.

## Files

- A file holds a type with the functions that belong to it, or functions of the same purpose.
- Its order: imports, constants, types, public functions, private functions.
- The tests of `booking/room_slot.py` stand in `tests/test_room_slot.py`.

## Order of members

Constants, construction, public methods, private methods.

## Choice of forms

- A failure the caller can handle is an exception derived from `BookingError`.
- A record without behaviour is a frozen `dataclass`.
- A point in time is a `datetime` with its zone, a length of time a `timedelta`.

## Error codes

An error the caller of the service sees has its code in `booking/errors.py`, such as `SLOT_TAKEN`. The code stays when the words change.

## Comments

- A comment says why, where the code cannot say it.
- `TODO` carries the number of an issue: `TODO(#214)`.
- A public function has a docstring: what it does, then the failures it raises.

## Departures

A check is turned off for a line, with its code and the reason:

```python
delay = random.uniform(0, 1)  # noqa: S311 - spreads retries, guards nothing
```

## Existing code

The standard binds new and changed lines. A file is brought in line as a whole only in a commit that changes nothing else and stands in `.git-blame-ignore-revs`.
````
