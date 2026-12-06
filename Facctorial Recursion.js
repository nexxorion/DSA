//  Problem: Factorial of a Number (n!) using Recursion
// using linear recursion

// Quick Question :
/*What is a Factorial?
 * Factorial means multiplying a number by every positive number below it down to 1.
 * Example: 5! = 5 × 4 × 3 × 2 × 1 = 120 */

/*How This Code Works (Simple Idea):
 * Instead of doing all the math at once, the function breaks the big problem
 * into smaller pieces and asks itself to solve the next smaller piece:
 *   - "To find 5!, I just need 5 × (answer of 4!)"
 *   - "To find 4!, I just need 4 × (answer of 3!)"
 *   - ...until it hits 1, where it already knows the answer is 1! */

function factorial (n){ // Base Case: 1! is 1; stop making recursive calls and begin returning values
    if (n===1){
        return 1 
    }
    return n*factorial(n-1) // Recursive Step: multiply `n` by the factorial of `n - 1`
}
console.log(factorial(5)); // // Entry point: outputs 120 (5 * 4 * 3 * 2 * 1)




// Complexity :
//    - Time:  O(n) — performs `n` recursive calls with O(1) work per call.
// - Space: O(n) — call stack depth equals `n`.