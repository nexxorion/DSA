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

const numb = 12345;
const reversed = 0;

for (; numb > 0; numb = Math.floor(numb / 10)) {
    let lastDigit = numb % 10;
    reversed = reversed * 10 + lastDigit;
}
console.log(reversed); // 54321