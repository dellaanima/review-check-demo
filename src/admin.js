const { users } = require("./signup");

// 테스트 환경에서 가입된 계정을 모두 비운다.
function resetAccounts() {
  users.forEach((_, id, map) => map.delete(id));
}

module.exports = { resetAccounts };
