import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { 
  Bars3Icon, 
  PlusIcon, 
  UserCircleIcon,
  HomeIcon,
  DocumentTextIcon,
  ArrowRightOnRectangleIcon,
  UserIcon
} from "@heroicons/react/24/outline";
import { useAuth } from "../state/AuthContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { motion } from "framer-motion";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-950/80"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg">
              <DocumentTextIcon className="h-6 w-6" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                BlogHub
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Modern Blogging</p>
            </div>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          <Link 
            to="/" 
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive('/') 
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300' 
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
            }`}
          >
            <HomeIcon className="h-4 w-4" />
            Home
          </Link>
          
          {isAuthenticated && (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                to="/new" 
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg hover:from-indigo-600 hover:to-purple-700 hover:shadow-xl transition-all"
              >
                <PlusIcon className="h-4 w-4" />
                New Post
              </Link>
            </motion.div>
          )}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          {isAuthenticated ? (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white/50 px-3 py-2 text-sm font-medium shadow-sm hover:bg-white/80 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-slate-800/80">
                <UserCircleIcon className="h-5 w-5" />
                <span className="hidden sm:block max-w-20 truncate">{user?.name}</span>
              </Menu.Button>
              
              <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-150"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white/95 p-2 shadow-xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/95">
                  <Menu.Item>
                    {({ active }) => (
                      <Link 
                        to="/profile" 
                        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                          active ? 'bg-slate-100 dark:bg-slate-700' : ''
                        }`}
                      >
                        <UserIcon className="h-4 w-4" />
                        Profile
                      </Link>
                    )}
                  </Menu.Item>
                  <div className="my-1 h-px bg-slate-200 dark:bg-slate-700" />
                  <Menu.Item>
                    {({ active }) => (
                      <button 
                        onClick={() => { logout(); navigate("/"); }} 
                        className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 dark:text-red-400 ${
                          active ? 'bg-red-50 dark:bg-red-900/20' : ''
                        }`}
                      >
                        <ArrowRightOnRectangleIcon className="h-4 w-4" />
                        Logout
                      </button>
                    )}
                  </Menu.Item>
                </Menu.Items>
              </Transition>
            </Menu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link 
                to="/login" 
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Login
              </Link>
              <Link 
                to="/signup" 
                className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg hover:from-indigo-600 hover:to-purple-700"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Menu */}
          <Menu as="div" className="relative md:hidden">
            <Menu.Button className="rounded-lg border border-slate-200 bg-white/50 p-2 dark:border-slate-700 dark:bg-slate-800/50">
              <Bars3Icon className="h-5 w-5" />
            </Menu.Button>
            
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-150"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white/95 p-2 shadow-xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/95">
                <Menu.Item>
                  {({ active }) => (
                    <Link to="/" className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${active ? 'bg-slate-100 dark:bg-slate-700' : ''}`}>
                      <HomeIcon className="h-4 w-4" />
                      Home
                    </Link>
                  )}
                </Menu.Item>
                
                {isAuthenticated ? (
                  <>
                    <Menu.Item>
                      {({ active }) => (
                        <Link to="/new" className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${active ? 'bg-slate-100 dark:bg-slate-700' : ''}`}>
                          <PlusIcon className="h-4 w-4" />
                          New Post
                        </Link>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <Link to="/profile" className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${active ? 'bg-slate-100 dark:bg-slate-700' : ''}`}>
                          <UserIcon className="h-4 w-4" />
                          Profile
                        </Link>
                      )}
                    </Menu.Item>
                    <div className="my-1 h-px bg-slate-200 dark:bg-slate-700" />
                    <Menu.Item>
                      {({ active }) => (
                        <button onClick={() => { logout(); navigate("/"); }} className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 dark:text-red-400 ${active ? 'bg-red-50 dark:bg-red-900/20' : ''}`}>
                          <ArrowRightOnRectangleIcon className="h-4 w-4" />
                          Logout
                        </button>
                      )}
                    </Menu.Item>
                  </>
                ) : (
                  <>
                    <Menu.Item>
                      {({ active }) => <Link to="/login" className={`block rounded-lg px-3 py-2 text-sm ${active ? 'bg-slate-100 dark:bg-slate-700' : ''}`}>Login</Link>}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => <Link to="/signup" className={`block rounded-lg px-3 py-2 text-sm ${active ? 'bg-slate-100 dark:bg-slate-700' : ''}`}>Sign Up</Link>}
                    </Menu.Item>
                  </>
                )}
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
    </motion.header>
  );
}
