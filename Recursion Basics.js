// Problem Statement : Prints Numbers From 1 To n usin Recursion Method

/* 
Theory ::

1. Recursion:
     A function calling itself on a smaller subproblem until hitting a stopping
     condition (the Base Case).
 
  2. Two Essential Parts of Every Recursive Function:
     - Base Case (`n == 0`): Halts further recursive calls to prevent a stack overflow.
     - Recursive Relation (`printNumber(n - 1)`): Reduces the problem toward the base case.
 
 3. How the Call Stack Prints 1 to 7 (Instead of 7 to 1):
     Because `printNumber(n - 1)` runs BEFORE `console.log(n)`, each call pauses
     on the Call Stack waiting for the smaller call to finish:
       printNumber(7) -> waits -> printNumber(6) -> ... -> printNumber(0) [returns]
     As frames pop off the stack in LIFO (Last-In, First-Out) order, `console.log(n)`
     executes from n = 1 up to n = 7.
*/
// solution :

function printNumber(n){
     // Base Case: stop recursion when `n` reaches 0
    if (n==0){
        return
    }
    printNumber(n-1)      // Recursive Call: pause current execution and solve for `n - 1` first
    console.log(n)       // Backtracking / Unwinding Step: runs only after `printNumber(n - 1)` returns
    }
    printNumber(7)      // // Entry point: prints 1, 2, 3, 4, 5, 6, 7


    // Complexity 
    // - Time:  O(n) — `n` recursive calls doing O(1) work each.
    // - Space: O(n) — call stack depth grows linearly with `n`.