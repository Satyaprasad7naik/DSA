/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function(isBadVersion) {
    /**
     * @param {integer} n Total versions
     * @return {integer} The first bad version
     */
    return function(n) {
        let left = 1;
        let right = n;

        while (left < right) {
            const mid = Math.floor(left + (right - left) / 2);

            if (isBadVersion(mid)) {
                // mid might be the first bad version, so keep it in the search space
                right = mid;
            } else {
                // mid is good, so the first bad version must be after mid
                left = mid + 1;
            }
        }

        return left;
    };
};

// --- Example Test Case ---
const firstBad = 4;
const mockIsBadVersion = (version) => version >= firstBad;

const findFirstBad = solution(mockIsBadVersion);
console.log(findFirstBad(5)); // Output: 4
