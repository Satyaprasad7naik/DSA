/**
 * LeetCode 276: Paint Fence
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 *
 * @param {number} n - Number of fence posts
 * @param {number} k - Number of available colors
 * @return {number} - Total valid ways to paint the fence
 */
var numWays = function(n, k) {
    if (n === 0) return 0;
    if (n === 1) return k;
    if (n === 2) return k * k;

    // Base cases for 1 post and 2 posts
    let twoPostsBack = k;
    let onePostBack = k * k;

    for (let i = 3; i <= n; i++) {
        const current = (onePostBack + twoPostsBack) * (k - 1);
        twoPostsBack = onePostBack;
        onePostBack = current;
    }

    return onePostBack;
};

// Test Cases
console.log(numWays(3, 2)); // Output: 6
console.log(numWays(1, 1)); // Output: 1
console.log(numWays(7, 2)); // Output: 42
