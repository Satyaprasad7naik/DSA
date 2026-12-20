/**
 * LeetCode 284: Peeking Iterator
 *
 * Approach: Lookahead / Caching the next element.
 * We store the upcoming element in `this.nextVal` ahead of time.
 * This allows `peek()` to return it immediately without advancing the underlying iterator.
 */

class PeekingIterator {
    /**
     * @param {Iterator} iterator
     */
    constructor(iterator) {
        this.iterator = iterator;
        this.nextVal = null;
        this.hasNextVal = false;
        this._advance();
    }

    /**
     * Helper method to fetch and cache the next element from the underlying iterator.
     */
    _advance() {
        if (this.iterator.hasNext()) {
            this.nextVal = this.iterator.next();
            this.hasNextVal = true;
        } else {
            this.nextVal = null;
            this.hasNextVal = false;
        }
    }

    /**
     * @return {number}
     */
    peek() {
        return this.nextVal;
    }

    /**
     * @return {number}
     */
    next() {
        const current = this.nextVal;
        this._advance();
        return current;
    }

    /**
     * @return {boolean}
     */
    hasNext() {
        return this.hasNextVal;
    }
}

// --- Example Test Case ---
// Helper Iterator class for local testing
class ArrayIterator {
    constructor(arr) {
        this.arr = arr;
        this.index = 0;
    }
    hasNext() {
        return this.index < this.arr.length;
    }
    next() {
        return this.arr[this.index++];
    }
}

const baseIterator = new ArrayIterator([1, 2, 3]);
const peekingIterator = new PeekingIterator(baseIterator);

console.log(peekingIterator.next());    // Output: 1 (pointer moves to 2)
console.log(peekingIterator.peek());    // Output: 2 (pointer stays at 2)
console.log(peekingIterator.next());    // Output: 2 (pointer moves to 3)
console.log(peekingIterator.next());    // Output: 3 (end of array)
console.log(peekingIterator.hasNext()); // Output: false
