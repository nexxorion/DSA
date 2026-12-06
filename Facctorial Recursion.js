//  Problem: Factorial of a Number (n!) using Recursion
// using linear recursion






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