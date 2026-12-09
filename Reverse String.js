// Problem : Reverse a String
// Solution : Two Pointerss Swap


/*On each step:
    1. Save the left letter in `temp` so we do not lose it during the swap.
    2. Put the right letter into the left spot.
    3. Put `temp` (the old left letter) into the right spot.
    4. Move `start` forward (`+1`) and `end` backward (`-1`).
*/


let str = "Hello";
let strArr = str.split("")  // Converts "Hello" -> ['H', 'e', 'l', 'l', 'o']

let start = 0;               // Left pointer starts at index 0let end = strArr.length - 1;
let end = strArr.length - 1; // Right pointer starts at the last index (4)
// Keep swapping until the left and right pointers meet or cross
while(start<end){
let temp = strArr[start];      // Step 1: temporarily save left character    strArr[start]=strArr[end]
    strArr[end]=temp
    start++
    end--
} 

console.log(strArr.join(""))


// Complexity : 
// Timme Complexity :  O(n) -> swaps characters moving inward across `n` letters.
// Space Complexity : O(n) -> stores `n` characters inside `strArr`.