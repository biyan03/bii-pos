import { signIn } from 'next-auth/react';
import { toast } from 'react-toastify';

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

      // If there's no response, it's a network error
      if (!response) {
        toast.error('Network error. Please check your connection.');
        return {
          success: false,
          error: 'Network error. Please check your connection.',
        };
      }

      // Handle specific auth errors
      if (response.error) {
        let errorMessage = 'Invalid email or password.';
        
        switch (response.error) {
          case 'CredentialsSignin':
            errorMessage = 'Invalid email or password.';
            break;
          case 'AccessDenied':
            errorMessage = 'Access denied. Please contact support.';
            break;
          default:
            errorMessage = 'An error occurred during sign in.';
        }
        
        toast.error(errorMessage);
        return {
          success: false,
          error: errorMessage,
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