// client/components/AuthorPostsList.tsx
'use client';

import { useState, useEffect } from 'react';
import api from '../libs/api';
import { Post } from '../types/index';
import { useAuthStore } from '../store/authStore';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export const AuthorPostsList: React.FC = () => {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const userId = useAuthStore(state => state.user?._id);

  const fetchPosts = async () => {
    if (!userId) return; // Wait for user ID to be available

    setLoading(true);
    try {
      // NOTE: We need a dedicated protected endpoint like GET /posts/my-posts 
      // which uses the findAllByAuthor(userId) logic.
      // Assuming you create a GET /posts/author endpoint that calls findAllByAuthor:
      const response = await api.get('/posts/author'); 
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching author posts:', error);
      // Handle 401/Forbidden if token is expired
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [userId]);

  const handleDelete = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
      await api.delete(`/posts/${postId}`);
      // Remove post from list after successful deletion
      setPosts(prev => prev.filter(p => p._id !== postId));
    } catch (error) {
      alert('Failed to delete post. Check console for details.');
      console.error('Delete error:', error);
    }
  };

  if (loading) return <p className="text-center py-8">Loading your posts...</p>;

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">My Articles ({posts.length})</h3>
        <Link 
          href="/dashboard/create" 
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          + New Post
        </Link>
      </div>

      <div className="space-y-4">
        {posts.length === 0 ? (
          <p className="p-4 bg-gray-100 rounded-md text-gray-600">You haven't created any posts yet.</p>
        ) : (
          posts.map(post => (
            <div 
              key={post._id} 
              className="flex justify-between items-center p-4 border rounded-lg bg-white shadow-sm"
            >
              <div>
                <Link href={`/posts/${post.slug}`} className="text-blue-600 hover:underline font-bold">
                  {post.title}
                </Link>
                <p className={`text-sm ${post.isPublished ? 'text-green-500' : 'text-orange-500'}`}>
                  {post.isPublished ? 'Published' : 'Draft'}
                </p>
              </div>
              <div className="space-x-2">
                <Link 
                  href={`/dashboard/edit/${post._id}`} 
                  className="text-sm text-indigo-600 hover:text-indigo-800"
                >
                  Edit
                </Link>
                <button 
                  onClick={() => handleDelete(post._id)}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};