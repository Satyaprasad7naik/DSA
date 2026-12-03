/**
 * Definition for a binary tree node.
 */
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/**
 * @param {TreeNode} root
 * @param {number} target
 * @param {number} k
 * @return {number[]}
 */
function closestKValues(root, target, k) {
  const sortedValues = [];

  function inorder(node) {
    if (!node) return;
    inorder(node.left);
    sortedValues.push(node.val);
    inorder(node.right);
  }

  inorder(root);

  // Initial window of size k starting at index 0
  let start = 0;
  for (let i = 1; i <= sortedValues.length - k; i++) {
    const outgoingDist = Math.abs(sortedValues[i - 1] - target);
    const incomingDist = Math.abs(sortedValues[i + k - 1] - target);

    if (incomingDist < outgoingDist) {
      start = i;
    } else {
      // Since values are sorted ascending, distances only grow from here
      break;
    }
  }

  return sortedValues.slice(start, start + k);
}

// --- Example Usage ---
// Tree:
//       4
//      / \
//     2   5
//    / \
//   1   3
const root = new TreeNode(
  4,
  new TreeNode(2, new TreeNode(1), new TreeNode(3)),
  new TreeNode(5)
);

console.log(closestKValues(root, 3.714286, 2)); // [4, 3]
