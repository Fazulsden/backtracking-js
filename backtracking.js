function subsets(nums) {
  const out = [];
  const walk = (i, cur) => {
    if (i === nums.length) { out.push([...cur]); return; }
    walk(i + 1, cur);
    cur.push(nums[i]); walk(i + 1, cur); cur.pop();
  };
  walk(0, []);
  return out;
}

function permutations(nums) {
  const out = [], used = new Array(nums.length).fill(false);
  const walk = cur => {
    if (cur.length === nums.length) { out.push([...cur]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true; cur.push(nums[i]);
      walk(cur);
      cur.pop(); used[i] = false;
    }
  };
  walk([]);
  return out;
}

/* each candidate may be used any number of times */
function combinationSum(candidates, target) {
  const out = [], sorted = [...candidates].sort((a, b) => a - b);
  const walk = (start, left, cur) => {
    if (left === 0) { out.push([...cur]); return; }
    for (let i = start; i < sorted.length && sorted[i] <= left; i++) {
      cur.push(sorted[i]); walk(i, left - sorted[i], cur); cur.pop();
    }
  };
  walk(0, target, []);
  return out;
}

function generateParentheses(n) {
  const out = [];
  const walk = (cur, open, close) => {
    if (cur.length === 2 * n) { out.push(cur); return; }
    if (open < n) walk(cur + '(', open + 1, close);
    if (close < open) walk(cur + ')', open, close + 1);
  };
  walk('', 0, 0);
  return out;
}

/* number of ways to place n queens so that none attack each other */
function nQueens(n) {
  const cols = new Set(), down = new Set(), up = new Set();
  const place = row => {
    if (row === n) return 1;
    let ways = 0;
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || down.has(row - c) || up.has(row + c)) continue;
      cols.add(c); down.add(row - c); up.add(row + c);
      ways += place(row + 1);
      cols.delete(c); down.delete(row - c); up.delete(row + c);
    }
    return ways;
  };
  return place(0);
}

module.exports = { subsets, permutations, combinationSum, generateParentheses, nQueens };
