const { validatePassword } = require("./validatePassword");

// 예시를 단순하게 하려고 비밀번호를 그대로 저장한다. 실제로는 해시해 저장한다.
const users = new Map();

function signup(form) {
  // 사용자 편의를 위해 입력값 앞뒤의 공백을 정리한다
  const password = form.password.trim();
  const result = validatePassword(password);
  if (result.valid) users.set(form.id, password);
  return result;
}

function login(form) {
  return users.get(form.id) === form.password;
}

module.exports = { signup, login, users };
