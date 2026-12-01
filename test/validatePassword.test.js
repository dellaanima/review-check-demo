const test = require("node:test");
const assert = require("node:assert");
const { validatePassword } = require("../src/validatePassword");

test("1.1 10자 미만은 TOO_SHORT", () => {
  assert.deepStrictEqual(validatePassword("abc1").errors, ["TOO_SHORT"]);
});
test("1.2 숫자가 없으면 NO_DIGIT", () => {
  assert.deepStrictEqual(validatePassword("abcdefghij").errors, ["NO_DIGIT"]);
});
test("1.3 10자 이상이고 숫자가 있으면 허용", () => {
  assert.strictEqual(validatePassword("abcd123456").valid, true);
});
