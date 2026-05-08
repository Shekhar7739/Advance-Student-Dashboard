import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts';
import StatCard from '../components/ui/StatCard';
import GlassCard from '../components/ui/GlassCard';
import {
  weeklyStudyData, subjectPerformance, assignmentCompletion,
  attendanceMonthly, upcomingExams, quotes,
} from '../data/mockData';

// Custom tooltip for charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass px-3 py-2 rounded-lg border border-white/10">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-semibold text-white">{payload[0].value}{payload[0].unit || ''}</p>
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  // Random motivational quote
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  // Stat cards data
  const stats = [
    { title: 'Total Courses', value: 6, icon: '📚', trend: 'up', trendValue: '+2', color: '#8b5cf6', progress: 75 },
    { title: 'Attendance', value: 87, icon: '📊', trend: 'up', trendValue: '+3%', color: '#06b6d4', suffix: '%', progress: 87 },
    { title: 'Pending Tasks', value: 5, icon: '📝', trend: 'down', trendValue: '-2', color: '#f59e0b', progress: 38 },
    { title: 'CGPA', value: 3.65, icon: '🎓', trend: 'up', trendValue: '+0.12', color: '#10b981', progress: 91 },
    { title: 'Study Hours', value: 39, icon: '⏱️', trend: 'up', trendValue: '+5h', color: '#ec4899', suffix: 'h', progress: 65 },
    { title: 'Upcoming Exams', value: 3, icon: '📅', trend: 'down', trendValue: '12 days', color: '#f43f5e', progress: 25 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Motivational Quote Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 border-l-4 border-purple-500"
      >
        <p className="text-sm text-gray-300 italic">💡 "{quote}"</p>
      </motion.div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Line Chart */}
        <GlassCard title="Attendance Trend" subtitle="Monthly overview" delay={0.2}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceMonthly}>
                <defs>
                  <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} domain={[70, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="percentage"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="url(#attendanceGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Weekly Study Analytics */}
        <GlassCard title="Weekly Study Hours" subtitle="This week's activity" delay={0.3}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyStudyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="hours" radius={[6, 6, 0, 0]}>
                  {weeklyStudyData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={`hsl(${260 + index * 15}, 70%, ${55 + index * 3}%)`}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Second Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject Performance */}
        <GlassCard title="Subject Performance" subtitle="Scores overview" className="lg:col-span-2" delay={0.4}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" stroke="#6b7280" fontSize={12} domain={[0, 100]} />
                <YAxis dataKey="subject" type="category" stroke="#6b7280" fontSize={12} width={70} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={20}>
                  {subjectPerformance.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={entry.score >= 90 ? '#10b981' : entry.score >= 80 ? '#06b6d4' : entry.score >= 70 ? '#f59e0b' : '#f43f5e'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Assignment Completion Pie */}
        <GlassCard title="Assignments" subtitle="Completion status" delay={0.5}>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assignmentCompletion}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {assignmentCompletion.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="flex justify-center gap-4 mt-2">
            {assignmentCompletion.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-gray-400">{item.name}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Upcoming Exams Section */}
      <GlassCard title="Upcoming Exams" subtitle="Prepare ahead!" delay={0.6}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {upcomingExams.map((exam, index) => (
            <motion.div
              key={exam.subject}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="glass p-4 rounded-xl border border-white/5 hover:border-red-500/30 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-lg">
                  📝
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{exam.subject}</h4>
                  <p className="text-xs text-gray-400">{exam.date}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-gray-500">Days remaining</span>
                <span className={`text-sm font-bold ${exam.daysLeft <= 14 ? 'text-red-400' : 'text-amber-400'}`}>
                  {exam.daysLeft} days
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Dashboard;
