// client/store/authStore.ts
import { create } from 'zustand';
import { setAuthToken } from '../libs/api';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
  
  // Actions
  login: (token: string, user: User) => void;
  logout: () => void;
  // We'll add a checkSession function later to verify the token on page load
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoggedIn: false,

  login: (token, user) => {
    // 1. Update state
    set({ token, user, isLoggedIn: true });
    
    // 2. Set the token globally for Axios
    setAuthToken(token);
    
    // 3. Persist token (using localStorage for simplicity in this example)
    localStorage.setItem('authToken', token);
  },

  logout: () => {
    // 1. Clear state
    set({ user: null, token: null, isLoggedIn: false });
    
    // 2. Clear the Axios token
    setAuthToken(null);
    
    // 3. Clear storage
    localStorage.removeItem('authToken');
  },
}));

/**
 * Function to initialize the state from local storage on app load.
 * NOTE: This should typically be called once in a provider/layout.
 */
export const initializeAuthStore = () => {
  const token = localStorage.getItem('authToken');
  // In a real app, you would make a call to a protected endpoint (/api/auth/profile) 
  // to verify the token and retrieve the user data securely.
  if (token) {
    setAuthToken(token);
    // You'd trigger the session check here...
  }
};