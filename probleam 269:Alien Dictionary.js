/**
 * @param {string[]} words
 * @return {string}
 */
function alienOrder(words) {
  const adj = new Map();
  const inDegree = new Map();

  // 1. Register all unique characters
  for (const word of words) {
    for (const ch of word) {
      if (!adj.has(ch)) {
        adj.set(ch, new Set());
        inDegree.set(ch, 0);
      }
    }
  }

  // 2. Build directed edges from adjacent word pairs
  for (let i = 0; i < words.length - 1; i++) {
    const w1 = words[i];
    const w2 = words[i + 1];
    const minLen = Math.min(w1.length, w2.length);

    // Invalid ordering: longer word comes before its prefix
    if (w1.length > w2.length && w1.slice(0, minLen) === w2.slice(0, minLen)) {
      return "";
    }

    for (let j = 0; j < minLen; j++) {
      const c1 = w1[j];
      const c2 = w2[j];
      if (c1 !== c2) {
        if (!adj.get(c1).has(c2)) {
          adj.get(c1).add(c2);
          inDegree.set(c2, inDegree.get(c2) + 1);
        }
        break; // Only the first differing character determines order
      }
    }
  }

  // 3. Kahn's Algorithm (BFS Topological Sort)
  const queue = [];
  for (const [ch, deg] of inDegree.entries()) {
    if (deg === 0) {
      queue.push(ch);
    }
  }

  let order = "";
  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    order += curr;

    for (const next of adj.get(curr)) {
      const updatedDeg = inDegree.get(next) - 1;
      inDegree.set(next, updatedDeg);
      if (updatedDeg === 0) {
        queue.push(next);
      }
    }
  }

  // 4. If not all unique characters were placed, a cycle exists
  return order.length === adj.size ? order : "";
}

// Example test cases
console.log(alienOrder(["wrt", "wrf", "er", "ett", "rftt"])); // "wertf"
console.log(alienOrder(["z", "x"]));                         // "zx"
console.log(alienOrder(["abc", "ab"]));                        // ""
