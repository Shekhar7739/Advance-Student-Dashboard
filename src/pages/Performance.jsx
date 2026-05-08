import React from 'react';
import { motion } from 'framer-motion';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell,
} from 'recharts';
import GlassCard from '../components/ui/GlassCard';
import { subjectPerformance } from '../data/mockData';

const semesterGPA = [
  { semester: 'Sem 1', gpa: 3.4 },
  { semester: 'Sem 2', gpa: 3.55 },
  { semester: 'Sem 3', gpa: 3.7 },
  { semester: 'Sem 4', gpa: 3.78 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass px-3 py-2 rounded-lg border border-white/10">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-semibold text-white">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const Performance = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Performance</h2>
        <p className="text-gray-400 text-sm mt-1">Analyze your academic growth</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <GlassCard title="Subject Radar" subtitle="Skill distribution">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={subjectPerformance}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" stroke="#9ca3af" fontSize={12} />
                <PolarRadiusAxis stroke="rgba(255,255,255,0.05)" fontSize={10} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* GPA Trend */}
        <GlassCard title="GPA Trend" subtitle="Semester progression">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={semesterGPA}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="semester" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} domain={[2.5, 4.0]} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="gpa" radius={[8, 8, 0, 0]} barSize={40}>
                  {semesterGPA.map((entry, index) => (
                    <Cell key={index} fill={`hsl(${260 + index * 20}, 70%, ${55 + index * 5}%)`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Subject Performance Cards */}
      <GlassCard title="Subject Scores" subtitle="Detailed breakdown">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {subjectPerformance.map((subject, index) => (
            <motion.div
              key={subject.subject}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="glass p-4 rounded-xl text-center border border-white/5 hover:border-purple-500/20 transition-all"
            >
              <div className={`text-2xl font-bold mb-1 ${
                subject.score >= 90 ? 'text-emerald-400' : subject.score >= 80 ? 'text-cyan-400' : subject.score >= 70 ? 'text-amber-400' : 'text-red-400'
              }`}>
                {subject.score}
              </div>
              <p className="text-xs text-gray-400">{subject.subject}</p>
              <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${subject.score}%` }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  className="h-full rounded-full"
                  style={{
                    backgroundColor: subject.score >= 90 ? '#10b981' : subject.score >= 80 ? '#06b6d4' : subject.score >= 70 ? '#f59e0b' : '#f43f5e',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Performance;
