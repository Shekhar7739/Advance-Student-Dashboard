import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineMagnifyingGlass,
  HiOutlineBell,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineChevronDown,
} from 'react-icons/hi2';
import useStore from '../../store/useStore';
import { studentProfile } from '../../data/mockData';

const Topbar = () => {
  const { isDarkMode, toggleTheme, unreadNotifications, searchQuery, setSearchQuery } = useStore();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Determine greeting based on time of day
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="glass-topbar sticky top-0 z-40 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Greeting Section */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-xl font-bold text-white">
            {getGreeting()},{' '}
            <span className="glow-text">{studentProfile.name.split(' ')[0]}</span> 👋
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-400 mt-0.5">
            <span>{formatDate(currentTime)}</span>
            <span className="text-purple-400 font-mono">{formatTime(currentTime)}</span>
          </div>
        </motion.div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="hidden md:flex items-center gap-2 glass px-4 py-2 rounded-xl w-64">
            <HiOutlineMagnifyingGlass className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search anything..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-sm text-white placeholder-gray-500 w-full"
            />
          </div>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-xl glass text-gray-400 hover:text-white transition-colors"
          >
            {isDarkMode ? <HiOutlineSun className="w-5 h-5" /> : <HiOutlineMoon className="w-5 h-5" />}
          </motion.button>

          {/* Notification Bell */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-xl glass text-gray-400 hover:text-white transition-colors relative"
          >
            <HiOutlineBell className="w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                {unreadNotifications}
              </span>
            )}
          </motion.button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 glass px-3 py-1.5 rounded-xl hover:border-purple-500/30 transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                {studentProfile.name.charAt(0)}
              </div>
              <span className="hidden sm:block text-sm text-white font-medium">
                {studentProfile.name.split(' ')[0]}
              </span>
              <HiOutlineChevronDown className="w-3 h-3 text-gray-400" />
            </button>

            {/* Dropdown Menu */}
            {showProfileMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="absolute right-0 mt-2 w-56 glass rounded-xl p-2 shadow-2xl border border-white/10"
              >
                <div className="px-3 py-2 border-b border-white/5 mb-1">
                  <p className="text-sm font-medium text-white">{studentProfile.name}</p>
                  <p className="text-xs text-gray-400">{studentProfile.email}</p>
                </div>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                  Profile
                </a>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                  Settings
                </a>
                <div className="border-t border-white/5 mt-1 pt-1">
                  <a href="#" className="block px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors">
                    Sign Out
                  </a>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
