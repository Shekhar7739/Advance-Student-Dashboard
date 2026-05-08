import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { assignments } from '../data/mockData';

const priorityColors = {
  high: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20' },
  medium: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  low: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
};

const statusConfig = {
  completed: { label: 'Completed', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  'in-progress': { label: 'In Progress', color: 'text-amber-400', bg: 'bg-amber-500/10' },
  pending: { label: 'Pending', color: 'text-red-400', bg: 'bg-red-500/10' },
};

const Assignments = () => {
  const [filter, setFilter] = useState('all');
  const filters = ['all', 'pending', 'in-progress', 'completed'];

  const filteredAssignments = filter === 'all'
    ? assignments
    : assignments.filter((a) => a.status === filter);

  // Days until due
  const getDaysUntilDue = (dueDate) => {
    const diff = Math.ceil((new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Overdue';
    if (diff === 0) return 'Due today';
    if (diff === 1) return 'Due tomorrow';
    return `${diff} days left`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Assignments</h2>
          <p className="text-gray-400 text-sm mt-1">
            {assignments.filter(a => a.status === 'pending').length} pending · {assignments.filter(a => a.status === 'in-progress').length} in progress
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${
                filter === f
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {f === 'all' ? 'All' : f.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Assignment Cards */}
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {filteredAssignments.map((assignment, index) => {
            const priority = priorityColors[assignment.priority];
            const status = statusConfig[assignment.status];
            const dueText = getDaysUntilDue(assignment.dueDate);
            const isUrgent = dueText === 'Overdue' || dueText === 'Due today' || dueText === 'Due tomorrow';

            return (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className={`glass-card p-4 border-l-4 ${priority.border}`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  {/* Left Side */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-white">{assignment.title}</h4>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium uppercase ${priority.bg} ${priority.text}`}>
                        {assignment.priority}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{assignment.course}</p>
                  </div>

                  {/* Right Side */}
                  <div className="flex items-center gap-4">
                    {/* Due Date */}
                    <div className="text-right">
                      <p className={`text-xs font-medium ${isUrgent ? 'text-red-400' : 'text-gray-400'}`}>
                        {isUrgent ? '⚠️ ' : ''}{dueText}
                      </p>
                      <p className="text-[10px] text-gray-600">{assignment.dueDate}</p>
                    </div>

                    {/* Status Badge */}
                    <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${status.bg} ${status.color}`}>
                      {status.label}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{assignment.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${assignment.progress}%` }}
                      transition={{ duration: 0.8, delay: index * 0.05 }}
                      className={`h-full rounded-full ${
                        assignment.progress === 100
                          ? 'bg-emerald-500'
                          : assignment.progress >= 50
                          ? 'bg-amber-500'
                          : 'bg-red-500'
                      }`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredAssignments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-gray-400">No assignments found for this filter</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Assignments;
