
import { AuthGuard } from '../../components/AuthGuard';
import { useAuthStore } from '../../store/authStore';
import { LogoutButton } from '../../components/LogoutButton';
import { AuthorPostsList } from '../../components/AuthorPostsList'; 

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  );
}

// Client Component to access Zustand store data (needs 'use client')
const DashboardContent: React.FC = () => {
  const { user } = useAuthStore();

  if (!user) {
    return <div className="p-8">Loading user data...</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-4xl font-bold text-gray-800">Hello, {user.email}!</h1>
        <LogoutButton />
      </div>
      
      <section className="bg-white p-6 rounded-lg shadow-xl">
        <h2 className="text-2xl font-semibold mb-4 text-blue-600">Content Management</h2>
        
        {/* The new list component */}
        <AuthorPostsList />
      </section>
    </div>
  );
};