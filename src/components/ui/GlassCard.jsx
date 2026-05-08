import React from 'react';
import { motion } from 'framer-motion';

/**
 * GlassCard — Reusable glassmorphism card container.
 */
const GlassCard = ({ children, className = '', title, subtitle, action, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`glass-card p-5 ${className}`}
    >
      {/* Card Header */}
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          <div>
            {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
            {subtitle && <p className="text-sm text-gray-400 mt-0.5">{subtitle}</p>}
          </div>
          {action && action}
        </div>
      )}

      {children}
    </motion.div>
  );
};

export default GlassCard;
