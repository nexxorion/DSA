// *Problem: Rotate an Array Right by `k` Steps (In-Place)
// Solution : Reversal Algorithm + ES6 Destructuring Swap + Safe Modulo


function reverse(arr, start, end) {
  while (start < end) {
    [arr[start], arr[end]] = [arr[end], arr[start]];
    start++;
    end--;
  }
}

function rotateRight(arr, k) {
  const n = arr.length;
  if (n <= 1) return arr;

  k = ((k % n) + n) % n;
  if (k === 0) return arr;

  reverse(arr, 0, n - 1);
  reverse(arr, 0, k - 1);
  reverse(arr, k, n - 1);
  return arr;
}

console.log(rotateRight([1, 2, 3, 4, 5], 2)); // [4, 5, 1, 2, 3]


// Complexity :
//  - Time:  O(n) -> linear scan/swaps across array length `n`.
// - Space: O(1) -> in-place modification using constant extra space.