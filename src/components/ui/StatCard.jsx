import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * StatCard — Animated glassmorphism card displaying a stat with an icon,
 * animated counter, trend indicator, and optional progress bar.
 */
const StatCard = ({ title, value, icon, trend, trendValue, color, suffix = '', progress }) => {
  const [displayValue, setDisplayValue] = useState(0);

  // Animate counter on mount
  useEffect(() => {
    const numericValue = parseFloat(value);
    if (isNaN(numericValue)) {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const duration = 1500;
    const increment = numericValue / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.round(start * 100) / 100);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  const isPositiveTrend = trend === 'up';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-5 relative overflow-hidden group"
    >
      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}15, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{ backgroundColor: `${color}20`, color: color }}
          >
            {icon}
          </div>

          {/* Trend */}
          {trendValue && (
            <div
              className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg ${
                isPositiveTrend ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
              }`}
            >
              <span>{isPositiveTrend ? '↑' : '↓'}</span>
              <span>{trendValue}</span>
            </div>
          )}
        </div>

        {/* Value */}
        <div className="mb-1">
          <span className="text-2xl font-bold text-white">
            {typeof displayValue === 'number' ? displayValue.toFixed(suffix === '%' || suffix === '' ? (value % 1 === 0 ? 0 : 2) : 2) : displayValue}
          </span>
          <span className="text-lg text-gray-400 ml-1">{suffix}</span>
        </div>

        {/* Title */}
        <p className="text-sm text-gray-400">{title}</p>

        {/* Progress Bar */}
        {progress !== undefined && (
          <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;
