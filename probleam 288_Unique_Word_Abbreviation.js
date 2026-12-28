/**
 * 288. Unique Word Abbreviation
 */
class ValidWordAbbr {
  /**
   * @param {string[]} dictionary
   */
  constructor(dictionary) {
    this.map = new Map();

    for (const word of dictionary) {
      const abbr = this.getAbbr(word);
      if (!this.map.has(abbr)) {
        this.map.set(abbr, word);
      } else if (this.map.get(abbr) !== word) {
        // More than one distinct word shares this abbreviation
        this.map.set(abbr, "");
      }
    }
  }

  /**
   * @param {string} word
   * @return {string}
   */
  getAbbr(word) {
    if (word.length <= 2) return word;
    return `${word[0]}${word.length - 2}${word[word.length - 1]}`;
  }

  /**
   * @param {string} word
   * @return {boolean}
   */
  isUnique(word) {
    const abbr = this.getAbbr(word);
    return !this.map.has(abbr) || this.map.get(abbr) === word;
  }
}

// --- Test Cases ---
const vwa = new ValidWordAbbr(["deer", "door", "cake", "card"]);
console.log(vwa.isUnique("dear")); // false ("deer" and "door" share "d2r")
console.log(vwa.isUnique("cart")); // true  ("c2t" not in dictionary)
console.log(vwa.isUnique("cane")); // false ("cake" shares "c2e")
console.log(vwa.isUnique("make")); // true  ("m2e" not in dictionary)
console.log(vwa.isUnique("cake")); // true  ("cake" is the only word for "c2e")
