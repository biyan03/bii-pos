import { signIn } from 'next-auth/react';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  error?: string;
}

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      if (!credentials.email || !credentials.password) {
        return {
          success: false,
          error: 'Email and password are required',
        };
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(credentials.email)) {
        return {
          success: false,
          error: 'Please enter a valid email address',
        };
      }

      const response = await signIn('credentials', {
        redirect: false,
        email: credentials.email,
        password: credentials.password,
        callbackUrl: '/dashboard'
      });

      if (!response) {
        return {
          success: false,
          error: 'An unexpected error occurred. Please try again.',
        };
      }

      if (response?.error === 'CredentialsSignin') {
        return {
          success: false,
          error: 'Invalid email or password.',
        };
      }

      if (response?.error) {
        return {
          success: false,
          error: 'An error occurred during sign in.',
        };
      }

      return {
        success: true,
      };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'An unexpected error occurred. Please try again.',
      };
    }
  }
}