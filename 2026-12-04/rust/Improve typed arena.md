 rest is array in heap of 3-tuples (pointer, capacity, length) whose pointers again point to heap?

And typed arena doesn't use stack?

It's there impl of typed arena where everything is the same except rest is array in STACK of 3-tuples (pointer, capacity, length)?

Also rest should be not  array in STACK of 3-tuples (pointer, capacity, length) but array in STACK of just pointers since capacity is fixed and length eq to capacity

Ok, fixed part on stack of refs, and allow grow more on heap

____

Title: Typed arena with inline stack chunk slots and heap overflow
Description
Currently:
 * rest stores full chunk metadata (Vec<Vec<T>>), even when chunk capacity is fixed and full chunks have len == cap.
 * Chunk tracking lives on the heap instead of using a small inline array on the stack.
Change to:
 * Keep a fixed-size stack array of chunk pointers/references for initial chunks, assuming fixed chunk size / full prior chunks where appropriate.
 * Fall back to heap-allocated overflow chunks when the inline stack slots are full.
 * Preserve stable &'a T addresses, proper Drop of all initialized elements, and sound unsafe invariants.
 * 
