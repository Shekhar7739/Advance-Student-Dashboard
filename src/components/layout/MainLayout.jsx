import React from 'react';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import useStore from '../../store/useStore';

/**
 * MainLayout wraps every page with the Sidebar and Topbar.
 * It adjusts content margin based on sidebar collapsed state.
 */
const MainLayout = ({ children }) => {
  const { sidebarCollapsed } = useStore();

  return (
    <div className="min-h-screen animated-bg">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <motion.div
        className="min-h-screen"
        animate={{
          marginLeft: sidebarCollapsed ? 72 : 256,
        }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Top Navbar */}
        <Topbar />

        {/* Page Content */}
        <motion.main
          className="p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {children}
        </motion.main>
      </motion.div>
    </div>
  );
};

export default MainLayout;
