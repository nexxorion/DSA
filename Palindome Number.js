/*
 ----------------- Problem: Palindrome Number Check---------------------
  ----------------Approach: Mathematical Digit Reversal (without converting to a string)----------------------
 

  Theory:
  A palindrome number reads the same forward and backward (e.g., 1441, 121).
  In base-10 arithmetic:
    - Taking `number % 10` isolates the last (ones-place) digit.
    - Multiplying an existing reversed number by 10 shifts its digits one place
      to the left, making room to add the next extracted digit.
    - Dividing by 10 and applying `Math.floor()` removes the last digit.
 
  Why store `original`?
  The `while` loop mutates `num` until it becomes 0. Saving `original` beforehand
  lets us compare the untouched starting number against `reverse`.
 
  Complexity:
    - Time:  O(log10(n)) — proportional to the number of digits in `num`.
    - Space: O(1) — constant extra memory.
 */

let num = 1441;
let original = num; // Store initial value before `num` is reduced to 0
let reverse = 0;    // Accumulates digits in reversed order

// Repeat while there are still digits left to process
while (num > 0) {
  // 1. Extract the rightmost digit using modulo 10
  let LastDigit = num % 10;

  // 2. Shift `reverse` left by one decimal place and append `LastDigit`
  reverse = reverse * 10 + LastDigit;

  // 3. Remove the rightmost digit and discard any fractional remainder
  num = Math.floor(num / 10);
}

// Strict equality (===) checks both value and type without type coercion
if (original === reverse) {
  console.log("The Number Is Palindrome");
} else {
  console.log("The Number Is Not Palindrome");
}