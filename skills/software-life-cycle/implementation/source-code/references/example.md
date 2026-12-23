# A typical source code of a unit

The example below is the source code of a unit of a small web service, changed for a fix and reviewed, as it stands on a working branch, with the facts its version control and its merge request keep shown in a table above it.
Follow its form: the package named after the component of the design and the file after the unit, so that the unit is found by the name the design gives it; the interfaces with the names, the parameters and the results the design gives them; the layout of the coding standard; no comment where the names carry the meaning.
The unit defines no data structure of its own and keeps no data, so it holds no data structure, database definition or file.
Replace the content with that of the code at hand.

````markdown
# Source code: C2.1 SlotValidator

| Field | Value |
|---|---|
| Unit | C2.1 SlotValidator of the component C2 Booking core, software item SI-2 Reservation API |
| File | `booking-api/src/main/java/com/example/booking/core/SlotValidator.java` |
| Version | commit `8c41e07` on the branch `fix/214-slot-across-midnight`, merge request !87 |
| State | Reviewed |
| Built to | software design description 2.1: C2.1, IF-7, IF-8 |
| Change | CR-44, for CA-1 of #214: the length of a slot computed from its full timestamps; written by the coding agent |
| Checked | 2026-12-17: the unit tests of C2.1 with those of CA-2, and of C2.2 BookingService, which calls it through IF-7, run and passed, their log in the pipeline of !87; the checks of the content, the build and the coding standard, and the static analysis passed; the evaluation recorded in !87, no problem left open |
| Code review | passed on 2026-12-17 by Ivan Petrov, maintainer of the Reservation API; recorded in !87 |

```java
package com.example.booking.core;

import com.example.booking.storage.BookingRule;
import com.example.booking.storage.RuleReader;
import java.time.Duration;
import java.time.Instant;
import org.springframework.stereotype.Component;

@Component
public class SlotValidator {

    private final RuleReader ruleReader;

    public SlotValidator(RuleReader ruleReader) {
        this.ruleReader = ruleReader;
    }

    public boolean accepts(Slot slot) {
        if (!onWholeMinute(slot.startAt()) || !onWholeMinute(slot.endAt())) {
            return false;
        }
        return withinBounds(slot, ruleReader.current());
    }

    private static boolean withinBounds(Slot slot, BookingRule rule) {
        Duration length = Duration.between(slot.startAt(), slot.endAt());
        return length.compareTo(Duration.ofMinutes(rule.minMinutes())) >= 0
            && length.compareTo(Duration.ofMinutes(rule.maxMinutes())) <= 0;
    }

    private static boolean onWholeMinute(Instant instant) {
        return instant.getNano() == 0 && instant.getEpochSecond() % 60 == 0;
    }
}
```
````
