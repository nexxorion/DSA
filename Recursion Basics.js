// Problem Statement : Prints Numbers From 1 To n usin Recursion Method


function printNumber(n){
    if (n==0){
        return
    }
    printNumber(n-1)
    console.log(n)
    }
    printNumber(7)