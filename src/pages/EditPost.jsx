import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  DocumentTextIcon, 
  PencilIcon, 
  EyeIcon,
  ArrowLeftIcon,
  TrashIcon
} from "@heroicons/react/24/outline";
import api from "../utils/api.js";
import toast from "react-hot-toast";

export default function EditPost() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingPost, setLoadingPost] = useState(true);
  const [preview, setPreview] = useState(false);
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadPost() {
      try {
        const res = await api.get(`/posts/${id}`);
        setPost(res.data);
        setTitle(res.data.title);
        setBody(res.data.body);
      } catch (err) {
        toast.error("Failed to load post");
        navigate("/");
      } finally {
        setLoadingPost(false);
      }
    }
    loadPost();
  }, [id, navigate]);

  async function submit(e) {
    e.preventDefault();
    
    if (!title.trim() || !body.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Updating post...");
    
    try {
      await api.put(`/posts/${id}`, { title: title.trim(), body: body.trim() });
      toast.success("Post updated successfully!", { id: toastId });
      navigate(`/posts/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update post", { id: toastId });
    } finally {
      setLoading(false);
    }
  }

  async function deletePost() {
    if (!window.confirm("Are you sure you want to delete this post? This action cannot be undone.")) {
      return;
    }

    const toastId = toast.loading("Deleting post...");
    try {
      await api.delete(`/posts/${id}`);
      toast.success("Post deleted successfully!", { id: toastId });
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete post", { id: toastId });
    }
  }

  if (loadingPost) {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-64 rounded-xl bg-slate-200 dark:bg-slate-800"></div>
          <div className="rounded-2xl border border-slate-200/60 bg-white/80 p-8 dark:border-slate-800/60 dark:bg-slate-900/80">
            <div className="space-y-4">
              <div className="h-12 w-full rounded-xl bg-slate-200 dark:bg-slate-800"></div>
              <div className="h-96 w-full rounded-xl bg-slate-200 dark:bg-slate-800"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const wordCount = body.trim().split(/\s+/).filter(word => word.length > 0).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mx-auto max-w-4xl"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/posts/${id}`)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm font-medium backdrop-blur-sm hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:hover:bg-slate-800"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Back to Post
            </motion.button>
            
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                <PencilIcon className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Edit Post
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Make changes to your post
                </p>
              </div>
            </div>
          </div>

          {/* Delete Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={deletePost}
            className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
          >
            <TrashIcon className="h-4 w-4" />
            Delete
          </motion.button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Editor */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-slate-200/60 bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/80"
          >
            {!preview ? (
              <form onSubmit={submit} className="space-y-6">
                {/* Title Input */}
                <div>
                  <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <DocumentTextIcon className="h-4 w-4" />
                    Post Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter an engaging title..."
                    className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-lg font-medium backdrop-blur-sm placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/50 dark:focus:border-indigo-400"
                    maxLength={100}
                    required
                  />
                  <div className="mt-1 text-right text-xs text-slate-500">
                    {title.length}/100 characters
                  </div>
                </div>

                {/* Content Input */}
                <div>
                  <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <PencilIcon className="h-4 w-4" />
                    Content
                  </label>
                  <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Write your post content here..."
                    className="min-h-[400px] w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 leading-relaxed backdrop-blur-sm placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/50 dark:focus:border-indigo-400 resize-none"
                    required
                  />
                  <div className="mt-2 flex justify-between text-xs text-slate-500">
                    <span>{wordCount} words • {readTime} min read</span>
                    <span>{body.length} characters</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 py-3 font-semibold text-white shadow-lg hover:from-amber-600 hover:to-orange-700 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                        Updating...
                      </div>
                    ) : (
                      "Update Post"
                    )}
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setPreview(!preview)}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-6 py-3 font-medium backdrop-blur-sm hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:hover:bg-slate-800"
                  >
                    <EyeIcon className="h-4 w-4" />
                    Preview
                  </motion.button>
                </div>
              </form>
            ) : (
              /* Preview Mode */
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Preview</h2>
                  <button
                    onClick={() => setPreview(false)}
                    className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                  >
                    ← Back to Edit
                  </button>
                </div>
                
                <div className="prose prose-slate max-w-none dark:prose-invert">
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                    {title || "Untitled Post"}
                  </h1>
                  <div className="mt-2 text-sm text-slate-500">
                    Updated {new Date().toLocaleDateString()} • {readTime} min read
                  </div>
                  <div className="mt-6 whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-relaxed">
                    {body || "No content yet..."}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Post Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-slate-200/60 bg-white/80 p-6 backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/80"
          >
            <h3 className="mb-4 font-semibold text-slate-900 dark:text-slate-100">
              📝 Post Info
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Created:</span>
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {new Date(post?.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Updated:</span>
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {new Date(post?.updatedAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Likes:</span>
                <span className="font-medium text-slate-900 dark:text-slate-100">{post?.likes || 0}</span>
              </div>
            </div>
          </motion.div>

          {/* Current Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-slate-200/60 bg-white/80 p-6 backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/80"
          >
            <h3 className="mb-4 font-semibold text-slate-900 dark:text-slate-100">
              📊 Current Stats
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Words:</span>
                <span className="font-medium text-slate-900 dark:text-slate-100">{wordCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Characters:</span>
                <span className="font-medium text-slate-900 dark:text-slate-100">{body.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Read time:</span>
                <span className="font-medium text-slate-900 dark:text-slate-100">{readTime} min</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
