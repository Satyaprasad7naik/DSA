/**
 * @param {string} num
 * @param {number} target
 * @return {string[]}
 */
var addOperators = function(num, target) {
    const result = [];
    const n = num.length;

    function backtrack(index, path, currentVal, prevOperand) {
        // Base case: reached the end of the string
        if (index === n) {
            if (currentVal === target) {
                result.push(path);
            }
            return;
        }

        // Try all possible splits starting from 'index'
        for (let i = index; i < n; i++) {
            // Skip numbers with leading zeros (e.g., "05"), but allow single "0"
            if (i !== index && num[index] === '0') {
                break;
            }

            const strVal = num.slice(index, i + 1);
            const currNum = Number(strVal);

            // First operand: no operator before it
            if (index === 0) {
                backtrack(i + 1, strVal, currNum, currNum);
            } else {
                // Addition
                backtrack(i + 1, path + '+' + strVal, currentVal + currNum, currNum);

                // Subtraction
                backtrack(i + 1, path + '-' + strVal, currentVal - currNum, -currNum);

                // Multiplication (undo prevOperand to respect precedence)
                backtrack(
                    i + 1,
                    path + '*' + strVal,
                    currentVal - prevOperand + prevOperand * currNum,
                    prevOperand * currNum
                );
            }
        }
    }

    backtrack(0, '', 0, 0);
    return result;
};
