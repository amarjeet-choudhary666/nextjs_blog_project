const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export interface AuthUser {
  id: number;
  username: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  image?: string;
}

export const authUtils = {
  // Token management
  storeToken: (token: string): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, token);
    }
  },

  getToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  },

  removeToken: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
    }
  },

  // User data management
  storeUser: (user: AuthUser): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  },

  getUser: (): AuthUser | null => {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem(USER_KEY);
      return userStr ? JSON.parse(userStr) : null;
    }
    return null;
  },

  removeUser: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(USER_KEY);
    }
  },

  // Combined operations
  storeAuthData: (token: string, user: AuthUser): void => {
    authUtils.storeToken(token);
    authUtils.storeUser(user);
  },

  clearAuthData: (): void => {
    authUtils.removeToken();
    authUtils.removeUser();
  },

  // Validation
  isTokenValid: (token: string): boolean => {
    // Basic token validation - in real app, decode JWT and check expiration
    return token !== null && token !== undefined && token.length > 0;
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    const token = authUtils.getToken();
    const user = authUtils.getUser();
    return Boolean(token && user && authUtils.isTokenValid(token));
  }
};

export default authUtils;
