'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiHeart, FiEye, FiClock, FiUser, FiTag, FiArrowLeft, FiMessageCircle, FiShare2, FiTwitter, FiFacebook, FiLinkedin, FiCopy, FiCheck } from 'react-icons/fi';
import { AiFillHeart } from 'react-icons/ai';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

// Add Google OAuth configuration
const GOOGLE_CLIENT_ID = '156236540286-2p8qmtsq7176533hsjson7jjge51nl0j.apps.googleusercontent.com';
const GOOGLE_REDIRECT_URI = 'http://localhost:8000/auth/social/google/login/callback/';

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  readTime: string;
  views: number;
  category: string;
  tags: string[];
  is_liked?: boolean;
  likes?: number;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CommentNodeType = any;

type CommentNodeProps = {
  node: CommentNodeType;
  depth: number;
  replyingTo: number | null;
  setReplyingTo: (id: number | null) => void;
  replyDrafts: Record<number, string>;
  setReplyDrafts: React.Dispatch<React.SetStateAction<Record<number, string>>>;
  handleReply: (parentId: number) => void;
  handleToggleLike: (id: number) => void;
  replyLoading: boolean;
  replyError: string;
};

function CommentNode({
  node,
  depth,
  replyingTo,
  setReplyingTo,
  replyDrafts,
  setReplyDrafts,
  handleReply,
  handleToggleLike,
  replyLoading,
  replyError,
}: CommentNodeProps) {
  const [visibleReplies, setVisibleReplies] = useState<number>(0);
  const totalReplies = Array.isArray(node.replies) ? node.replies.length : 0;
  const hiddenCount = Math.max(0, totalReplies - visibleReplies);

  return (
    <div className={depth === 0 ? "bg-gray-800/60 border border-gray-700 rounded-lg p-4" : "bg-gray-900/60 border border-gray-800 rounded-lg p-3"}>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-green-400 font-semibold">{node.user}</span>
        <span className="text-gray-500 text-xs">{node.time_ago}</span>
      </div>
      <div className="text-gray-200 mb-2">{node.content}</div>
      <div className="flex items-center gap-3 mb-2">
        <button
          className="flex items-center gap-1 text-gray-400 hover:text-green-400 transition-colors"
          onClick={() => handleToggleLike(node.id)}
          aria-label={node.is_liked ? 'Unlike comment' : 'Like comment'}
        >
          <motion.span
            animate={{ scale: node.is_liked ? 1.2 : 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 10 }}
          >
            {node.is_liked ? (
              <AiFillHeart className="text-green-400" />
            ) : (
              <FiHeart />
            )}
          </motion.span>
          <span className={node.is_liked ? 'text-green-400 font-semibold' : ''}>{node.likes || 0}</span>
        </button>
        <button
          className="text-sm text-gray-400 hover:text-green-400 transition-colors"
          onClick={() => setReplyingTo(replyingTo === node.id ? null : node.id)}
        >
          Reply
        </button>
      </div>

      {totalReplies > 0 && (
        <div className="pl-4 border-l border-green-900 space-y-3 mt-2">
          {hiddenCount > 0 && (
            <button
              className="text-sm text-gray-400 hover:text-green-400 transition-colors"
              onClick={() => setVisibleReplies(v => Math.min(v + 2, totalReplies))}
            >
              {`View ${hiddenCount >= 2 ? Math.min(2, hiddenCount) : 1} more ${hiddenCount === 1 ? 'reply' : 'replies'}`}
            </button>
          )}
          {visibleReplies > 0 && (
            <button
              className="text-xs text-gray-500 hover:text-green-400 transition-colors"
              onClick={() => setVisibleReplies(0)}
            >
              Hide replies
            </button>
          )}
          {(node.replies || []).slice(0, visibleReplies).map((child: CommentNodeType) => (
            <CommentNode
              key={child.id}
              node={child}
              depth={depth + 1}
              replyingTo={replyingTo}
              setReplyingTo={setReplyingTo}
              replyDrafts={replyDrafts}
              setReplyDrafts={setReplyDrafts}
              handleReply={handleReply}
              handleToggleLike={handleToggleLike}
              replyLoading={replyLoading}
              replyError={replyError}
            />
          ))}
        </div>
      )}

      {replyingTo === node.id && (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          onSubmit={e => {
            e.preventDefault();
            handleReply(node.id);
          }}
          className="mt-3 flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            className="flex-1 bg-gray-900 border border-gray-800 rounded-lg py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-500"
            placeholder="Write a reply..."
            value={replyDrafts[node.id] || ''}
            onChange={e => setReplyDrafts(prev => ({ ...prev, [node.id]: e.target.value }))}
            disabled={replyLoading}
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-60"
            disabled={replyLoading}
          >
            {replyLoading ? 'Replying...' : 'Reply'}
          </button>
          {replyError && <div className="text-red-400 text-sm mt-2">{replyError}</div>}
        </motion.form>
      )}
    </div>
  );
}

