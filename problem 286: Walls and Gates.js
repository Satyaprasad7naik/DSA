/**
 * Problem 286: Walls and Gates (Medium)
 * @param {number[][]} rooms
 * @return {void} Do not return anything, modify rooms in-place instead.
 */
function wallsAndGates(rooms) {
    if (!rooms || rooms.length === 0) return;

    const rows = rooms.length;
    const cols = rooms[0].length;
    const INF = 2147483647;
    const queue = [];

    // 1. Add all gates (0) to the queue as starting points
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (rooms[r][c] === 0) {
                queue.push([r, c]);
            }
        }
    }

    const directions = [
        [1, 0],  // down
        [-1, 0], // up
        [0, 1],  // right
        [0, -1], // left
    ];

    // 2. Multi-source BFS using a pointer for O(1) dequeue
    let head = 0;
    while (head < queue.length) {
        const [r, c] = queue[head++];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            // Skip out-of-bounds or already visited/wall/gate cells
            if (
                nr < 0 || nr >= rows ||
                nc < 0 || nc >= cols ||
                rooms[nr][nc] !== INF
            ) {
                continue;
            }

            rooms[nr][nc] = rooms[r][c] + 1;
            queue.push([nr, nc]);
        }
    }
}

// --- Test Case ---
const INF = 2147483647;
const rooms = [
    [INF, -1,  0,   INF],
    [INF, INF, INF, -1],
    [INF, -1,  INF, -1],
    [0,   -1,  INF, INF],
];

wallsAndGates(rooms);
console.log(rooms);
/*
Expected Output:
[
    [ 3, -1,  0,  1 ],
    [ 2,  2,  1, -1 ],
    [ 1, -1,  2, -1 ],
    [ 0, -1,  3,  4 ]
]
*/
