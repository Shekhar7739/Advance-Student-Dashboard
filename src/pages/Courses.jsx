import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { courses } from '../data/mockData';

const Courses = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">My Courses</h2>
          <p className="text-gray-400 text-sm mt-1">Track your learning progress</p>
        </div>
        <button className="btn-primary text-sm">+ Add Course</button>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.01 }}
            className="glass-card overflow-hidden group"
          >
            {/* Course Header with gradient */}
            <div
              className="h-32 flex items-center justify-center text-5xl relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${course.color}30, ${course.color}10)`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-100/80" />
              <span className="relative z-10 group-hover:scale-125 transition-transform duration-300">
                {course.thumbnail}
              </span>
              {/* Course code badge */}
              <div
                className="absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-mono font-bold text-white z-10"
                style={{ backgroundColor: `${course.color}40` }}
              >
                {course.code}
              </div>
            </div>

            {/* Course Content */}
            <div className="p-5">
              <h3 className="text-base font-semibold text-white mb-1 group-hover:text-purple-300 transition-colors">
                {course.name}
              </h3>
              <p className="text-sm text-gray-400 mb-3">👨‍🏫 {course.instructor}</p>

              {/* Schedule & Credits */}
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span>🕐 {course.schedule}</span>
                <span>{course.credits} Credits</span>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-400">Progress</span>
                  <span className="font-semibold" style={{ color: course.color }}>{course.progress}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${course.color}, ${course.color}88)` }}
                  />
                </div>
              </div>

              {/* Grade & Continue Button */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Grade:</span>
                  <span
                    className="text-sm font-bold px-2 py-0.5 rounded-md"
                    style={{
                      backgroundColor: `${course.color}15`,
                      color: course.color,
                    }}
                  >
                    {course.grade}
                  </span>
                </div>
                <button
                  className="text-xs font-medium px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                  style={{
                    backgroundColor: `${course.color}20`,
                    color: course.color,
                  }}
                >
                  Continue →
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Courses;
