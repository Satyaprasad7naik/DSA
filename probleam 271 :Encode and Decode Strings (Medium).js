class Codec {
  /**
   * Encodes a list of strings to a single string.
   * @param {string[]} strs
   * @return {string}
   */
  encode(strs) {
    let encoded = "";
    for (const str of strs) {
      encoded += `${str.length}#${str}`;
    }
    return encoded;
  }

  /**
   * Decodes a single string to a list of strings.
   * @param {string} s
   * @return {string[]}
   */
  decode(s) {
    const decoded = [];
    let i = 0;

    while (i < s.length) {
      let j = i;
      while (j < s.length && s[j] !== "#") {
        j++;
      }

      const length = parseInt(s.slice(i, j), 10);
      const start = j + 1;
      const end = start + length;

      decoded.push(s.slice(start, end));
      i = end;
    }

    return decoded;
  }
}

// Example usage:
const codec = new Codec();
const input = ["Hello#123", "", "World", "4#test"];
const encodedStr = codec.encode(input);
const decodedArr = codec.decode(encodedStr);

console.log({ encodedStr, decodedArr });
