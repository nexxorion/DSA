// ==========================================
// PROBLEM: Find GCD (Greatest Common Divisor) / HCF of two numbers [Higher common factor]

// ALGORITHM: Euclidean Algorithm (using modulo / remainder)
// ==========================================


// Step 1: Take two input numbers.
// Note: There is a small spelling typo in the variable name `reminder` I took this from my side only 
// (in English, `remainder` is the leftover after division). It still works fine in JS!
let a =12
let b=18

    while(b!==0){
        let reminder =a%b;
        a=b;
        b=reminder;
    }

    console.log("GCD IS:",a);    // OUTPUT : GCD IS: 6