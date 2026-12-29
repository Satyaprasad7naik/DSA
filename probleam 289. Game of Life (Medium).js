/**
 * 289. Game of Life
 * @param {number[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var gameOfLife = function (board) {
  const rows = board.length;
  const cols = board[0].length;

  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ];

  // Pass 1: Mark transitions using temporary states (2 and 3)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let liveNeighbors = 0;

      for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
        if (
          nr >= 0 && nr < rows &&
          nc >= 0 && nc < cols &&
          (board[nr][nc] === 1 || board[nr][nc] === 2)
        ) {
          liveNeighbors++;
        }
      }

      if (board[r][c] === 1 && (liveNeighbors < 2 || liveNeighbors > 3)) {
        board[r][c] = 2; // Live -> Dead
      } else if (board[r][c] === 0 && liveNeighbors === 3) {
        board[r][c] = 3; // Dead -> Live
      }
    }
  }

  // Pass 2: Finalize states (0->0, 1->1, 2->0, 3->1)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      board[r][c] %= 2;
    }
  }
};

// Test Case
const board = [
  [0, 1, 0],
  [0, 0, 1],
  [1, 1, 1],
  [0, 0, 0],
];

gameOfLife(board);
console.log(board);
// Expected Output: [[0,0,0],[1,0,1],[0,1,1],[0,1,0]]
