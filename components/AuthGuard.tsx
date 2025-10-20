
'use client';

import { useAuthStore } from '../store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * Component to protect client-side routes.
 * Redirects unauthenticated users to the login page.
 */
export const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { isLoggedIn, token } = useAuthStore();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Check if the user is already logged in (state from the store)
    if (isLoggedIn) {
      setLoading(false);
      return;
    }

    // 2. Check localStorage for a token (in case of a direct URL entry or refresh)
    const storedToken = localStorage.getItem('authToken');

    if (!storedToken) {
      // If no token in state OR storage, redirect to login
      router.replace('/login');
    } else {
      // In a real app, you would verify this storedToken against your /auth/profile endpoint here.
      // For now, we assume if the token exists, the user will be authenticated soon
      // (a global session check utility would handle this on initial load).
      setLoading(false); 
    }
  }, [isLoggedIn, router, token]);

  // Optionally show a loading spinner while checking authentication status
  if (loading && !isLoggedIn) {
    return <div className="flex justify-center items-center h-screen text-xl">Checking session...</div>;
  }

  // Only render children if authenticated
  return isLoggedIn ? <>{children}</> : null;
};