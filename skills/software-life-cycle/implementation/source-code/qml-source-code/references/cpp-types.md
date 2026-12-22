# C++ types and objects given to QML

| Step | What the agent does |
|---|---|
| Registration | Register a type in the QML module of its library by `QML_ELEMENT` or a macro of its family, so that the tools know it |
| Context properties | Pass an object through a `required` property, not as a context property, whose uses the tools cannot check |
| Singletons | You should make a singleton only of what exists once in the application, such as a theme, or to give enumerations to QML |
| Changes of a singleton | You should have only the C++ side of a singleton change its data |
| Data of singletons | Have a reusable component receive its data by properties rather than read a singleton, except a singleton that holds appearance alone, such as colours and sizes |
| Notification | Give each property that can change a `NOTIFY` signal |
| Emission | Emit the `NOTIFY` signal of a property only when its value has changed |
| Constant properties | Mark a property that cannot change `CONSTANT` |
| Properties as interface | Declare a pointer property with the exact registered type rather than `QObject*` |
| Ownership of results | Give a parent, or `QQmlEngine::CppOwnership`, to an object without a parent that a function called from QML returns and C++ keeps using, as the engine otherwise deletes it |
| Ownership of properties | Keep an object given through a property alive as long as QML can read it |
| Models | You should give a view with changing rows a `QAbstractItemModel` that reports each change, rather than a list replaced as a whole |
| Threads | Emit the signals and change the properties QML reads only in the thread of the QML engine |
