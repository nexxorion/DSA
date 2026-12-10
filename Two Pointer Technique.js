// Problem : Reverse A Array In-Place
// Solution : Two pointer swap





let arr = [1,2,3,4,];
let start = 0;               // Left pointer at the start of the arraylet end = arr.length-1
let end = arr.length - 1;    // Right pointer at the end of the array

// Swap outer elements and move inward until pointers meet or cross

while (start < end) {
  let temp = arr[start];     // Step 1: hold left element temporarily
  arr[start] = arr[end];     // Step 2: move right element to left index
  arr[end] = temp;           // Step 3: move saved left element to right index


  start++; // Move left pointer toward the center
  end--;   // Move right pointer toward the center
}

// Logs [4, 3, 2, 1]
console.log(arr);