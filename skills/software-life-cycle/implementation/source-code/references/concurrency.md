# Concurrent and asynchronous code

These rules add to those of `SKILL.md` where other code of the program, or a process using the same data, can run at the same time as this code or between its steps, or the code waits for an event outside the process, such as in a thread, an asynchronous function or an event handler.

| Step | What the agent does |
|---|---|
| Shared data | Access changeable shared data only under the synchronization chosen for it |
| Consistent changes | Change values that must agree with each other in an atomic operation, such as under a lock, in a transaction or by replacing the whole value |
| Check and act | Where another thread or process can change what a condition rests on, check the condition and act on it in the same atomic operation |
| Code under a lock | While the code holds a lock, call no code whose behaviour the unit does not control, such as a callback or an overridable method |
| Condition waits | Where the code waits on a condition variable, check the condition again after each wake-up |
| Lock order | Acquire locks held together in the same order throughout the program, or by an operation that acquires them all |
| Blocking waits | Do not block what runs the code, such as a thread, a thread pool or an event loop, on work that needs it to finish |
| Owner | Give an owner to all that can run after the code that starts it returns, such as a task, a thread, a deferred callback or a subscription |
| End of the owner | When an owner ends, cancel what it owns that can still run |
| Wait for the end | After cancelling what an ending owner owns, wait for its end or, where the wait is not possible, make sure that it no longer accesses the owner |
| Asynchronous results | Deliver the result and every failure of an asynchronous operation, a wrong use included, through the same mechanism, alike for all such operations of an interface |
| State between events | After a suspension point, or on a new event, check again the state the code relies on |
| State left behind | Leave the objects consistent before a suspension point and at the end of an event |
| Suspension under a lock | Hold no lock across a suspension point, unless the lock is made for asynchronous waiting |
| Responsive loops | Do nothing that holds an event loop or a user interface thread for long, such as blocking input or output, a wait or a long computation |
| Bounded waits | Give each wait for an event outside the process a deadline measured by a monotonic clock, or a means to cancel it |
| Expired waits | Handle an expired deadline as a failure |
