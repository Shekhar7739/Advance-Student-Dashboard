import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import GlassCard from '../components/ui/GlassCard';
import { attendanceData, attendanceMonthly } from '../data/mockData';

// Circular progress component for attendance
const CircularProgress = ({ percentage, size = 100, strokeWidth = 8, color }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-white">{percentage}%</span>
      </div>
    </div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass px-3 py-2 rounded-lg border border-white/10">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-semibold text-white">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const Attendance = () => {
  const overallAttendance = Math.round(
    attendanceData.reduce((sum, s) => sum + s.percentage, 0) / attendanceData.length
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Attendance</h2>
        <p className="text-gray-400 text-sm mt-1">Track your class participation</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Overall Circular Progress */}
        <GlassCard title="Overall Attendance" className="flex flex-col items-center">
          <CircularProgress percentage={overallAttendance} size={140} strokeWidth={10} color="#8b5cf6" />
          <p className="text-sm text-gray-400 mt-3">
            {overallAttendance >= 75 ? '✅ Above minimum requirement' : '⚠️ Below minimum requirement'}
          </p>
        </GlassCard>

        {/* Monthly Trend */}
        <GlassCard title="Monthly Trend" className="md:col-span-2">
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceMonthly}>
                <defs>
                  <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} domain={[70, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="percentage" stroke="#06b6d4" strokeWidth={2} fill="url(#attGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Subject-wise Table */}
      <GlassCard title="Subject-wise Attendance" subtitle="Detailed breakdown">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left py-3 px-2 text-gray-400 font-medium">Subject</th>
                <th className="text-center py-3 px-2 text-gray-400 font-medium">Total</th>
                <th className="text-center py-3 px-2 text-gray-400 font-medium">Attended</th>
                <th className="text-center py-3 px-2 text-gray-400 font-medium">Percentage</th>
                <th className="text-center py-3 px-2 text-gray-400 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((subject, index) => (
                <motion.tr
                  key={subject.subject}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-3 px-2 text-white font-medium">{subject.subject}</td>
                  <td className="text-center py-3 px-2 text-gray-400">{subject.total}</td>
                  <td className="text-center py-3 px-2 text-gray-400">{subject.attended}</td>
                  <td className="text-center py-3 px-2">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${subject.percentage}%`,
                            backgroundColor: subject.percentage >= 85 ? '#10b981' : subject.percentage >= 75 ? '#f59e0b' : '#f43f5e',
                          }}
                        />
                      </div>
                      <span className={`font-semibold ${
                        subject.percentage >= 85 ? 'text-emerald-400' : subject.percentage >= 75 ? 'text-amber-400' : 'text-red-400'
                      }`}>
                        {subject.percentage}%
                      </span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-2">
                    {subject.percentage >= 85 ? (
                      <span className="text-xs px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-400">Safe</span>
                    ) : subject.percentage >= 75 ? (
                      <span className="text-xs px-2 py-1 rounded-lg bg-amber-500/10 text-amber-400">Warning</span>
                    ) : (
                      <span className="text-xs px-2 py-1 rounded-lg bg-red-500/10 text-red-400">⚠ Critical</span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Attendance;
