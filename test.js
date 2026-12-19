const assert = require("node:assert/strict");
const fs = require("node:fs");
const { add } = require("./app");

assert.equal(add(2, 3), 5);
assert.equal(add(-1, 1), 0);

if (process.env.LAB_HISTORY === "true" && fs.existsSync("regression.json")) {
  const { a, b, expected } = require("./regression.json");
  assert.equal(add(a, b), expected, "Addition regression");
}

if (process.env.LAB_FAIL_CELL === "true") {
  assert.equal(add(2, 3), 6, "Intentional matrix failure");
}
console.log("Addition tests passed");
