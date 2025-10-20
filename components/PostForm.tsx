'use client';

import { useState, useEffect } from 'react';
import { Post } from '../types/index';
import api from '../libs/api';
import { useRouter } from 'next/navigation';

interface PostFormProps {
  initialPost?: Post; // Optional: used for editing existing posts
}

export const PostForm: React.FC<PostFormProps> = ({ initialPost }) => {
  const router = useRouter();
  const [title, setTitle] = useState(initialPost?.title || '');
  const [content, setContent] = useState(initialPost?.content || '');
  const [isPublished, setIsPublished] = useState(initialPost?.isPublished || false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Sync with new initialPost if navigating between edit pages
  useEffect(() => {
    if (initialPost) {
      setTitle(initialPost.title);
      setContent(initialPost.content);
      setIsPublished(initialPost.isPublished);
    }
  }, [initialPost]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.');
      setIsLoading(false);
      return;
    }

    const payload = { title, content, isPublished };

    try {
      if (initialPost) {
        // --- EDITING POST ---
        await api.put(`/posts/${initialPost._id}`, payload);
      } else {
        // --- CREATING NEW POST ---
        await api.post('/posts', payload);
      }

      // Redirect to dashboard after success
      router.push('/dashboard');
      router.refresh();

    } catch (err: unknown) {
      let message = 'Failed to save post. Check authorization.';

      if (typeof err === 'object' && err !== null && 'response' in err) {
        const axiosError = err as { response?: { data?: { message?: string } } };
        message = axiosError.response?.data?.message || message;
      }

      setError(message);
      console.error('Post Submission Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        {initialPost ? 'Edit Post' : 'Create New Post'}
      </h2>

      {error && (
        <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 border border-red-200">
          {error}
        </p>
      )}

      {/* Title Input */}
      <label className="block mb-6">
        <span className="text-gray-700 font-medium">Title</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a captivating title"
          className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </label>

      {/* Content Textarea */}
      <label className="block mb-6">
        <span className="text-gray-700 font-medium">Content</span>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing your amazing article here..."
          rows={15}
          className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </label>

      {/* Publish Checkbox */}
      <label className="flex items-center mb-8 space-x-3">
        <input
          type="checkbox"
          checked={isPublished}
          onChange={(e) => setIsPublished(e.target.checked)}
          className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <span className="text-gray-900 font-medium">
          Publish Post (Ticking this makes it visible on the homepage)
        </span>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg text-lg hover:bg-blue-700 transition duration-300 shadow-md disabled:bg-gray-400"
      >
        {isLoading ? 'Saving...' : initialPost ? 'Save Changes' : 'Create Post'}
      </button>
    </form>
  );
};
