// client/app/dashboard/edit/[id]/page.tsx
import { AuthGuard } from '../../../components/AuthGuard';
import { PostForm } from '../../../components/PostForm';
import { Post } from '../../../types/index';
import api from '../../../libs/api'; // Use the API client to fetch data
import { useEffect, useState } from 'react';

interface EditPostPageProps {
  params: { id: string };
}

// Fetch the post data on the server side (or client side if preferred)
// NOTE: For simplicity, we are fetching this data on the client side in the component below.
// In a true App Router solution, you'd fetch this using a server component function 
// if you could guarantee the token was available on the server (e.g., via cookies).

// We'll use a client component wrapper to handle the protected fetch.
const EditPostFetcher: React.FC<EditPostPageProps> = ({ params }) => {
  const [post, setPost] = useState<Post | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setError('');
      try {
        // You MUST ensure the JWT token is attached to this request via setAuthToken() 
        // before this client component runs, as it's a protected route (PUT /posts/:id).
        const response = await api.get(`/posts/${params.id}`); // Assuming you also made a GET /posts/:id protected route
        setPost(response.data);
      } catch (err) {
        setError('Failed to load post. It may not exist or you lack permission.');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [params.id]);

  if (loading) return <div className="p-8 text-center">Loading post data...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return <PostForm initialPost={post} />;
};

export default function EditPostPage({ params }: EditPostPageProps) {
  return (
    <AuthGuard>
      <div className="container mx-auto p-8">
        {/* Pass the dynamic segment parameter down */}
        <EditPostFetcher params={params} />
      </div>
    </AuthGuard>
  );
}