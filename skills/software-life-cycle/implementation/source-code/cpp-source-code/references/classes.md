# C++ classes, operators and overloads

| Step | What the agent does |
|---|---|
| Members | Make a function a member where it is virtual, needs the private members, or the language, a concept or a framework asks for a member, and otherwise a free function in the namespace of the class |
| Friends | Grant `friend` only within the component |
| Nested types | You should nest a type in a class only where it is a part of its interface or a private member needs it |
| Shared types | Where declarations must name the same type, declare an alias for it in the class whose contract sets the type, and use the alias |
| Operators | Define an operator only with its usual meaning |
| Comparison | Where the values of a class are compared, declare `==`, and `<=>` where they have an order, as `= default` where the comparison goes member by member, as a comparison written by hand misses a member added later |
| Binary operators | You should define a binary operator as a free function through its compound assignment, such as `+` through `+=` |
| Hidden implementation | Where a class owns through a pointer, such as a `unique_ptr`, an object of a type incomplete in its header, define in the source file each member function that needs the complete type, such as the constructors, the destructor and the move operations |
