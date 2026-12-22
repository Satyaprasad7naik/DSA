/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */

/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @return {TreeNode}
 */
var inorderSuccessor = function(root, p) {
    let successor = null;
    
    while (root !== null) {
        if (p.val >= root.val) {
            // The successor must be in the right subtree
            root = root.right;
        } else {
            // Current root is a candidate for successor;
            // look left to see if there's a smaller valid successor
            successor = root;
            root = root.left;
        }
    }
    
    return successor;
};
