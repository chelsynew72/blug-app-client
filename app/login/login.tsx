// client/app/login/page.tsx
'use client';

import { useState } from 'react';
import api from '../../libs/api';
import { useAuthStore } from '../../store/authStore';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      // POST to your NestJS login endpoint via the Next.js proxy
      const response = await api.post('/auth/login', { email, password });
      
      const { token } = response.data;

      // NOTE: You need to call /api/auth/profile to get the user object
      // For simplicity here, we assume the token is valid and fetch profile right after login:
      const profileResponse = await api.get('/auth/profile');
      
      // Update global state
      login(token, profileResponse.data); 

      // Redirect to the dashboard
      router.push('/dashboard'); 

    } catch (err) {
      // Handle login failure (e.g., 401 Unauthorized from NestJS)
      setError('Login failed. Check your email and password.');
      console.error(err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <form onSubmit={handleSubmit} className="p-6 border rounded shadow-md w-full max-w-sm">
        <h1 className="text-2xl mb-4">Login</h1>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-6 border rounded"
        />
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Sign In
        </button>
      </form>
    </div>
  );
}