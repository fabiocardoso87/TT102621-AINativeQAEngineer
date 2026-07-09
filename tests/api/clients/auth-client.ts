import { BaseAPIClient } from './base-client';
import { AxiosResponse } from 'axios';

/**
 * User Registration Request
 */
export interface RegisterRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

/**
 * User Login Request
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Authentication Response
 */
export interface AuthResponse {
  id?: number;
  email: string;
  first_name?: string;
  last_name?: string;
  token?: string;
  message?: string;
  error?: string;
}

/**
 * Authentication API Client
 * Handles user registration, login, and logout
 */
export class AuthClient extends BaseAPIClient {
  constructor() {
    super();
  }

  /**
   * Register a new user
   */
  async register(userData: RegisterRequest): Promise<AxiosResponse<AuthResponse>> {
    return this.post<AuthResponse>('/accounts/register', userData);
  }

  /**
   * Login user
   */
async login(credentials: LoginRequest): Promise<AxiosResponse<AuthResponse>> {
  const params = new URLSearchParams();
  params.append('email', credentials.email);
  params.append('password', credentials.password);

  return this.post<AuthResponse>('/verifyLogin', params, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
}

  /**
   * Logout user
   */
  async logout(): Promise<AxiosResponse<any>> {
    return this.post('/accounts/logout');
  }

  /**
   * Get current user profile
   */
  async getProfile(): Promise<AxiosResponse<AuthResponse>> {
    return this.get<AuthResponse>('/accounts/details');
  }

  /**
   * Verify token validity
   */
  async verifyToken(token: string): Promise<AxiosResponse<any>> {
    this.setAuthHeader(token);
    return this.get('/auth/verify');
  }
}
