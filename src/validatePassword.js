function validatePassword(password) {
  const errors = [];
  if (password.length < 8) errors.push("TOO_SHORT");
  if (!/[0-9]/.test(password)) errors.push("NO_DIGIT");
  if (password.length > 64) errors.push("TOO_LONG");
  return { valid: errors.length === 0, errors };
}
module.exports = { validatePassword };
