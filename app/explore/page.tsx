'use client';

import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiHeart, FiEye, FiClock, FiUser, FiTag } from 'react-icons/fi';
import { AiFillHeart } from 'react-icons/ai';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface PostType {
  id: string | number;
  title: string;
  excerpt: string;
  author: string;
  created_at: string;
  readTime: string;
  likes: number;
  views: number;
  category: string;
  tags: string[];
  featured: boolean;
  is_liked?: boolean;
}

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [likeState, setLikeState] = useState<Record<string, { liked: boolean; likes: number }>>({});
  const [categories, setCategories] = useState<string[]>([]);
  const [catLoading, setCatLoading] = useState(true);
  const [catError, setCatError] = useState("");
  const [allPosts, setAllPosts] = useState<PostType[]>([]);
  const [allPostsLoading, setAllPostsLoading] = useState(true);
  const [allPostsError, setAllPostsError] = useState("");

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('blog_like_state', JSON.stringify(likeState));
    }
  }, [likeState]);

  useEffect(() => {
    setCatLoading(true);
    fetch('https://blog-backend.ntgen1.in/api/category/')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch categories');
        return res.json();
      })
      .then(data => {
        // data should be an array of category objects with a 'name' field
        setCategories(["All", ...data.map((cat: any) => cat.name)]);
        setCatLoading(false);
      })
      .catch(err => {
        setCatError('Could not load categories');
        setCatLoading(false);
      });
  }, []);

  useEffect(() => {
    setAllPostsLoading(true);
    fetch('https://blog-backend.ntgen1.in/api/explore/posts/')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch posts');
        return res.json();
      })
      .then(data => {
        setAllPosts(data.results ? data.results : data);
        setAllPostsLoading(false);
      })
      .catch(err => {
        setAllPostsError('Could not load posts');
        setAllPostsLoading(false);
      });
  }, []);

  // Initialize like state when posts are loaded
  useEffect(() => {
    if (allPosts.length > 0) {
      // Initialize like state from posts data
      const initialLikeState: Record<string, { liked: boolean; likes: number }> = {};
      allPosts.forEach(post => {
        initialLikeState[post.id] = {
          liked: post.is_liked || false, // Use the is_liked field from API
          likes: post.likes || 0
        };
      });
      setLikeState(initialLikeState);
    }
  }, [allPosts]);

  // Filter and sort posts
  const filteredPosts = allPosts
    .filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'latest':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case 'popular':
          return Number(b.likes) - Number(a.likes);
        case 'views':
          return b.views - a.views;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-black">
      {/* Header with Logo */}
      <header className="relative z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent hover:from-green-300 hover:to-emerald-400 transition-all duration-300">
            NTGEN1 Blogs
          </Link>
          <div className="flex items-center space-x-6">
            <Link href="/" className="text-gray-300 hover:text-green-400 transition-colors">
              Home
            </Link>
            <Link href="/explore" className="text-green-400 font-medium">
              Explore
            </Link>
          </div>
        </div>
      </header>

      {/* Header */}
      <div className="relative z-10 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
              Explore Posts
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover amazing content from our community of writers and developers
            </p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-6">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search posts, authors, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-full py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <div className="flex justify-center items-center gap-4">
              <FiFilter className="text-gray-400 w-4 h-4" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500"
              >
                <option value="latest">Latest</option>
                <option value="popular">Most Popular</option>
                <option value="views">Most Viewed</option>
              </select>
            </div>
          </motion.div>

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-8"
          >
            <p className="text-gray-400">
              Found {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
              {searchQuery && ` for "${searchQuery}"`}
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="relative z-10 px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative"
                >
                  <Link href={`/explore/${post.id}`} className="block group">
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-700 cursor-pointer">
                      {/* Featured Badge */}
                      {post.featured && (
                        <div className="absolute top-4 left-4 z-10">
                          <span className="px-3 py-1 bg-green-600 text-white text-xs font-medium rounded-full">
                            Featured
                          </span>
                        </div>
                      )}

                      {/* Post Image */}
                      <div className="h-48 bg-gradient-to-br from-green-500 to-emerald-600 group-hover:scale-105 transition-transform duration-300 relative">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                      </div>

                      {/* Post Content */}
                      <div className="p-6">
                        {/* Category and Read Time */}
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-3 py-1 bg-green-900/50 text-green-300 text-sm rounded-full font-medium border border-green-700">
                            {post.category}
                          </span>
                          <div className="flex items-center gap-1 text-gray-400 text-sm">
                            <FiClock className="w-3 h-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold mb-3 text-white group-hover:text-green-400 transition-colors line-clamp-2">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-gray-300 mb-4 line-clamp-3 text-sm">
                          {post.excerpt}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {(post.tags || []).slice(0, 2).map((tag: string, tagIndex: number) => (
                            <span
                              key={tagIndex}
                              className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-md flex items-center gap-1"
                            >
                              <FiTag className="w-3 h-3" />
                              {tag}
                            </span>
                          ))}
                          {post.tags.length > 2 && (
                            <span className="px-2 py-1 bg-gray-700/50 text-gray-400 text-xs rounded-md">
                              +{post.tags.length - 2} more
                            </span>
                          )}
                        </div>

                        {/* Stats and Author */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <div className="flex items-center gap-1">
                              <FiEye className="w-4 h-4" />
                              <span>{post.views}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <FiUser className="w-4 h-4" />
                            <span>{post.author}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                  {/* Like button (visually attached, animates with card) */}
                  <button
                    className="absolute top-4 right-4 z-10 flex items-center gap-1 text-gray-400 hover:text-green-400 transition-colors bg-gray-900/80 rounded-full px-3 py-1 shadow-lg border border-gray-700"
                    onClick={e => {
                      e.preventDefault();
                      e.stopPropagation();
                      
                      // Call API to toggle like
                      fetch(`https://blog-backend.ntgen1.in/api/posts/${post.id}/like/`, {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                        },
                      })
                      .then(res => res.json())
                      .then(data => {
                        // Update like state based on API response
                        setLikeState((state: Record<string, { liked: boolean; likes: number }>) => ({
                          ...state,
                          [post.id]: {
                            liked: data.liked,
                            likes: data.likes_count,
                          },
                        }));
                      })
                      .catch(err => {
                        console.error('Error toggling like:', err);
                      });
                    }}
                    aria-label={likeState[post.id]?.liked ? 'Unlike post' : 'Like post'}
                  >
                    <motion.span
                      animate={{ scale: likeState[post.id]?.liked ? 1.2 : 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 10 }}
                    >
                      {likeState[post.id]?.liked ? (
                        <AiFillHeart className="text-green-400" />
                      ) : (
                        <FiHeart />
                      )}
                    </motion.span>
                    <span className={likeState[post.id]?.liked ? 'text-green-400 font-semibold' : ''}>{likeState[post.id]?.likes}</span>
                  </button>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-gray-400 mb-4">
                <FiSearch className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-2xl font-bold mb-2">No posts found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
} 