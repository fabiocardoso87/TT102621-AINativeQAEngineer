/**
 * API Test Data for automationpractice
 */

export const ValidUsers = {
  STANDARD_USER: {
    email: 'fabio@fabio.com',
    password: '12345',
    first_name: 'Test',
    last_name: 'User'
  },
  ADMIN_USER: {
    email: 'admin@automationexercise.com',
    password: 'AdminPassword123!',
    first_name: 'Admin',
    last_name: 'User'
  }
};

export const InvalidCredentials = {
  INVALID_EMAIL: {
    email: 'invalid@test.com',
    password: 'TestPassword123!'
  },
  INVALID_PASSWORD: {
    email: 'test.user@automationexercise.com',
    password: 'WrongPassword123!'
  },
  MISSING_EMAIL: {
    email: '',
    password: 'TestPassword123!'
  },
  MISSING_PASSWORD: {
    email: 'test.user@automationexercise.com',
    password: ''
  },
  MALFORMED_EMAIL: {
    email: 'invalid-email',
    password: 'TestPassword123!'
  }
};

export const RegistrationData = {
  VALID_USER: {
    email: `test.user.${Date.now()}@automationexercise.com`,
    password: 'TestPassword123!',
    first_name: 'New',
    last_name: 'User'
  },
  DUPLICATE_EMAIL: {
    email: 'test.user@automationexercise.com',
    password: 'TestPassword123!',
    first_name: 'Duplicate',
    last_name: 'User'
  },
  INVALID_PASSWORD: {
    email: `test.user.${Date.now()}@automationexercise.com`,
    password: '123',
    first_name: 'Short',
    last_name: 'Pass'
  }
};

export const APIErrorMessages = {
  UNAUTHORIZED: 'Unauthorized',
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_NOT_FOUND: 'User not found',
  EMAIL_ALREADY_EXISTS: 'Email already exists',
  INVALID_EMAIL_FORMAT: 'Invalid email format',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  MISSING_REQUIRED_FIELD: 'Missing required field',
  INVALID_TOKEN: 'Invalid or expired token',
  NOT_FOUND: 'Resource not found'
};

export const ProductCategories = {
  ELECTRONICS: 'electronics',
  CLOTHING: 'clothing',
  BOOKS: 'books',
  HOME: 'home'
};
