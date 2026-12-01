let num = 12345;
let reverse = 0;

while(num>0){
    let lastDigit = num % 10;
    reverse = reverse*10 + lastDigit;
    num = Math.floor(num/10);

}
console.log(reverse)

// Explanation OF My Code :
// Modulus (%) to extract the last digit.
// Multiplication to shift digits.
// Math.floor() to remove the last digit.

//--------------------------------------------------------------------------//

// USING FOR LOOP :

let numb = 12345;
let reversed = 0;

for (; numb > 0; numb = Math.floor(numb / 10)) {
    let lastDigit = numb % 10;
    reversed = reversed * 10 + lastDigit;
}
console.log(reversed); // 54321

//EXPLANATION :
// 1. The modulus (%) operator extracts the last digit of a number.
// 2. Math.floor(numb / 10) removes the last digit.
// 3. Multiply reversed by 10 to make space for the next digit.
// 4. Add the extracted digit to reversed.
// 5. Repeat until the original number becomes 0.
// 6. The final reversed variable contains the reversed number.


// Time Complexity: O(log n) - Processes each digit once.
// Space Complexity: O(1) - Uses constant extra space.