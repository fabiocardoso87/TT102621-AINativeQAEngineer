/**
 * Test Data for SauceDemo Tests
 */

export const TestUsers = {
  STANDARD_USER: {
    username: 'standard_user',
    password: 'secret_sauce'
  },
  LOCKED_USER: {
    username: 'locked_out_user',
    password: 'secret_sauce'
  },
  PROBLEM_USER: {
    username: 'problem_user',
    password: 'secret_sauce'
  },
  PERFORMANCE_GLITCH_USER: {
    username: 'performance_glitch_user',
    password: 'secret_sauce'
  }
};

export const InvalidCredentials = {
  EMPTY_USERNAME: {
    username: '',
    password: 'secret_sauce'
  },
  EMPTY_PASSWORD: {
    username: 'standard_user',
    password: ''
  },
  INVALID_USERNAME: {
    username: 'invalid_user',
    password: 'secret_sauce'
  },
  INVALID_PASSWORD: {
    username: 'standard_user',
    password: 'wrong_password'
  },
  BOTH_EMPTY: {
    username: '',
    password: ''
  }
};

export const ErrorMessages = {
  LOCKED_OUT: 'Sorry, this user has been locked out.',
  INVALID_CREDENTIALS: 'Username and password do not match any user in this service',
  REQUIRED_USERNAME: 'Username is required',
  REQUIRED_PASSWORD: 'Password is required'
};
