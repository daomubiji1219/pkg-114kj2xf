'use strict';

const validateEmail = require('../src/index');

describe('validateEmail', () => {
  test('returns true for a valid email', () => {
    expect(validateEmail('user@example.com')).toBe(true);
  });

  test('returns true for valid email with subdomain', () => {
    expect(validateEmail('user.name+tag@sub.example.co.uk')).toBe(true);
  });

  test('returns true for valid email with surrounding whitespace', () => {
    expect(validateEmail('  user@example.com  ')).toBe(true);
  });

  test('throws for email missing @', () => {
    expect(() => validateEmail('userexample.com')).toThrow();
  });

  test('throws for email missing domain', () => {
    expect(() => validateEmail('user@')).toThrow();
  });

  test('throws for email missing local part', () => {
    expect(() => validateEmail('@example.com')).toThrow();
  });

  test('throws for email missing TLD', () => {
    expect(() => validateEmail('user@example')).toThrow();
  });

  test('throws for email with spaces inside', () => {
    expect(() => validateEmail('user name@example.com')).toThrow();
  });

  test('throws for empty string', () => {
    expect(() => validateEmail('')).toThrow();
  });

  test('throws for whitespace-only string', () => {
    expect(() => validateEmail('   ')).toThrow();
  });

  test('throws for non-string input', () => {
    expect(() => validateEmail(null)).toThrow();
    expect(() => validateEmail(undefined)).toThrow();
    expect(() => validateEmail(123)).toThrow();
  });
});
