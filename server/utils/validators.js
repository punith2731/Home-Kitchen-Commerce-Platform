/**
 * Validation Utilities
 * Helper functions for data validation
 */

const validateEmail = (email) => {
  const re = /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/;
  return re.test(String(email).toLowerCase());
};

const validatePhone = (phone) => {
  const re = /^\d{10}$/;
  return re.test(phone);
};

const validatePincode = (pincode) => {
  const re = /^\d{6}$/;
  return re.test(pincode);
};

const validatePassword = (password) => {
  return password && password.length >= 6;
};

module.exports = {
  validateEmail,
  validatePhone,
  validatePincode,
  validatePassword,
};
