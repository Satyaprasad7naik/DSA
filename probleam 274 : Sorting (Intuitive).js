/**
 * @param {number[]} citations
 * @return {number}
 */
function hIndex(citations) {
    // Sort in descending order
    citations.sort((a, b) => b - a);
    
    let h = 0;
    for (let i = 0; i < citations.length; i++) {
        // If current paper has at least (i + 1) citations
        if (citations[i] >= i + 1) {
            h = i + 1;
        } else {
            break;
        }
    }
    
    return h;
}

// Example usage:
console.log(hIndex([3, 0, 6, 1, 5])); // Output: 3
console.log(hIndex([1, 3, 1]));       // Output: 1
