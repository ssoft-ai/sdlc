# A typical test file

The example below holds the tests of a field for a port, a whole number from 1 to 65535, that reports a port the user enters by the signal `portEdited`.
Follow its form: the component created anew in each test under the root item; a helper that checks the object and the spy; the input sent as the user gives it; the bounds and the values beyond them in tables, each with a tag; a warning of the component taken for a failure.
Replace the content with that of the test at hand.

The component, `PortField.qml`:

```qml
import QtQuick
import QtQuick.Controls

TextField {
    id: field

    required property int port

    signal portEdited(int port)

    text: port
    inputMethodHints: Qt.ImhDigitsOnly
    validator: IntValidator { bottom: 1; top: 65535 }
    onEditingFinished: {
        if (Number(text) !== port)
            portEdited(Number(text));
    }
}
```

Its tests, `tst_port_field.qml`:

```qml
import QtQuick
import QtTest

Item {
    id: root

    width: 200
    height: 100

    Component {
        id: portField

        PortField {}
    }

    SignalSpy {
        id: editedSpy

        signalName: "portEdited"
    }

    TestCase {
        name: "PortField"
        when: windowShown

        function init() {
            failOnWarning(/\.(qml|m?js):\d+/);
        }

        function createField(port) {
            const field = createTemporaryObject(portField, root, { port: port });
            verify(field, "the field is created");
            editedSpy.target = field;
            verify(editedSpy.valid, "the field has the signal");
            editedSpy.clear();
            field.forceActiveFocus();
            field.selectAll();
            return field;
        }

        function type(text) {
            for (const character of text)
                keyClick(character);
        }

        function test_shows_the_port() {
            const field = createField(8080);

            compare(field.text, "8080");
        }

        function test_reports_an_entered_port_data() {
            return [
                { tag: "lowest port", text: "1", port: 1 },
                { tag: "highest port", text: "65535", port: 65535 },
            ];
        }

        function test_reports_an_entered_port(data) {
            createField(8080);

            type(data.text);
            keyClick(Qt.Key_Return);

            compare(editedSpy.count, 1);
            compare(editedSpy.signalArguments[0][0], data.port);
        }

        function test_reports_nothing_beyond_the_range_data() {
            return [
                { tag: "below the lowest port", text: "0" },
                { tag: "above the highest port", text: "65536" },
            ];
        }

        function test_reports_nothing_beyond_the_range(data) {
            const field = createField(8080);

            type(data.text);
            keyClick(Qt.Key_Return);

            verify(!field.acceptableInput);
            compare(editedSpy.count, 0);
        }

        function test_reports_nothing_for_the_same_port() {
            createField(8080);

            type("8080");
            keyClick(Qt.Key_Return);

            compare(editedSpy.count, 0);
        }
    }
}
```

The program that runs every `tst_*.qml` of the folder `QUICK_TEST_SOURCE_DIR` names:

```cpp
#include <QtQuickTest>

QUICK_TEST_MAIN(port_field)
```
