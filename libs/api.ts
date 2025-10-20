// client/lib/api.ts
import axios from 'axios';

// IMPORTANT: This relies on the 'rewrites' setup in client/next.config.js
// All requests to /api will be proxied to http://localhost:5000/
const api = axios.create({
  baseURL: '/api', 
  withCredentials: true, // Crucial for sending cookies or for certain security headers
});

/**
 * Utility function to set the Authorization header for authenticated requests.
 * @param token The JWT token string.
 */
export const setAuthToken = (token: string | null): void => {
  if (token) {
    // Set the token as a Bearer header
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    // Remove the authorization header on logout
    delete api.defaults.headers.common['Authorization'];
  }
};

export default api;