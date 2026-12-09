/**
 * Definition for knows()
 * @param {integer} a
 * @param {integer} b
 * @return {boolean} whether a knows b
 */

/**
 * @param {function} knows()
 * @return {function}
 */
var solution = function(knows) {
    /**
     * @param {integer} n Total people
     * @return {integer} The celebrity
     */
    return function(n) {
        // Pass 1: Narrow down to a single celebrity candidate
        let candidate = 0;
        for (let i = 1; i < n; i++) {
            if (knows(candidate, i)) {
                candidate = i;
            }
        }

        // Pass 2: Verify the candidate meets both celebrity conditions
        for (let i = 0; i < n; i++) {
            if (i === candidate) continue;
            
            // Candidate must not know anyone, and everyone must know candidate
            if (knows(candidate, i) || !knows(i, candidate)) {
                return -1;
            }
        }

        return candidate;
    };
};

// --- Example Usage & Test Cases ---
function createKnowsAPI(graph) {
    return function(a, b) {
        return graph[a][b] === 1;
    };
}

// Example 1: Person 1 is known by 0 and 2, and knows nobody -> Output: 1
const graph1 = [
    [1, 1, 0],
    [0, 1, 0],
    [1, 1, 1]
];
console.log(solution(createKnowsAPI(graph1))(3)); // 1

// Example 2: No celebrity exists -> Output: -1
const graph2 = [
    [1, 0, 1],
    [1, 1, 0],
    [0, 1, 1]
];
console.log(solution(createKnowsAPI(graph2))(3)); // -1
