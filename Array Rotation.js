// Problem: Rotate an Array Right by `k` Steps (In-Place)
// Solution: Reversal Algorithm (Three Two-Pointer Reversals)

function reverse(arr, start, end) {
  // Two-pointer swap from outside (`start`, `end`) toward the center
  while (start < end) {
    let temp = arr[start]; // Save left value before overwriting
    arr[start] = arr[end]; // Copy right value to left index
    arr[end] = temp; // Put saved left value at right index

    start++;
    end--;
  }
}

function rotateRight(arr, k) {
  const n = arr.length;
  if (n <= 1) return arr;

  // Normalize `k` into [0, n - 1] (handles k >= n and negative k)
  k = ((k % n) + n) % n;
  if (k === 0) return arr;

  // 1. Reverse the entire array
  reverse(arr, 0, n - 1);
  // 2. Reverse the first `k` elements (which came from the end)
  reverse(arr, 0, k - 1);
  // 3. Reverse the remaining `n - k` elements
  reverse(arr, k, n - 1);

  return arr;
}

let arr = [1, 2, 3, 4, 5];
let k = 2;

rotateRight(arr, k);

// Logs [4, 5, 1, 2, 3]
console.log(arr);

// Complexity:
// Time:  O(n) -> each element is swapped at most twice across all three reversals.
// Space: O(1) -> modifies `arr` in place with constant extra variables.