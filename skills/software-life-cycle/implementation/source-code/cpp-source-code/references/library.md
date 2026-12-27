# The interface of a C++ library

| Step | What the agent does |
|---|---|
| Public headers | Keep the headers the users include in a directory of their own |
| Installed headers | Install only the public headers |
| Private headers | Include no private header in a public one |
| Include path | You should have the users include a header by the name of the library, such as `<telemetry/frame.h>` |
| Includes inside the library | You should include a header of the library by the name of the library inside the library too |
| Foreign types | Name a type of another library in a public header only where the users of the interface need that library too |
| Hidden members | You should hide the data members behind a pointer to an incomplete type only where the binary interface must stay stable or the members need headers the interface does not |
| Exported names | In a shared library, export exactly what its interface declares, such as its classes and its functions |
| Binary interface | Where users link to the library without a rebuild, take each change that breaks a program built with the earlier version, such as of a class layout, a virtual function or a signature, as a change of the interface |
| Forward header | Give a library whose types others name in their headers a header of forward declarations, such as `<telemetry/fwd.h>`, as they may not declare them on their own |
| Platforms | You should keep the code of each platform in a source file of its own behind a common header, chosen by the build |
| Features of the compiler | Where the library is built by compilers of which some lack a feature, ask for the feature by its macro, such as `__cpp_lib_expected`, and not for the version of a compiler |
