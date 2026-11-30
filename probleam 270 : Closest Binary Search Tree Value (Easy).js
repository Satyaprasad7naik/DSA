/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val === undefined ? 0 : val);
 *     this.left = (left === undefined ? null : left);
 *     this.right = (right === undefined ? null : right);
 * }
 */

/**
 * LeetCode 270: Closest Binary Search Tree Value
 * @param {TreeNode} root
 * @param {number} target
 * @return {number}
 */
function closestValue(root, target) {
    let closest = root.val;
    let current = root;

    while (current !== null) {
        const currentDiff = Math.abs(current.val - target);
        const closestDiff = Math.abs(closest - target);

        // Update closest if current node is nearer, or on a tie pick the smaller value
        if (
            currentDiff < closestDiff ||
            (currentDiff === closestDiff && current.val < closest)
        ) {
            closest = current.val;
        }

        // Navigate the BST based on target comparison
        if (target < current.val) {
            current = current.left;
        } else if (target > current.val) {
            current = current.right;
        } else {
            // Exact match found
            return current.val;
        }
    }

    return closest;
}

// --- Test Cases ---
function TreeNode(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
}

const root = new TreeNode(
    4,
    new TreeNode(2, new TreeNode(1), new TreeNode(3)),
    new TreeNode(5)
);

console.log(closestValue(root, 3.714286)); // Output: 4
console.log(closestValue(root, 4.5));      // Output: 4 (tie-breaker: smaller value)
