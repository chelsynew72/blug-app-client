// client/components/LogoutButton.tsx
'use client';

import { useAuthStore } from '../store/authStore';
import { useRouter } from 'next/navigation';

export const LogoutButton: React.FC = () => {
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();

  const handleLogout = () => {
    logout(); // Clears state and local storage
    router.push('/'); // Redirects to the homepage
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
    >
      Logout
    </button>
  );
};