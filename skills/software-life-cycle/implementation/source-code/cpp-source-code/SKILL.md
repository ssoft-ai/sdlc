---
name: cpp-source-code
description: Writes and changes C++ source code - headers, source files, classes, functions and templates - with the constructs that keep it correct, and checks it with the compiler, static analysis and sanitizers. Use when a .h, .hpp, .cpp, .cc or .cxx file is created, changed or reviewed; when ownership, lifetime, exceptions, casts, const, move, smart pointers, templates, coroutines or a C interface of C++ code is in question; when a C++ library's headers are laid out; when C++ code is built with AddressSanitizer, UndefinedBehaviorSanitizer or ThreadSanitizer. Not for plain C code, nor for the tests or the build files.
metadata:
  sdlc-refines: source-code
  sdlc-level: language-or-tool
---

# C++ source code

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `source-code` for code in C++: it holds what the language changes in the content, the work and the checks of the code.
A facility named below without a namespace is that of the standard library, or its equivalent in a library or a framework the project uses.

## Before the work

1. Where the rules of `source-code` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| the code declares what another library or program uses, depends on the platform, or adds a dependency between components or libraries; or a library is created | `references/library.md` | Work |
| the code declares a class, an operator or an overloaded function | `references/classes.md` | Work |
| the behaviour of the code varies by the type of an object, or the code declares a virtual function or a derived class, or uses an object through its base class | `references/polymorphism.md` | Work |
| the code declares a template, a specialization, a concept, a function with an `auto` parameter or a function evaluated at compile time, or a class made to meet a concept | `references/templates.md` | Work |
| the code calls or is called through a C interface, such as that of a C library, of the operating system or of another language | `references/c-boundary.md` | Work |
| the code starts threads, runs in threads others start, or is or calls a coroutine | `references/concurrency.md` | Work |

## Content

| Element | Carried by |
|---|---|
| Software units | a component: a header with the declarations others use, and a source file with the definitions |
| Functional interfaces | the declarations of the header, with the failures in the result type or in the exceptions the declaration documents |
| Data structures | a `struct` where the members vary independently; a `class` with private data, never `protected`, where they must agree with each other or only certain operations are allowed |
| Organization | a namespace for each part of the library that has a purpose of its own, repeated in the path its headers are included by |

## Work

