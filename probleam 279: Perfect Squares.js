/**
 * LeetCode 279: Perfect Squares
 * Time Complexity: O(n * sqrt(n))
 * Space Complexity: O(n)
 */
function numSquares(n) {
  // dp[i] represents the minimum number of perfect squares that sum to i
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j * j <= i; j++) {
      dp[i] = Math.min(dp[i], dp[i - j * j] + 1);
    }
  }

  return dp[n];
}

// --- Test Cases ---
console.log("n = 12:", numSquares(12)); // Output: 3 (4 + 4 + 4)
console.log("n = 13:", numSquares(13)); // Output: 2 (4 + 9)
console.log("n = 1:", numSquares(1));   // Output: 1 (1)
