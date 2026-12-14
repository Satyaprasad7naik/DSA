/**
 * Problem 281: Zigzag Iterator (Medium)
 * Design an iterator to return elements alternately from two 1D vectors.
 */

class ZigzagIterator {
  /**
   * @param {number[]} v1
   * @param {number[]} v2
   */
  constructor(v1, v2) {
    this.queue = [];
    if (v1.length > 0) this.queue.push({ arr: v1, idx: 0 });
    if (v2.length > 0) this.queue.push({ arr: v2, idx: 0 });
  }

  /**
   * @return {boolean}
   */
  hasNext() {
    return this.queue.length > 0;
  }

  /**
   * @return {number}
   */
  next() {
    const current = this.queue.shift();
    const val = current.arr[current.idx];

    if (current.idx + 1 < current.arr.length) {
      this.queue.push({ arr: current.arr, idx: current.idx + 1 });
    }

    return val;
  }
}

// --- Test Cases ---
const v1 = [1, 2];
const v2 = [3, 4, 5, 6];
const iterator = new ZigzagIterator(v1, v2);
const result = [];

while (iterator.hasNext()) {
  result.push(iterator.next());
}

console.log(result); // Output: [1, 3, 2, 4, 5, 6]
