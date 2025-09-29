import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MagnifyingGlassIcon, FunnelIcon } from "@heroicons/react/24/outline";
import api from "../utils/api.js";
import PostCard from "../components/PostCard.jsx";

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-slate-200/60 bg-white/70 p-6 backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/70">
      <div className="animate-pulse">
        <div className="mb-4 h-6 w-3/4 rounded-lg bg-slate-300 dark:bg-slate-700"></div>
        <div className="mb-2 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800"></div>
        <div className="mb-4 space-y-2">
          <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-800"></div>
        </div>
        <div className="flex justify-between">
          <div className="h-4 w-20 rounded bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-4 w-16 rounded bg-slate-200 dark:bg-slate-800"></div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState({ items: [], page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  async function load(page = 1) {
    setLoading(true);
    try {
      const res = await api.get("/posts", { params: { page, limit: 12, search: q } });
      setData(res.data);
    } catch (error) {
      console.error("Failed to load posts:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(1); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load(1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <div className="text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent sm:text-5xl"
        >
          Discover Amazing Stories
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-600 dark:text-slate-400"
        >
          Explore thought-provoking articles and join the conversation
        </motion.p>
      </div>

      {/* Search and Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mx-auto max-w-2xl"
      >
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search posts..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white/80 py-3 pl-10 pr-4 backdrop-blur-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900/80 dark:focus:border-indigo-400"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 font-medium text-white shadow-lg hover:from-indigo-600 hover:to-purple-700 hover:shadow-xl"
          >
            Search
          </motion.button>
        </form>
      </motion.div>

      {/* Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {loading ? "Loading..." : `${data.total} posts found`}
        </p>
      </motion.div>

      {/* Posts Grid */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {data.items.map((post, index) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <PostCard post={post} />
              </motion.div>
            ))}
          </motion.div>

          {/* Pagination */}
          {data.pages > 1 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={data.page <= 1}
                onClick={() => load(data.page - 1)}
                className="rounded-lg bg-white/80 px-4 py-2 font-medium shadow-sm backdrop-blur-sm hover:bg-white disabled:opacity-50 dark:bg-slate-800/80 dark:hover:bg-slate-800"
              >
                Previous
              </motion.button>
              
              <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                Page {data.page} of {data.pages}
              </span>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={data.page >= data.pages}
                onClick={() => load(data.page + 1)}
                className="rounded-lg bg-white/80 px-4 py-2 font-medium shadow-sm backdrop-blur-sm hover:bg-white disabled:opacity-50 dark:bg-slate-800/80 dark:hover:bg-slate-800"
              >
                Next
              </motion.button>
            </motion.div>
          )}
        </>
      )}

      {/* Empty State */}
      {!loading && data.items.length === 0 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-16 text-center"
        >
          <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <MagnifyingGlassIcon className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">No posts found</h3>
          <p className="text-slate-500 dark:text-slate-400">Try adjusting your search terms</p>
        </motion.div>
      )}
    </motion.div>
  );
}
