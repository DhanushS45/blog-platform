import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  DocumentTextIcon, 
  PencilIcon, 
  PhotoIcon,
  EyeIcon,
  ArrowLeftIcon
} from "@heroicons/react/24/outline";
import api from "../utils/api.js";
import toast from "react-hot-toast";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    
    if (!title.trim() || !body.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    if (title.length < 3) {
      toast.error("Title must be at least 3 characters long");
      return;
    }

    if (body.length < 10) {
      toast.error("Content must be at least 10 characters long");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Publishing your post...");
    
    try {
      const res = await api.post("/posts", { title: title.trim(), body: body.trim() });
      toast.success("Post published successfully!", { id: toastId });
      navigate(`/posts/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create post", { id: toastId });
    } finally {
      setLoading(false);
    }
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
        <div className="flex items-center gap-4 mb-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm font-medium backdrop-blur-sm hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:hover:bg-slate-800"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back
          </motion.button>
          
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
              <PencilIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Create New Post
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Share your thoughts with the world
              </p>
            </div>
          </div>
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
                    placeholder="Write your post content here... You can use markdown formatting."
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
                    className="flex-1 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 py-3 font-semibold text-white shadow-lg hover:from-indigo-600 hover:to-purple-700 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                        Publishing...
                      </div>
                    ) : (
                      "Publish Post"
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
                    {new Date().toLocaleDateString()} • {readTime} min read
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
          {/* Writing Tips */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-slate-200/60 bg-white/80 p-6 backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/80"
          >
            <h3 className="mb-4 font-semibold text-slate-900 dark:text-slate-100">
              ✨ Writing Tips
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>• Start with a compelling title</li>
              <li>• Use clear, concise paragraphs</li>
              <li>• Include examples and stories</li>
              <li>• End with a strong conclusion</li>
            </ul>
          </motion.div>

          {/* Post Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-slate-200/60 bg-white/80 p-6 backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/80"
          >
            <h3 className="mb-4 font-semibold text-slate-900 dark:text-slate-100">
              📊 Post Stats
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
