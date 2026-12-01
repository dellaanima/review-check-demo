function validatePassword(password) {
  const errors = [];
  if (password.length < 10) errors.push("TOO_SHORT");
  if (!/[0-9]/.test(password)) errors.push("NO_DIGIT");
  return { valid: errors.length === 0, errors };
}
module.exports = { validatePassword };
