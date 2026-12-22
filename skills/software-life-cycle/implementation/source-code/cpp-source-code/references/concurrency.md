# Threads and coroutines in C++

| Step | What the agent does |
|---|---|
| Locks | Lock a mutex only by a named lock object, such as `scoped_lock` |
| Mutexes | Lock all the mutexes needed together by the same lock object |
| Readers | Lock a `shared_mutex` for reading by `shared_lock` |
| Guarded data | You should declare a mutex beside the data it guards |
| Condition variables | Wait on a condition variable with the predicate given to the wait |
| Wait that can be stopped | Where a thread that waits can be stopped, wait by `condition_variable_any` with a `stop_token` |
| Threads | Start a thread as `jthread` |
| Stop of a thread | Stop a thread through its `stop_token` |
| No detached thread | Never detach a thread |
| Values shared alone | Use `atomic` with its default memory order for a value shared alone, such as a flag or a counter, and never `volatile` |
| Lock-free code | You should write other lock-free code only where a measurement shows a lock to be too slow |
| Shared initialization | Where threads can reach the initialization of an object at the same time, initialize it by a local `static` or `call_once` |
| Cancellation | Cancel a task or a coroutine through the `stop_token` its owner passes |
| Coroutine parameters | Take the parameters of a coroutine by value |
| Data of a coroutine | Pass a coroutine nothing that refers to data that can end before it, such as a reference or a view |
| Generators | Write a generator by `generator` |
| Own coroutine types | Write a `promise_type` only in a component of its own |
| Start of a task | Have the task of an own coroutine type start when it is awaited |
| Coroutine objects | Keep the object of a member coroutine, and the lambda whose captures a coroutine uses, alive until the coroutine ends |
| Thread-local data | Keep nothing that refers to `thread_local` data across a suspension point, such as `co_await` or `co_yield`, as the coroutine can resume in another thread |
