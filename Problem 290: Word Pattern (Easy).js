/**
 * Problem 290: Word Pattern (Easy)
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
function wordPattern(pattern, s) {
    const words = s.split(" ");

    // If lengths don't match, a bijection is impossible
    if (pattern.length !== words.length) {
        return false;
    }

    const charToWord = new Map();
    const wordToChar = new Map();

    for (let i = 0; i < pattern.length; i++) {
        const char = pattern[i];
        const word = words[i];

        // Check char -> word mapping
        if (charToWord.has(char) && charToWord.get(char) !== word) {
            return false;
        }

        // Check word -> char mapping
        if (wordToChar.has(word) && wordToChar.get(word) !== char) {
            return false;
        }

        charToWord.set(char, word);
        wordToChar.set(word, char);
    }

    return true;
}

// --- Test Cases ---
console.log(wordPattern("abba", "dog cat cat dog"));   // true
console.log(wordPattern("abba", "dog cat cat fish"));  // false
console.log(wordPattern("aaaa", "dog cat cat dog"));   // false
console.log(wordPattern("abba", "dog dog dog dog"));   // false
console.log(wordPattern("abc", "dog constructor toString")); // true
