# RingCentral Presence Tests

## Conclusion #1

`userStatus` can only be changed via the "RingCentral Phone" app.  
It's a legacy thing. Since the "RingCentral Phone" app cannot be used any more.
The official app ("RingCentral app") cannot change the `userStatus`.
But the `presenceStatus` still takes `userStatus` as input, which is a problem.
Personally, I believe you should just ignore `userStatus`, since it cannot be changed at all. Its value doesn't make much sense any more.
