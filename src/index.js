'use strict';

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

/**
 * Validate an email address.
 * Throws an Error when the email format is invalid.
 * Returns true when the email format is valid.
 *
 * @param {string} email
 * @returns {true}
 */
function validateEmail(email) {
  if (typeof email !== 'string') {
    throw new Error('Email must be a string');
  }

  const trimmed = email.trim();

  if (trimmed.length === 0) {
    throw new Error('Email must not be empty');
  }

  if (!EMAIL_REGEX.test(trimmed)) {
    throw new Error(`Invalid email format: ${email}`);
  }

  return true;
}

module.exports = validateEmail;
module.exports.validateEmail = validateEmail;
module.exports.default = validateEmail;
