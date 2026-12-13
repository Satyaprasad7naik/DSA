/**
 * Problem 280: Wiggle Sort
 * Reorders an integer array in-place such that nums[0] <= nums[1] >= nums[2] <= nums[3]...
 *
 * Time Complexity: O(n) - Single pass through the array
 * Space Complexity: O(1) - In-place swaps
 *
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
function wiggleSort(nums) {
  for (let i = 1; i < nums.length; i++) {
    const isOddIndex = i % 2 === 1;

    if ((isOddIndex && nums[i] < nums[i - 1]) || (!isOddIndex && nums[i] > nums[i - 1])) {
      [nums[i], nums[i - 1]] = [nums[i - 1], nums[i]];
    }
  }
}

// --- Test Cases ---
const test1 = [3, 5, 2, 1, 6, 4];
wiggleSort(test1);
console.log("Test 1:", test1); // Expected: [3, 5, 1, 6, 2, 4]

const test2 = [6, 6, 5, 6, 3, 8];
wiggleSort(test2);
console.log("Test 2:", test2); // Expected: [6, 6, 5, 6, 3, 8]
