/**
 * Validation Utilities
 * Contains all validation functions used across the application
 */

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * Requirements:
 * - At least 8 characters
 * - At least 1 uppercase letter
 * - At least 1 lowercase letter
 * - At least 1 number
 * @param {string} password - Password to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const validatePassword = (password) => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
};

/**
 * Get password strength level
 * @param {string} password - Password to check
 * @returns {object} - Strength level and message
 */
export const getPasswordStrength = (password) => {
  if (!password) {
    return { level: 0, message: '', color: 'gray' };
  }

  let strength = 0;
  const checks = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
  };

  // Calculate strength
  if (checks.length) strength++;
  if (checks.lowercase) strength++;
  if (checks.uppercase) strength++;
  if (checks.number) strength++;
  if (checks.special) strength++;

  // Return strength level
  if (strength <= 2) {
    return { level: 1, message: 'Weak', color: 'red' };
  } else if (strength === 3) {
    return { level: 2, message: 'Fair', color: 'orange' };
  } else if (strength === 4) {
    return { level: 3, message: 'Good', color: 'yellow' };
  } else {
    return { level: 4, message: 'Strong', color: 'green' };
  }
};

/**
 * Validate name
 * @param {string} name - Name to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

/**
 * Validate form data
 * @param {object} formData - Form data to validate
 * @param {string} type - Type of form ('login' or 'register')
 * @returns {object} - Errors object
 */
export const validateForm = (formData, type = 'login') => {
  const errors = {};

  // Common validations
  if (!formData.email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  } else if (type === 'register' && !validatePassword(formData.password)) {
    errors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
  } else if (type === 'login' && formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  // Registration-specific validations
  if (type === 'register') {
    if (!formData.name || !validateName(formData.name)) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
  }

  return errors;
};

/**
 * Sanitize input string
 * @param {string} input - Input to sanitize
 * @returns {string} - Sanitized input
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, ''); // Remove potential HTML tags
};

/**
 * Check if passwords match
 * @param {string} password - Password
 * @param {string} confirmPassword - Confirm password
 * @returns {boolean} - True if match, false otherwise
 */
export const passwordsMatch = (password, confirmPassword) => {
  return password === confirmPassword && password.length > 0;
};
