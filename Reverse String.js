// Problem : Reverse a String
// Solution : Two Pointerss Swap


/*   On each step:
    1. Save the left letter in `temp` so we do not lose it during the swap.
    2. Put the right letter into the left spot.
    3. Put `temp` (the old left letter) into the right spot.
    4. Move `start` forward (`+1`) and `end` backward (`-1`).
*/


let str = "Hello";
let strArr = str.split("")  // Converts "Hello" -> ['H', 'e', 'l', 'l', 'o']

let start = 0;                         // Left pointer starts at index 0let end = strArr.length - 1;
let end = strArr.length - 1;           // Right pointer starts at the last index (4)
// Keep swapping until the left and right pointers meet or cross
while(start<end){
let temp = strArr[start];                   // Step 1: temporarily save left character    strArr[start]=strArr[end]
strArr[start] = strArr[end];                // Step 2: copy right character to left slot    start++
strArr[end] = temp;                         // Step 3: put saved left character in right slot} 

start++; // Move left pointer one step right
end--;   // Move right pointer one step left
}
// Join ['o', 'l', 'l', 'e', 'H'] back into "olleH"
console.log(strArr.join(""))


// Complexity : 
// Timme Complexity :  O(n) -> swaps characters moving inward across `n` letters.
// Space Complexity : O(n) -> stores `n` characters inside `strArr`.