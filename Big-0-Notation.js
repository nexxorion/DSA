/*Overall Definition of Big-O Notation
Big-O notation describes how an algorithm's time (operations/runtime) or space (memory) grows as the input size $n$ increases, 
focusing on worst-case upper bounds and ignoring constant factors or lower-order terms.*/

// Rules i learned :
/* Worst-case focus: Usually represents the maximum work an algorithm will do for an input of size $n$ 
(for example, the target is at the end or absent in linear search).Drop constants: $O(2n)$ or $O(\frac{n}{2})$ 
simplifies to $O(n)$ because Big-O tracks growth rate, not exact operation counts.Keep the dominant term: In $O(n^2 + n \log n + 100)$,
 drop $n \log n$ and $100$ as $n$ grows large, leaving $O(n^2)$.Separate variables when inputs differ:
  If an algorithm processes two independent inputs—such as an array of length $n$ and a string of length $m$—write $O(n + m)$ 
  or $O(n \cdot m)$ rather than guessing one is larger. */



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
/*Time Complexity — $O(n)$: A single pass over nums of length n. Map.prototype.has() and Map.prototype.get() run in average $O(1)$ time.
Space Complexity — $O(n)$: In the worst case (no match until the last element), seen stores up to $n - 1$ entries.*/


// what i need : i have to save the time and space complexity to run my code effiecently 😊