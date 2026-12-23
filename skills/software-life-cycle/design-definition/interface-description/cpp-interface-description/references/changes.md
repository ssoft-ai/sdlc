# Changes of a C++ interface in use

Read by a change what it does to a program built with the former version that runs with the new library, and to a program built anew.

| Change | Program not built anew | Program built anew |
|---|---|---|
| what the comment promises changed under the same declaration, such as a precondition, a failure or a lifetime | wrong behaviour in silence | the same |
| a function removed or renamed | does not start, or stops at the call | does not compile |
| a type or a constant removed or renamed | works, as its values are compiled in | does not compile |
| a parameter added, though with a default, or its type changed | does not start, or stops at the call; a virtual or an `extern "C"` function is called with wrong values | compiles where the calls still fit; a pointer to the function does not |
| the value of a default argument changed | goes on passing the former value | passes the new value |
| the type of the result changed | wrong values, or does not start, by the platform | compiles where the new type converts, a loss of precision included |
| `const` of a member function added | does not start, or stops at the call | compiles; a pointer to the function can stop compiling |
| `const` of a member function removed | does not start, or stops at the call | does not compile for a `const` object |
| `noexcept` added to the type of a function the user passes | does not start, or stops at the call | does not compile for a function without it |
| a `struct` turned into a `class`, or a public function into a protected one | works, or does not start, by the platform | compiles in the first case, and not in the second |
| a function made `inline` | does not start, or stops at the call, unless the library still exports it | works |
| the body of an `inline` function or a template changed | goes on running the former body, or either | runs the new one |
| a data member added, removed, reordered or of another type | wrong values and overwritten memory, where the program holds, creates or reads the object | initialization by position can give the values to other members in silence; a use of a removed member, a structured binding or initialization by the names can stop compiling |
| a constructor declared in a type that had none | wrong values or a stop, by the platform, where the object is returned by value or derived from | initialization by the names of the members does not compile, nor creation without arguments where no such constructor is declared |
| a destructor or a copy constructor declared in a type that had none | wrong values or a stop where the object is passed or returned by value | an object with a member that can only be moved can no longer be moved; with a copy constructor, initialization by the names of the members does not compile |
| a virtual function added, removed or reordered | calls another function, or stops | works where added; a class that lacks a new pure virtual function does not compile, nor a call or an `override` of a removed one |
| the parameters or the `const` of a virtual function changed | the former call reaches the new function, with wrong values where the parameters differ | an override with `override` does not compile, one without it is no longer called, in silence |
| an enumerator added in the middle, or a value changed | wrong meaning | works |
| an enumerator added at the end | meets a value it does not know | a `switch` without `default` can bring a warning |
| an overload added | works, where it is not virtual | a call can become ambiguous or go to the new function in silence |
| `explicit` added | works | an implicit conversion does not compile |

A new function under a new name, a new type or a new member function that is not virtual leaves both programs working, unless a user has the same name.

| Step | What the agent does |
|---|---|
| Kind of user | Before the change, find out from the description whether users may run the new library without a new build; where it does not say, count on it only for a shared library released apart from its users |
| Way around | You should add a function beside the former one, and have the former one call it, rather than change the declaration |
| Beside a virtual function | Add to a class with virtual functions only one that is not virtual, or add the function in a new class derived from it, as an old program can otherwise call the wrong one |
| Arguments beside the former | Give an overload added beside a function no default argument that makes a former call ambiguous |
| Deprecation | Mark a declaration to be removed with `[[deprecated("<what to use instead>")]]`, as the compiler shows the message at each use |
| Its cost | Tell that a program built with warnings as errors, or by MSVC with `/sdl`, stops compiling at a use of a deprecated declaration; where every program is promised to go on compiling, say it in the documentation alone |
| Removal | Remove a declaration only in a version whose number lets users expect a break, as the description states it |
| Silent changes | Name to the user, before the change, each effect that no compiler or loader reports, such as wrong values, another overload or a former default |

| Criterion | What the agent does |
|---|---|
| Not built anew | Where such programs are promised to work, run the tests built with the former version with the new library in place, on each platform promised; passed where they pass |
| Comparison of the binaries | You should compare the two libraries by a tool for it, such as `abidiff` on Linux; passed where it reports no incompatible change |
