

import Link from 'next/link';
import { Post } from '../types'; 
import { Calendar, User, Eye, ArrowRight, Search } from 'lucide-react';

// --- 1. Data Fetching (Server Component) ---
async function getLatestPosts(): Promise<Post[]> {
  try {
    const res = await fetch('http://localhost:5000/posts', {
      next: { revalidate: 60 }, 
    });

    if (!res.ok) {
      throw new Error('Failed to fetch posts');
    }

    const posts: Post[] = await res.json();
    return posts.slice(0, 6);
  } catch (error) {
    console.error('API Fetch Error:', error);
    return [];
  }
}


export default async function LandingPage() {
  const latestPosts = await getLatestPosts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
     
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            DevBlog
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="#posts" className="text-gray-700 hover:text-blue-600 transition">
              Articles
            </Link>
            <Link href="/all-posts" className="text-gray-700 hover:text-blue-600 transition">
              Archive
            </Link>
            <Link 
              href="/register" 
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Write
            </Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Engineering Stories & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Deep Dives</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Explore in-depth articles on NestJS, Next.js, MongoDB, and modern web development. Written by developers, for builders.
          </p>
          
          <div className="flex gap-4 justify-center mb-12 flex-wrap">
            <Link 
              href="/register" 
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              Start Writing <ArrowRight size={20} />
            </Link>
            <Link 
              href="#posts" 
              className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition duration-300"
            >
              Read Latest Articles
            </Link>
          </div>

          {/* Search Bar */}
          <div className="max-w-lg mx-auto">
            <div className="relative">
              <Search size={20} className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </header>

      {/* --- FEATURED CATEGORIES --- */}
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['NestJS', 'Next.js', 'MongoDB', 'Web Dev'].map((category) => (
              <Link
                key={category}
                href={`/category/${category.toLowerCase()}`}
                className="p-4 text-center border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition"
              >
                <span className="font-semibold text-gray-900">{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --- LATEST POSTS SECTION --- */}
      <section id="posts" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Latest Articles</h2>
            <p className="text-gray-600 text-lg">Fresh perspectives on full-stack development</p>
          </div>
          
          {latestPosts.length > 0 ? (
            <>
              {/* Featured Post */}
              <div className="mb-16">
                <PostCardFeatured post={latestPosts[0]} />
              </div>

              {/* Grid of Posts */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestPosts.slice(1).map((post) => (
                  <PostCard key={post._id} post={post} />
                ))}
              </div>
            </>
          ) : (
            <div className="bg-white p-12 rounded-xl text-center border-2 border-dashed border-gray-300">
              <p className="text-gray-600 text-lg mb-4">No published posts yet</p>
              <Link 
                href="/register" 
                className="text-blue-600 font-semibold hover:text-blue-700"
              >
                Be the first to write →
              </Link>
            </div>
          )}

          {/* View All Link */}
          {latestPosts.length > 0 && (
            <div className="text-center mt-16">
              <Link 
                href="/all-posts" 
                className="inline-flex items-center gap-2 text-blue-600 font-semibold text-lg hover:text-blue-700 border-b-2 border-blue-600 hover:border-blue-700 transition pb-1"
              >
                View All Articles <ArrowRight size={20} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Share Your Knowledge?</h2>
          <p className="text-blue-100 text-lg mb-8">
            Join our community of developers and publish your technical articles
          </p>
          <Link 
            href="/register" 
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition duration-300 inline-block"
          >
            Start Writing Today
          </Link>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">DevBlog</h3>
              <p className="text-sm">A platform for technical articles and deep dives into modern web development.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#posts" className="hover:text-white transition">Articles</Link></li>
                <li><Link href="/all-posts" className="hover:text-white transition">Archive</Link></li>
                <li><Link href="/category/nestjs" className="hover:text-white transition">NestJS</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/register" className="hover:text-white transition">Write</Link></li>
                <li><Link href="/about" className="hover:text-white transition">About</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/privacy" className="hover:text-white transition">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} DevBlog. Built with Next.js, NestJS & MongoDB.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- 3. Featured Post Card Component ---
interface PostCardFeaturedProps {
  post: Post;
}

const PostCardFeatured: React.FC<PostCardFeaturedProps> = ({ post }) => {
  const snippet = post.content.substring(0, 200) + '...';
  const readTime = Math.ceil(post.content.split(' ').length / 200);

  return (
    <Link href={`/posts/${post.slug}`}>
      <article className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100 cursor-pointer group">
        <div className="md:flex">
          <div className="md:w-1/2 bg-gradient-to-br from-blue-600 to-purple-600 p-12 flex items-center justify-center min-h-96">
            <div>
              <span className="inline-block bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">Featured</span>
            </div>
          </div>
          <div className="md:w-1/2 p-8 flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition">
              {post.title}
            </h3>
            <div className="flex gap-4 mb-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <User size={16} /> {post.author.email}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={16} /> {new Date(post.createdAt).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1">
                <Eye size={16} /> {readTime} min read
              </span>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">{snippet}</p>
            <span className="text-blue-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition">
              Read Full Article <ArrowRight size={20} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

// --- 4. Post Card Component ---
interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const snippet = post.content.substring(0, 120) + '...';
  const readTime = Math.ceil(post.content.split(' ').length / 200);

  return (
    <Link href={`/posts/${post.slug}`}>
      <article className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100 cursor-pointer group h-full flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition line-clamp-2">
          {post.title}
        </h3>
        <div className="flex gap-3 mb-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <User size={14} /> {post.author.email}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={14} /> {new Date(post.createdAt).toLocaleDateString()}
          </span>
          <span className="flex items-center gap-1">
            <Eye size={15} /> {readTime} min
          </span>
        </div>
        <p className="text-gray-700 mb-4 flex-grow line-clamp-3">{snippet}</p>
        <span className="text-blue-600 font-medium flex items-center gap-2 group-hover:gap-2 transition">
          Read More <ArrowRight size={16} />
        </span>
      </article>
    </Link>
  );
};