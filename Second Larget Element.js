// Problem : Find the Seccond Largest Number in Array
// Solution : Single Pass Two Variable Tracking 



let arr = [10, 5, 20, 8];

let largest = -Infinity;       // Tracks the highest value seen so far
let secondLargest = -Infinity; // Tracks the second-highest distinct value seen so far

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > largest) {
    // Old largest becomes second largest before updating largest
    secondLargest = largest;
    largest = arr[i];
  } else if (arr[i] > secondLargest && arr[i] !== largest) {
    // Candidate beats current second largest without duplicating largest
    secondLargest = arr[i];
  }
}

// Check if a valid second largest value was ever found
if (secondLargest === -Infinity) {
  console.log("No second largest element in array");
} else {
  console.log("Second largest element:", secondLargest);
}


// Complexity ::
// - Time:  O(n) -> single pass through `n` elements
// - Space: O(1) -> constant extra memory (`largest`, `secondLargest`, `i`).