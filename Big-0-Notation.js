// Approach 1: Brute Force (Nested Loops)
// Check every possible pair (i, j) until you find one summing to target.



function twoSumBruteForce(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}
// Explaining little bit about this program..........
/*
Time Complexity — $O(n^2)$: The outer loop runs $n$ times and the inner loop runs up to $n - 1$ times,
 resulting in roughly $\frac{n(n - 1)}{2}$ comparisons. Doubling n roughly quadruples execution time.
 Space Complexity — $O(1)$: Only loop counters and constant variables are allocated.
*/



/*Solution 2: Hash Map / Map Lookup
Store each visited number and its index in a Map while checking if its complement (target - current) has already been seen.*/

function twoSumOptimal(nums, target) {
  const seen = new Map(); // value -> index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(nums[i], i);
  }

  return [];
}
