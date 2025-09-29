import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  CalendarIcon, 
  UserIcon, 
  HeartIcon, 
  ChatBubbleLeftIcon,
  ArrowTopRightOnSquareIcon,
  ClockIcon
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";

export default function PostCard({ post, index = 0 }) {
  const truncateText = (text, limit = 150) => 
    text.length > limit ? text.substring(0, limit) + "..." : text;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/80 backdrop-blur-md hover:border-indigo-200/80 hover:shadow-2xl hover:shadow-indigo-500/10 dark:border-slate-800/60 dark:bg-slate-900/80 dark:hover:border-indigo-800/80 transition-all duration-300"
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <div className="relative p-6">
        {/* Author & Date Header */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-medium text-white shadow-lg">
            {post.author?.name?.[0]?.toUpperCase() || "A"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
              <UserIcon className="h-4 w-4 text-slate-500" />
              <span className="truncate">{post.author?.name || "Anonymous"}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ClockIcon className="h-3.5 w-3.5" />
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <Link to={`/posts/${post._id}`} className="block group/title">
          <h3 className="mb-3 text-xl font-bold leading-tight text-slate-900 group-hover/title:text-indigo-600 dark:text-slate-100 dark:group-hover/title:text-indigo-400 transition-colors duration-200 line-clamp-2">
            {post.title}
          </h3>
        </Link>

        {/* Content Preview */}
        <p className="mb-4 text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-3">
          {truncateText(post.body)}
        </p>

        {/* Tags (if you add them later) */}
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300">
            Article
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <motion.div 
              className="flex items-center gap-1"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {post.likes > 0 ? (
                <HeartSolid className="h-4 w-4 text-red-500" />
              ) : (
                <HeartIcon className="h-4 w-4" />
              )}
              <span className="font-medium">{post.likes || 0}</span>
            </motion.div>
            <div className="flex items-center gap-1">
              <ChatBubbleLeftIcon className="h-4 w-4" />
              <span>Comments</span>
            </div>
          </div>
          
          <Link 
            to={`/posts/${post._id}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors group/link"
          >
            <span>Read more</span>
            <ArrowTopRightOnSquareIcon className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Reading time estimate */}
      <div className="absolute top-4 right-4 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-600 backdrop-blur-sm dark:bg-slate-800/90 dark:text-slate-400">
        {Math.max(1, Math.ceil(post.body.split(' ').length / 200))} min read
      </div>
    </motion.article>
  );
}
