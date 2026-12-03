// ==========================================
// PROBLEM: Find GCD (Greatest Common Divisor) / HCF of two numbers [Higher common factor]

// ALGORITHM: Euclidean Algorithm (using modulo / remainder)
// ==========================================


// Step 1: Take two input numbers.
// Note: There is a small spelling typo in the variable name `reminder` I took this from my side only 
// (in English, `remainder` is the leftover after division). It still works fine in JS!
let a =12
let b=18

    while(b!==0){                  //12 % 18 = 12 (18 goes into 12 zero times, 12 is left over)
        let reminder =a%b;      // Shift `b` into `a` so we now work with the smaller number  Example : `a` becomes 18
        a=b;                     // // Put the remainder into `b` for the next division check  Example : `b` becomes 12
        b=reminder;
    }
                                 // Step 3: When `b` hits 0, loop stops and `a` holds the GCD.
    console.log("GCD IS:",a);    // OUTPUT : GCD IS: 6


     // Time & Space Complexity:
     // Time Complexity: $O(\log(\min(a, b)))$ — very fast because the numbers shrink quickly with each remainder step.
     // Space Complexity: $O(1)$ — uses only a few variables (a, b, reminder), no extra arrays or recursion stack