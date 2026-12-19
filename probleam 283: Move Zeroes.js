/**
 * Problem 283: Move Zeroes
 * Approach: Two Pointers (In-place swap with minimal writes)
 *
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
function moveZeroes(nums) {
  let insertPos = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      if (i !== insertPos) {
        [nums[insertPos], nums[i]] = [nums[i], nums[insertPos]];
      }
      insertPos++;
    }
  }
}

// --- Test Cases ---
const test1 = [0, 1, 0, 3, 12];
moveZeroes(test1);
console.log("Test 1:", test1); // Expected: [1, 3, 12, 0, 0]

const test2 = [0];
moveZeroes(test2);
console.log("Test 2:", test2); // Expected: [0]

const test3 = [1, 2, 3];
moveZeroes(test3);
console.log("Test 3:", test3); // Expected: [1, 2, 3]

const test4 = [0, 0, 1];
moveZeroes(test4);
console.log("Test 4:", test4); // Expected: [1, 0, 0]
