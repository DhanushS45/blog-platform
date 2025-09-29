import { motion } from "framer-motion";
import { HeartIcon } from "@heroicons/react/24/solid";

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="border-t border-slate-200/60 bg-white/50 backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-950/50"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            Made with <HeartIcon className="h-4 w-4 text-red-500" /> using React + Vite
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
            © 2025 BlogHub. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
