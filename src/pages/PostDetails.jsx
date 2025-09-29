import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  HeartIcon, 
  ChatBubbleLeftIcon,
  UserIcon,
  CalendarIcon,
  ClockIcon,
  PencilIcon,
  TrashIcon,
  ArrowLeftIcon,
  PaperAirplaneIcon,
  EllipsisVerticalIcon
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { Menu } from "@headlessui/react";
import api from "../utils/api.js";
import { useAuth } from "../state/AuthContext.jsx";
import toast from "react-hot-toast";

export default function PostDetails() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);
  const [liked, setLiked] = useState(false);
  const navigate = useNavigate();

  async function load() {
    try {
      const [postRes, commentsRes] = await Promise.all([
        api.get(`/posts/${id}`),
        api.get(`/comments/${id}`)
      ]);
      setPost(postRes.data);
      setComments(commentsRes.data);
    } catch (err) {
      toast.error("Failed to load post");
      navigate("/");
    } finally {
      setLoading(false);
    }
  }

  async function addComment(e) {
    e.preventDefault();
    if (!content.trim()) {
      toast.error("Please enter a comment");
      return;
    }

    setSubmittingComment(true);
    try {
      const res = await api.post("/comments", { postId: id, content: content.trim() });
      setComments([{ ...res.data, author: { name: user.name } }, ...comments]);
      setContent("");
      toast.success("Comment added!");
    } catch (err) {
      toast.error("Failed to add comment");
    } finally {
      setSubmittingComment(false);
    }
  }

  async function likePost() {
    if (!isAuthenticated) {
      toast.error("Please login to like posts");
      return;
    }
    
    try {
      const res = await api.post(`/posts/${id}/like`);
      setPost(res.data);
      setLiked(true);
      toast.success("Post liked!");
    } catch (err) {
      toast.error("Failed to like post");
    }
  }

  async function deletePost() {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    
    try {
      await api.delete(`/posts/${id}`);
      toast.success("Post deleted successfully!");
      navigate("/");
    } catch (err) {
      toast.error("Failed to delete post");
    }
  }

  useEffect(() => { load(); }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl animate-pulse">
        <div className="mb-8 space-y-4">
          <div className="h-8 w-32 rounded bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-12 w-3/4 rounded bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800"></div>
        </div>
        <div className="h-96 rounded-2xl bg-slate-200 dark:bg-slate-800"></div>
      </div>
    );
  }

  if (!post) return null;

  const canEdit = isAuthenticated && (user.id === post.author?._id || user.role === "admin");
  const readTime = Math.max(1, Math.ceil(post.body.split(' ').length / 200));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mx-auto max-w-4xl"
    >
      {/* Back Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/")}
        className="mb-6 flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm font-medium backdrop-blur-sm hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:hover:bg-slate-800"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to Posts
      </motion.button>

      {/* Article Header */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 rounded-2xl border border-slate-200/60 bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/80"
      >
        {/* Title and Actions */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <h1 className="text-3xl font-bold leading-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            {post.title}
          </h1>
          
          {canEdit && (
            <Menu as="div" className="relative flex-shrink-0">
              <Menu.Button className="rounded-lg border border-slate-200 bg-white/50 p-2 backdrop-blur-sm hover:bg-white dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-slate-800">
                <EllipsisVerticalIcon className="h-5 w-5" />
              </Menu.Button>
              
              <Menu.Items className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white/95 p-2 shadow-xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/95">
                <Menu.Item>
                  {({ active }) => (
                    <Link 
                      to={`/edit/${post._id}`}
                      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                        active ? 'bg-slate-100 dark:bg-slate-700' : ''
                      }`}
                    >
                      <PencilIcon className="h-4 w-4" />
                      Edit Post
                    </Link>
                  )}
                </Menu.Item>
                <Menu.Item>
                  {({ active }) => (
                    <button 
                      onClick={deletePost}
                      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 dark:text-red-400 ${
                        active ? 'bg-red-50 dark:bg-red-900/20' : ''
                      }`}
                    >
                      <TrashIcon className="h-4 w-4" />
                      Delete Post
                    </button>
                  )}
                </Menu.Item>
              </Menu.Items>
            </Menu>
          )}
        </div>

        {/* Author Info */}
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-lg font-semibold text-white">
            {post.author?.name?.[0]?.toUpperCase() || "A"}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
              <UserIcon className="h-5 w-5 text-slate-500" />
              {post.author?.name || "Anonymous"}
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <CalendarIcon className="h-4 w-4" />
                {new Date(post.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center gap-1">
                <ClockIcon className="h-4 w-4" />
                {readTime} min read
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-slate max-w-none prose-lg dark:prose-invert">
          <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-relaxed">
            {post.body}
          </div>
        </div>

        {/* Engagement Bar */}
        <div className="mt-8 flex items-center gap-6 border-t border-slate-200 pt-6 dark:border-slate-800">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={likePost}
            disabled={!isAuthenticated}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white/50 px-4 py-2 backdrop-blur-sm hover:bg-white disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-slate-800"
          >
            {liked || post.likes > 0 ? (
              <HeartSolid className="h-5 w-5 text-red-500" />
            ) : (
              <HeartIcon className="h-5 w-5" />
            )}
            <span className="font-medium">{post.likes}</span>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {post.likes === 1 ? 'Like' : 'Likes'}
            </span>
          </motion.button>

          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <ChatBubbleLeftIcon className="h-5 w-5" />
            <span className="font-medium">{comments.length}</span>
            <span className="text-sm">{comments.length === 1 ? 'Comment' : 'Comments'}</span>
          </div>
        </div>
      </motion.article>

      {/* Comments Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Comments ({comments.length})
        </h2>

        {/* Add Comment Form */}
        {isAuthenticated ? (
          <div className="rounded-2xl border border-slate-200/60 bg-white/80 p-6 backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/80">
            <form onSubmit={addComment} className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-semibold text-white">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div className="flex-1">
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Add a thoughtful comment..."
                    className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 backdrop-blur-sm placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/50 dark:focus:border-indigo-400 resize-none"
                    rows="3"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submittingComment || !content.trim()}
                  className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submittingComment ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                  ) : (
                    <PaperAirplaneIcon className="h-4 w-4" />
                  )}
                  {submittingComment ? "Posting..." : "Post Comment"}
                </motion.button>
              </div>
            </form>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200/60 bg-white/80 p-6 text-center backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/80">
            <p className="mb-4 text-slate-600 dark:text-slate-400">
              Please log in to leave a comment
            </p>
            <Link 
              to="/login" 
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg hover:from-indigo-600 hover:to-purple-700"
            >
              Login to Comment
            </Link>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          <AnimatePresence>
            {comments.map((comment, index) => (
              <motion.div
                key={comment._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-slate-200/60 bg-white/60 p-6 backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/60"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-500 to-slate-600 text-sm font-semibold text-white">
                    {comment.author?.name?.[0]?.toUpperCase() || "A"}
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {comment.author?.name || "Anonymous"}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {comments.length === 0 && (
            <div className="py-12 text-center">
              <ChatBubbleLeftIcon className="mx-auto mb-4 h-12 w-12 text-slate-400" />
              <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
                No comments yet
              </h3>
              <p className="text-slate-500 dark:text-slate-400">
                Be the first to share your thoughts!
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
