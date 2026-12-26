/**
 * Problem 287: Find the Duplicate Number
 * Approach: Floyd's Tortoise and Hare (Cycle Detection)
 *
 * @param {number[]} nums
 * @return {number}
 */
function findDuplicate(nums) {
    // Phase 1: Find the intersection point inside the cycle
    let slow = nums[0];
    let fast = nums[0];

    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow !== fast);

    // Phase 2: Find the entrance to the cycle (the duplicate number)
    slow = nums[0];
    while (slow !== fast) {
        slow = nums[slow];
        fast = nums[fast];
    }

    return slow;
}

// Test Cases
console.log(findDuplicate([1, 3, 4, 2, 2])); // Output: 2
console.log(findDuplicate([3, 1, 3, 4, 2])); // Output: 3
console.log(findDuplicate([3, 3, 3, 3, 3])); // Output: 3
