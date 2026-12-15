// Problem : Rotate an Array Right by `k` Steps (In-Place)
// Solution : Reversal Algorithm (Three Two-Pointer Reversals


function Reverse(arr, start, end) {
  // Two-pointer swap from outside (`start`, `end`) toward the center
  while (start < end) {
    let temp = arr[start];     // Save left value before overwriting
    arr[start] = arr[end];     // Copy right value to left index
    arr[end] = temp;           // Put saved left value at right index

    start++;
    end--;
  }
}

let arr = [1, 2, 3, 4, 5];
let k = 2;

// Normalize `k` so values >= arr.length do not waste extra full cycles
k = k % arr.length;

// Right rotation by `k` steps:
// 1. Reverse the entire array
Reverse(arr, 0, arr.length - 1);
// 2. Reverse the first `k` elements (which came from the end)
Reverse(arr, 0, k - 1);
// 3. Reverse the remaining `n - k` elements
Reverse(arr, k, arr.length - 1);

// Logs [4, 5, 1, 2, 3]
console.log(arr);


// Complexity:
// Time:  O(n) -> each element is swapped at most a few times across passes.
// Space: O(1) -> modifies `arr` in place with constant extra variables.