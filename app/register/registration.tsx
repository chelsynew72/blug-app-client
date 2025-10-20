'use client';

import { useState } from 'react';
import axios from 'axios';
import api from '../../libs/api';
import { useAuthStore } from '../../store/authStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic client-side validation check
    if (!email || password.length < 6) {
      setError('Please provide a valid email and a password of at least 6 characters.');
      return;
    }

    try {
      // POST to your NestJS registration endpoint via the Next.js proxy
      const response = await api.post('/auth/register', { email, password });
      const { token } = response.data;

      // Set the token on all future API calls
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // Fetch the user profile
      const profileResponse = await api.get('/auth/profile');

      // Update global auth state
      login(token, profileResponse.data);

      // Redirect to dashboard
      router.push('/dashboard');
    } catch (err) {
      // ✅ Type-safe Axios error handling
      if (axios.isAxiosError(err)) {
        const message =
          err.response?.data?.message || 'Registration failed. Please try again.';
        setError(message);
      } else {
        setError('An unexpected error occurred.');
      }

      console.error('Registration Error:', err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="p-8 bg-white border rounded-xl shadow-2xl w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Create Account 📝
        </h1>

        {error && (
          <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 border border-red-200">
            {error}
          </p>
        )}

        <label className="block mb-4">
          <span className="text-gray-700 font-medium">Email Address</span>
          <input
            type="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </label>

        <label className="block mb-6">
          <span className="text-gray-700 font-medium">Password (Min 6 chars)</span>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </label>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg text-lg hover:bg-blue-700 transition duration-300 shadow-md"
        >
          Register
        </button>

        <p className="text-center text-gray-500 mt-4">
          Already have an account?{' '}
          <Link href="/login" className="text-blue-600 font-medium hover:underline">
            Log In
          </Link>
        </p>
      </form>
    </div>
  );
}
