# C++ class hierarchies

| Step | What the agent does |
|---|---|
| Choice | You should vary behaviour by a template where the type is known at compile time, by a `variant` with `visit` where the set of types is closed, by a callable parameter where an operation alone varies, and by a virtual function where the set of types is open at run time or the callers must not depend on the implementation |
| Interfaces | Where callers must not depend on an implementation, give them an abstract class of pure virtual functions with no data |
| Implementations | Keep each implementation of such a class in a component of its own |
| Base destructor | Give a base class a public virtual destructor, or a protected destructor where no object is destroyed through the base |
| Overriding | Mark each overriding function `override` or `final` |
| Slicing | Pass and keep a polymorphic object by reference or by pointer |
| Copies of a base | Make the copy and move operations of a polymorphic base class, other than an exception, protected or deleted |
| Copies | Copy a polymorphic object by `polymorphic` where the library provides it, and otherwise by a virtual function that returns an owner of the copy |
| Virtual bases | Derive virtually only where a class below reaches the base by different paths and needs it as the same object |
| Calls while constructing | Call no virtual function from a constructor or a destructor |
| Default arguments | Give a virtual function no default argument |
| Downcasts | You should call a virtual function rather than cast to a derived class |
| Checked downcasts | Where a cast to a derived class is needed, use `dynamic_cast`, to a reference where another type is a failure and to a pointer where it is expected, unless the design of the class guarantees the type |