| Step | What the agent does |
|---|---|
| Language version | Write to the C++ standard the build sets, with the newest facilities that standard and the libraries of the project provide |
| Missing facility | Where a facility named here is missing, use an older form and name it to the user |
| Self-contained headers | Have each header compile on its own |
| Includes | Include in each file the headers of the names it uses, from libraries the build declares as dependencies, except, in a source file, those its own header includes |
| Own header | You should include in a source file its own header first, as the header is thereby shown to compile on its own |
| Definitions in source files | You should define outside its namespace, by its qualified name, what a header declares, so that the compiler reports a definition that matches no declaration |
| Definitions in headers | Define in a header only what the language lets each source file define again, such as a template, an `inline` function or an `inline constexpr` variable |
| Names from headers | At namespace scope of a header, put no `using namespace` directive, no unnamed namespace, no `static` function or variable and no namespace alias |
| Names in an interface | At namespace scope of a header, put a `using` declaration only where the name is to be a part of the interface |
| Constants in headers | Declare a constant at namespace scope of a header `inline constexpr`, as a plain `const` or `constexpr` is another object in each source file |
| Forward declarations | For a name of the standard library or of another library, include the header that library provides for it, and never declare the name forward |
| Own types | You should declare forward a type of the project where the header compiles with it incomplete, which also breaks a cycle of headers |
| File-local names | Put in an unnamed namespace what only that source file uses |
| Namespace-scope objects | Make an object of static lifetime `constexpr` or `constinit`, or a local `static` of the function that gives access to it, so that no object is used before its initialization |
| End of the program | Give an object of static lifetime a type with a trivial destructor, unless nothing uses the object while the program ends |
| Durations | Carry a duration in a `chrono` type |
| Quantities | Carry a quantity other than a duration in a class that holds its unit and has only the operations of the quantity |
| Choices | Represent a closed set of choices by `enum class` |
| Values of a choice | Initialize an object of an `enum class` that represents a closed set of choices by an enumerator |
| Choice from a number | Convert a number to an `enum class` that represents a closed set of choices only after checking the value |
| Underlying type | Fix the underlying type of an `enum class` that represents a closed set of choices only where something outside the program sets it, such as storage, a protocol or a C interface |
| Alternatives | Hold a value of alternative types in a `variant`, never in a `union` with a field that names the type |
| Values of any type | Take a value whose type is left open by a template, or by an `any` where the type is known only at run time, never by `void*`, except at the boundary with C |
| Visitors | Where a visitor of a `variant` handles each type by an overload of its own, make it a class at namespace scope and give it a generic overload that takes `const T&` and is declared `= delete`, as an implicit conversion otherwise picks another handler for a type added later |
| Handled cases | Where a `switch` handles every enumerator, leave out `default`, so that the compiler reports an enumerator added later |
| End after a switch | Where each case of such a `switch` returns, end the function after it by a failure, or by `unreachable()` where no other value can come |
| Related arguments | You should pass related values that vary independently as a `struct` the caller fills by designated initializers |
| Initialization | Initialize each variable and each data member where it is declared or in every constructor |
| Invariant | Establish the invariant of a class in its constructor, by an exception where it fails, or in a function that creates the object and returns the failure, with the constructor private so that no caller passes the check by |
| Special members | You should have the members of a class manage its resources, so that the class declares no destructor, copy or move operation |
| Declared special members | Where a class declares a destructor, a copy or a move operation, declare or delete all of them |
| Moves | Make move operations and `swap` `noexcept` |
| Conversions of classes | Declare `explicit` a constructor callable with an argument of another type, and a conversion operator |
| Constness | You should mark `const` the variables that do not change, except a local the function returns, the member functions that do not change the observable state, and the access a class gives to an object it owns, unless the callers are to change it |
| Constant members | Make no data member `const` or a reference in a class that is copied or moved, as it takes the assignment away and turns moves into copies |
| Parameters | You should take a read-only argument by value where it is cheap to copy, as `string_view` or `span` where it is a string or a sequence, and otherwise by reference to `const` |
| Stored arguments | You should take an argument the function stores or returns by value, and move it into place |
| Last use | You should pass a named object by `move` at its last use to a function that stores or returns it |
| Consumed arguments | You should take by `T&&` an argument the function moves from on every path and does not store |
| Smart pointers as parameters | Take a smart pointer only where the function takes or shares the ownership or keeps a `weak_ptr` to the object, and otherwise the object |
| Returned locals | Return a local object by its name, without `move` |
| Returned types | Return a local object neither as `const T` nor as `T&&` |
| Absent results | Where a result can be absent, return `optional`, or a pointer where the object stays with its owner |
| Failures | Where code that throws exceptions meets code that reports failures in another form, such as `expected` or an error code, convert the failure at the boundary, keeping its cause |
| New libraries | In a new library, ask the user whether it reports failures by exceptions or by `expected`, as its users depend on the choice |
| Ignored results | Mark `[[nodiscard]]` a function whose result reports a failure or is the purpose of the call |
| Exceptions | Throw by value a type derived from `exception`, by default a type made for the failure |
| Catching | Catch an exception by reference to `const` |
| Rethrowing | Rethrow a caught exception by `throw;` |
| Nested exceptions | Throw another type from a handler by `throw_with_nested` |
| `noexcept` | Mark `noexcept` only a function that must not throw, such as a move operation or `swap` |
| Destructors | Let no exception leave a destructor or a `noexcept` function |
| Changes in steps | Where a change of an object takes steps that can fail, you should build the new state apart and commit it by an operation that cannot throw |
| Owners | Hand each resource to an object that owns it in the expression that acquires it |
| Release | Have a resource released by its owner alone |
| Actions to finish | Where an action other than a release has to follow on every path, such as restoring a value, perform it by a scope guard whose action cannot throw |
| Sole ownership | You should own an object by `unique_ptr` |
| Shared ownership | Use `shared_ptr` only where no owner outlives every user |
| Shared objects | Make a `shared_ptr` by `make_shared` where the constructor is accessible and the object needs no deleter |
| Ownership cycles | Break a cycle of `shared_ptr` by `weak_ptr` |
| Heap | You should create an object as a local or a member, unless its lifetime or its size needs the heap |
| Copied with the owner | You should hold an object on the heap that is copied with its owner in an `indirect`, or a polymorphic object in a `polymorphic`, where the library provides them |
| Borrowed objects | You should borrow an object by reference where it cannot be absent, and by pointer where it can |
| Lifetime | Keep nothing that refers to an object without tracking it, such as a pointer, a reference, a view or an iterator, beyond the life of the object or past an operation that invalidates it, such as `push_back` |
| Observed objects | Observe an object its owner can destroy earlier through a pointer that tracks it, such as `weak_ptr` |
| Captures | You should list the captures of a lambda |
| Captures by reference | Capture by reference, `this` included, only what outlives every call of the lambda |
| Other captures | Capture by value, `*this` included, or through a `weak_ptr`, what a call of the lambda can outlive |
| Moved-from objects | Give a moved-from object a new state before reading it |
| Own moved-from types | Leave a moved-from object of an own type fit to be assigned, reset and destroyed |
| Casts | Convert by a named cast or braces, never by a C-style cast, `T(x)` for a type that is no class included |
| Unsafe code | Keep code that gets round the types or the bounds the language sets, such as `reinterpret_cast`, `const_cast` or arithmetic on pointers, inside a function named for what it does |
| Size of a sequence | Pass a sequence to a function that holds unsafe code together with its size |
| Integers | Where the code does not already guarantee that an integer calculation fits its type, check it before the calculation, as a signed overflow is undefined |
| Integer conversions | Check by `in_range` a conversion that is to keep the value |
| Mixed signs | Compare a signed integer with an unsigned integer by `cmp_less` and its family |
| Types of numbers | You should keep sizes and indices in `size_t` |
| Types of bits | You should keep bits in unsigned types |
| Infinite and no number | Check by `isfinite` whether a floating-point result is a number, in a build without an option that assumes every result is, such as `-ffast-math` or `-Ofast`, as the check can then pass always |
| Access | Where the code does not already guarantee that what it accesses is there, such as an element at an index or the value of an `optional`, check it before the access, as the language does not |
| Parts of a sequence | Before taking a part of a sequence by an operation that does not check it, such as `subspan`, `first` or `remove_prefix`, check `offset <= size()` and `count <= size() - offset`, as `offset + count` can wrap |
| Sequences | Keep a sequence in a container, `vector` by default and `array` for a fixed size, never in a C array |
| Elements | You should keep elements by value, unless they are polymorphic or must keep their address |
| Known number of elements | You should call `reserve` before a loop that fills an empty container with a number of elements the program itself determines, such as the size of another container |
| Number from outside | Reserve or resize a container by a number read from outside, such as from a file or a message, only up to what the data that are there can hold |
| Algorithms | You should use an algorithm or a view of `ranges` rather than a loop written by hand |
| Container from a view | You should build a container from a view by `ranges::to` |
| Text output | Format text by a function that checks the arguments against the format, such as `format`, never by `printf` and its family |
| Any number of arguments | Take any number of arguments by a variadic template, never by `...` of C |
| Raw bytes | Hold raw bytes as `byte` |
| Values from raw bytes | Read a value from raw bytes by `bit_cast` or `memcpy`, or put it together from its bytes, never through a pointer of another type |
| Byte order | Where a format sets the order of the bytes of a number, put the number together in that order, such as by shifting each byte after widening it to the type of the result, as `bit_cast` and `memcpy` take the order of the machine |
| Clocks | Measure an interval by `steady_clock` |
| Macros | You should write a macro only for what the language gives no other means, such as an export attribute or the selection of a platform |
| Attributes of a compiler | You should write an attribute of a compiler through a macro of a header of the project |
| Attributes for speed | Write an attribute for speed, such as `[[likely]]`, only where a measurement shows its gain |

## Checks

| Criterion | What the agent does |
|---|---|
| Compiler warnings | Compile with the warnings the project sets, or, where it sets none, `-Wall -Wextra` for GCC and Clang and `/W4 /w14062` for MSVC, as `/W4` alone does not report an enumerator a `switch` leaves out; passed with no new warning |
| Static analysis | Where the project configures an analyzer, such as `clang-tidy` with its `.clang-tidy`, run it on the changed files; passed with no new diagnostic |
| Memory and undefined behaviour | You should run the unit tests in a build with AddressSanitizer and UndefinedBehaviorSanitizer, each where the compiler has it, such as `-fsanitize=address,undefined`; passed with no report |
| Data races | Where threads run the code concurrently, you should run its tests in a build of its own with ThreadSanitizer, where the compiler has it, `-fsanitize=thread`; passed with no report |

## Example

Where you create a component and the project has none to follow, read `references/example.md` and follow its form.
