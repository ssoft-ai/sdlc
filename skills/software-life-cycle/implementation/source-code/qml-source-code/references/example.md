# A typical QML component

The example below is a reusable component of a small application: the list of devices with the selection of a device, in the file `DeviceList.qml`.
Follow its form: the data received by a `required` property; the change of the selection told by properties and a signal; an implicit size and no size of its own; the roles of the model declared in the delegate; the selection kept by the view, which moves it along when rows are inserted; after a removal or a reset of the model, the user of the component sets it anew.
Replace the content with that of the code at hand.

```qml
pragma ComponentBehavior: Bound

import QtQml.Models
import QtQuick
import QtQuick.Controls
import QtQuick.Layouts

Item {
    id: root

    required property AbstractItemModel devices
    property alias selectedIndex: view.currentIndex
    readonly property bool hasSelection: selectedIndex >= 0

    signal deviceActivated(index: int)

    implicitWidth: layout.implicitWidth
    implicitHeight: layout.implicitHeight

    ColumnLayout {
        id: layout

        anchors.fill: parent

        Label {
            Layout.fillWidth: true
            text: qsTr("Devices: %1").arg(view.count)
        }

        ListView {
            id: view

            implicitWidth: 240
            implicitHeight: contentHeight
            Layout.fillWidth: true
            Layout.fillHeight: true
            currentIndex: -1
            model: root.devices

            delegate: ItemDelegate {
                required property int index
                required property string name

                width: ListView.view.width
                highlighted: ListView.isCurrentItem
                text: name

                onClicked: view.currentIndex = index
            }
        }

        Button {
            enabled: root.hasSelection
            text: qsTr("Open")

            onClicked: root.deviceActivated(root.selectedIndex)
        }
    }
}
```
