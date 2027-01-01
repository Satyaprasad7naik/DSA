/**
 * Problem 291: Word Pattern II (Medium)
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
function wordPatternMatch(pattern, s) {
  const charToWord = new Map();
  const usedWords = new Set();

  function backtrack(pIdx, sIdx) {
    // Base case: both pattern and string are fully matched
    if (pIdx === pattern.length && sIdx === s.length) return true;
    // One finished before the other
    if (pIdx === pattern.length || sIdx === s.length) return false;

    const char = pattern[pIdx];

    // Case 1: Current pattern character is already mapped
    if (charToWord.has(char)) {
      const mappedWord = charToWord.get(char);
      if (!s.startsWith(mappedWord, sIdx)) return false;
      return backtrack(pIdx + 1, sIdx + mappedWord.length);
    }

    // Case 2: Try mapping current character to every possible substring
    // Prune: leave enough characters in `s` for the remaining pattern characters
    const remainingPatternChars = pattern.length - pIdx - 1;
    const maxEnd = s.length - remainingPatternChars;

    for (let end = sIdx + 1; end <= maxEnd; end++) {
      const candidate = s.slice(sIdx, end);

      // Enforce bijective mapping (no two chars map to the same word)
      if (usedWords.has(candidate)) continue;

      charToWord.set(char, candidate);
      usedWords.add(candidate);

      if (backtrack(pIdx + 1, end)) return true;

      // Backtrack
      charToWord.delete(char);
      usedWords.delete(candidate);
    }

    return false;
  }

  return backtrack(0, 0);
}

// --- Test Cases ---
console.log(wordPatternMatch("abab", "redblueredblue")); // true
console.log(wordPatternMatch("aaaa", "asdasdasdasd"));   // true
console.log(wordPatternMatch("aabb", "xyzabcxzyabc"));   // false
