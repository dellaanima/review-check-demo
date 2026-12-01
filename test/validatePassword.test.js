const test = require("node:test");
const assert = require("node:assert");
const { validatePassword } = require("../src/validatePassword");

test("1.1 8자 미만은 TOO_SHORT", () => {
  assert.deepStrictEqual(validatePassword("abc1").errors, ["TOO_SHORT"]);
});
test("1.2 숫자가 없으면 NO_DIGIT", () => {
  assert.deepStrictEqual(validatePassword("abcdefgh").errors, ["NO_DIGIT"]);
});
test("1.3 8자 이상이고 숫자가 있으면 허용", () => {
  assert.strictEqual(validatePassword("abcd1234").valid, true);
});
test("1.4 공백이 있으면 HAS_WHITESPACE", () => {
  assert.deepStrictEqual(validatePassword("ab cd1234").errors, ["HAS_WHITESPACE"]);
});
