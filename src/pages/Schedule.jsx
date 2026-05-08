import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { scheduleData } from '../data/mockData';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const typeColors = {
  Lecture: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
  Lab: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  Tutorial: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
};

const Schedule = () => {
  const [activeDay, setActiveDay] = useState(days[new Date().getDay() - 1] || 'Monday');
  const todayClasses = scheduleData[activeDay] || [];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Schedule</h2>
        <p className="text-gray-400 text-sm mt-1">Your weekly timetable</p>
      </div>

      {/* Day Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeDay === day
                ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-white border border-purple-500/30'
                : 'glass text-gray-400 hover:text-white'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Timeline View */}
      <GlassCard title={activeDay} subtitle={`${todayClasses.length} classes scheduled`}>
        {todayClasses.length > 0 ? (
          <div className="space-y-4">
            {todayClasses.map((cls, index) => {
              const typeStyle = typeColors[cls.type] || typeColors.Lecture;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`glass p-4 rounded-xl border-l-4 ${typeStyle.border} hover:bg-white/[0.03] transition-all`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <p className="text-lg font-bold text-white">{cls.time}</p>
                      </div>
                      <div className="w-px h-10 bg-white/10" />
                      <div>
                        <h4 className="text-sm font-semibold text-white">{cls.subject}</h4>
                        <p className="text-xs text-gray-500">📍 {cls.room}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-lg font-medium ${typeStyle.bg} ${typeStyle.text}`}>
                      {cls.type}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">🎉</p>
            <p className="text-gray-400">No classes scheduled for {activeDay}!</p>
          </div>
        )}
      </GlassCard>

      {/* Full Week Overview */}
      <GlassCard title="Week Overview" subtitle="All classes at a glance">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {days.map((day) => (
            <div key={day} className="glass rounded-xl p-3">
              <h4 className="text-xs font-semibold text-purple-400 mb-2 uppercase tracking-wider">
                {day.slice(0, 3)}
              </h4>
              <div className="space-y-2">
                {(scheduleData[day] || []).map((cls, i) => {
                  const typeStyle = typeColors[cls.type] || typeColors.Lecture;
                  return (
                    <div
                      key={i}
                      className={`text-[10px] p-2 rounded-lg ${typeStyle.bg} border ${typeStyle.border}`}
                    >
                      <p className={`font-semibold ${typeStyle.text}`}>{cls.time}</p>
                      <p className="text-gray-400 mt-0.5 truncate">{cls.subject}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Schedule;
