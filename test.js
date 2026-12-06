const assert = require('assert');
const { subsets, permutations, combinationSum, generateParentheses, nQueens } = require('./backtracking');

const key = list => list.map(x => JSON.stringify(x)).sort();
assert.strictEqual(subsets([1, 2, 3]).length, 8);
assert.strictEqual(new Set(key(subsets([1, 2, 3]))).size, 8);
assert.deepStrictEqual(key(permutations([1, 2, 3])), key([[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]));
assert.deepStrictEqual(combinationSum([2, 3, 6, 7], 7), [[2, 2, 3], [7]]);
assert.deepStrictEqual(combinationSum([2], 1), []);
assert.deepStrictEqual(generateParentheses(3), ['((()))', '(()())', '(())()', '()(())', '()()()']);
assert.deepStrictEqual([1, 2, 3, 4, 5, 6, 8].map(nQueens), [1, 0, 0, 2, 10, 4, 92]);
console.log('all checks passed');
