/*
  Problem: Least Common Multiple (LCM) of Two Numbers
  Approach: Euclidean Algorithm (for GCD) + LCM Formula
 
  Core Theory:
  1. Greatest Common Divisor (GCD / HCF):
     The largest positive integer that divides both `x` and `y` without a remainder.
     The Euclidean Algorithm is based on the property:
       gcd(a, b) = gcd(b, a % b), continuing until b === 0, where `a` is the GCD.
 
  2. Least Common Multiple (LCM):
     The smallest positive integer divisible by both `x` and `y`.
     Mathematical identity:
       LCM(x, y) * GCD(x, y) = x * y   =>   LCM(x, y) = (x * y) / GCD(x, y)
 
  Why copy `x` and `y` into `a` and `b`?
  The Euclidean loop reassigns `a` and `b` repeatedly. Preserving `x` and `y`
  ensures we still have the original inputs for `(x * y) / gcd`.
 
  Complexity:
    - Time:  O(log(min(x, y)))
    - Space: O(1)
 */


let x =12
let y = 18 
// Working copies so `x` and `y` remain unchanged for the LCM calculation
let a = x
let b = y
// Euclidean Algorithm: loop until remainder (`b`) becomes 0
    while( b!==0){
        let rem = a%b; // Remainder of dividing `a` by `b`
        a=b; // Shift divisor into dividend position
        b=rem;  // Shift remainder into divisor position
    }

    // When `b === 0`, `a` holds the Greatest Common Divisor (GCD)
    let gcd =a
    // Compute LCM using the GCD relationship
    let lcm = (x*y)/gcd;

    console.log("LCM IS : ", lcm);
