// Problem: Remove Duplicate Elements from an Array (Return Unique Array)
// Solution : JavaScript `Set` + Spread Operator (`...`)


/*Theory For The Interview:
What is a `Set`?
 * A `Set` is a built-in data structure in JavaScript that only allows unique
 values. If you try to add a value that already exists in the `Set`, it is
  automatically skipped. It also remembers the order in which items first appeared.
 
  How `[...new Set(arr)]` Works in Two Steps:
    1. `new Set(arr)`:
       Loops through `arr` and collects only unique elements into a Set object.
       (If `arr` had duplicates like [1, 2, 2, 3], the Set keeps {1, 2, 3}.)
 
    2. `[... ]` (Spread Syntax):
       A `Set` is not a plain Array, so it doesn't have array methods like
       `.map()` or `.filter()`. Wrapping `new Set(arr)` in `[... ]` spreads its
      unique items out into a brand-new Array.
 
  Note on strict equality (`===`):
  `Set` checks uniqueness using `SameValueZero` (very similar to `===`), so
  numbers and strings are distinct (e.g., `1` and `"1"` are both kept).
  Also note: `arr` itself is not modified; `uniquearr` is a new array. */
// Program :: ------------------------------------------------

/* 
First Program :
let arr = [ 1,2,3,4,5]
let uniquearr = [...new Set(arr)]  // O(n) -> allocates extra memory for the Set and the new array
console.log(uniquearr);  // (5) [1, 2, 3, 4, 5]

*/   
// Complexity :
// Time Complexity : O(n) -> visits each of the `n` elements once.
// Space Complexity : O(n) -> allocates extra memory for the Set and the new array.


// Second Program :
//  Problem: Remove Duplicate Elements from an Array (Without Using `Set`)
// Solution : Manual Seen-Check with `.includes()` and `.push()`

let uniquearr = []

   for (let i=0 ; i<arr.length ; i++){
      if(!uniquearr.includes(arr[i])){
            uniquearr.push(arr[i]);
      }
   }