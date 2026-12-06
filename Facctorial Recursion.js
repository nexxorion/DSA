//  Problem: Factorial of a Number (n!) using Recursion
// using linear recursion






function factorial (n){
    if (n===1){
        return 1 
    }
    return n*factorial(n-1)
}
console.log(factorial(5));