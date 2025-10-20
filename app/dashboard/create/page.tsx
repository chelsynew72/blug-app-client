// client/app/dashboard/create/page.tsx
import { AuthGuard } from '../../../components/AuthGuard';
import { PostForm } from '../../../components/PostForm';

export default function CreatePostPage() {
  return (
    <AuthGuard>
      <div className="container mx-auto p-8">
        <PostForm />
      </div>
    </AuthGuard>
  );
}