export default function BlogPostPage() {
  const params = useParams();
  const id = Number(params.id);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Comment state
  const [comments, setComments] = useState<any[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [commentsError, setCommentsError] = useState("");
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<number, string>>({});
  const [replyError, setReplyError] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);

  // Share state
  const [copied, setCopied] = useState(false);
  // Blog like state
  const [blogLiked, setBlogLiked] = useState(false);
  const [blogLikes, setBlogLikes] = useState(0);

  const [currentUrl, setCurrentUrl] = useState('');

  // Add login modal state
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
    }
  }, []);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`https://blog-backend.ntgen1.in/api/explore/posts/${id}/`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch post");
        return res.json();
      })
      .then(data => {
        setPost(data);
        setLoading(false);
        if (data) {
          setBlogLiked(data.is_liked || false);
          setBlogLikes(data.likes || 0);
        }
      })
      .catch(err => {
        setError("Could not load post");
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!id) return;
    setCommentsLoading(true);
    fetch(`https://blog-backend.ntgen1.in/api/comments/?post=${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch comments");
        return res.json();
      })
      .then(data => {
        setComments(data.results ? data.results : data);
        setCommentsLoading(false);
      })
      .catch(err => {
        setCommentsError("Could not load comments");
        setCommentsLoading(false);
      });
  }, [id]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) {
      setCommentError('Comment cannot be empty');
      return;
    }

    setCommentError('');

    // Call API to save comment
    fetch('https://blog-backend.ntgen1.in/api/manage-comments/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({
        post: id,
        content: commentText.trim()
      }),
    })
      .then(res => {
        if (res.status === 401) {
          // User is not authenticated, show login modal
          setShowLoginModal(true);
          throw new Error('Authentication required');
        }
        if (!res.ok) throw new Error('Failed to save comment');
        return res.json();
      })
      .then(newComment => {
        // Add the new comment to the comments list
        setComments(prevComments => [newComment, ...prevComments]);
        setCommentText('');
      })
      .catch(err => {
        if (err.message !== 'Authentication required') {
          setCommentError('Failed to save comment. Please try again.');
          console.error('Error saving comment:', err);
        }
      });
  };

  const handleReply = (parentId: number) => {
    const draft = (replyDrafts[parentId] || '').trim();
    if (!draft) {
      setReplyError('Reply cannot be empty.');
      return;
    }
    setReplyError('');
    setReplyLoading(true);

    fetch('https://blog-backend.ntgen1.in/api/manage-comments/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({
        post: id,
        content: draft,
        parent: parentId
      }),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to save reply');
        return res.json();
      })
      .then(newReply => {
        // Insert reply anywhere in the nested tree
        const insertReply = (nodes: any[]): any[] => {
          return nodes.map(node => {
            if (node.id === parentId) {
              const nextReplies = [...(node.replies || []), newReply];
              return { ...node, replies: nextReplies };
            }
            if (node.replies && node.replies.length) {
              return { ...node, replies: insertReply(node.replies) };
            }
            return node;
          });
        };
        setComments(prev => insertReply(prev));
        setReplyDrafts(prev => ({ ...prev, [parentId]: '' }));
        setReplyLoading(false);
        setReplyingTo(null);
      })
      .catch(err => {
        setReplyError('Failed to save reply. Please try again.');
        setReplyLoading(false);
      });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Like handler (works for any depth)
  const handleToggleLike = (targetId: number) => {
    fetch(`https://blog-backend.ntgen1.in/api/comments/${targetId}/like/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      }
    })
      .then(res => res.json())
      .then(data => {
        const updateNode = (nodes: any[]): any[] =>
          nodes.map(node => {
            if (node.id === targetId) {
              return { ...node, is_liked: data.is_liked, likes: data.likes_count };
            }
            if (node.replies && node.replies.length) {
              return { ...node, replies: updateNode(node.replies) };
            }
            return node;
          });
        setComments(prev => updateNode(prev));
      });
  };

  // (moved CommentNode above component to avoid input blur on re-render)

  // Update the Google OAuth function
  const handleOAuthBackend = async (provider: string, credential: string) => {
    try {
      const response = await fetch('https://blog-backend.ntgen1.in/api/auth/oauth/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          provider,
          token: credential
        }),
      });

      if (response.ok) {
        const data = await response.json();
        // Store the token
        localStorage.setItem('auth_token', data.access);
        setShowLoginModal(false);
        // Retry the comment submission
        handleAddComment(new Event('submit') as any);
      } else {
        console.error('Google auth failed');
      }
    } catch (error) {
      console.error('Error with Google auth:', error);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-green-900 to-black">
        <h2 className="text-3xl font-bold text-white mb-4">Post Not Found</h2>
        <Link href="/explore" className="text-green-400 hover:underline">Back to Explore</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-black px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <Link href="/explore" className="flex items-center text-green-400 hover:underline mb-8">
          <FiArrowLeft className="mr-2" /> Back to Explore
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
            {post.title}
          </h1>
          <div className="flex flex-wrap gap-4 items-center text-gray-400 text-sm mb-4">
            <span className="flex items-center gap-1"><FiUser /> {post.author}</span>
            <span className="flex items-center gap-1"><FiClock /> {post.readTime}</span>
            <span className="flex items-center gap-1"><FiEye /> {post.views}</span>
            <button
              className="flex items-center gap-1 text-gray-400 hover:text-green-400 transition-colors"
              onClick={() => {
                fetch(`https://blog-backend.ntgen1.in/api/posts/${id}/like/`, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                })
                  .then(res => res.json())
                  .then(data => {
                    setBlogLiked(data.liked);
                    setBlogLikes(data.likes_count);
                  })
                  .catch(err => {
                    console.error('Error toggling like:', err);
                  });
              }}
              aria-label={blogLiked ? 'Unlike post' : 'Like post'}
            >
              <motion.span
                animate={{ scale: blogLiked ? 1.2 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 10 }}
              >
                {blogLiked ? (
                  <AiFillHeart className="text-green-400" />
                ) : (
                  <FiHeart />
                )}
              </motion.span>
              <span className={blogLiked ? 'text-green-400 font-semibold' : ''}>{blogLikes}</span>
            </button>
            <span className="px-3 py-1 bg-green-900/50 text-green-300 rounded-full font-medium border border-green-700">
              {post.category}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag, i) => (
              <span key={i} className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-md flex items-center gap-1">
                <FiTag className="w-3 h-3" /> {tag}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-invert prose-green max-w-none text-gray-200 mb-12"
        >
          {post && (
            <div
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          )}
        </motion.div>

        {/* Share Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-2">
            <FiShare2 className="text-green-400" />
            <span className="text-gray-300 font-semibold">Share this post:</span>
            <button onClick={handleCopyLink} className="flex items-center gap-1 text-gray-400 hover:text-green-400 transition-colors text-sm">
              {copied ? <FiCheck className="text-green-400" /> : <FiCopy />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
            {currentUrl && (
              <>
                <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors text-xl">
                  <FiTwitter />
                </a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors text-xl">
                  <FiFacebook />
                </a>
                <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors text-xl">
                  <FiLinkedin />
                </a>
              </>
            )}
          </div>
        </motion.div>

        {/* Comments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FiMessageCircle className="text-green-400" /> Comments ({comments.length})
          </h2>
          <form onSubmit={handleAddComment} className="mb-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-green-500"
                placeholder="Add a comment..."
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                disabled={commentLoading}
              />
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-60"
                disabled={commentLoading}
              >
                {commentLoading ? 'Posting...' : 'Post'}
              </button>
            </div>
            {commentError && <div className="text-red-400 text-sm mt-2">{commentError}</div>}
          </form>
          {commentsLoading ? (
            <div className="text-center text-green-300 py-4">Loading comments...</div>
          ) : commentsError ? (
            <div className="text-center text-red-400 py-4">{commentsError}</div>
          ) : (
            <div className="space-y-6">
              {comments.map((node) => (
                <CommentNode
                  key={node.id}
                  node={node}
                  depth={0}
                  replyingTo={replyingTo}
                  setReplyingTo={setReplyingTo}
                  replyDrafts={replyDrafts}
                  setReplyDrafts={setReplyDrafts}
                  handleReply={handleReply}
                  handleToggleLike={handleToggleLike}
                  replyLoading={replyLoading}
                  replyError={replyError}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl shadow-2xl p-8 w-full max-w-md relative text-white">
            <button
              className="absolute top-3 right-3 text-white/60 hover:text-white text-2xl font-bold"
              onClick={() => setShowLoginModal(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold mb-4">Login Required</h3>
            <p className="text-white/80 mb-6">Please login to add a comment.</p>
            <GoogleOAuthProvider clientId="156236540286-2p8qmtsq7176533hsjson7jjge51nl0j.apps.googleusercontent.com">
              <GoogleLogin
                onSuccess={async (credentialResponse) => {
                  if (credentialResponse.credential) {
                    await handleOAuthBackend('google', credentialResponse.credential);
                  }
                }}
                onError={() => alert('Google Login Failed')}
                width="100%"
                size="large"
                theme="filled_black"
                shape="pill"
              />
            </GoogleOAuthProvider>
          </div>
        </div>
      )}
    </div>
  );
} 