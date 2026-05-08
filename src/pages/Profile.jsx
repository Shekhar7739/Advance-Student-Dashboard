import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { studentProfile } from '../data/mockData';

const Profile = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Student Profile</h2>
        <p className="text-gray-400 text-sm mt-1">Your academic identity</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <GlassCard className="flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-4xl text-white font-bold mb-4 shadow-glow-purple">
            {studentProfile.name.charAt(0)}
          </div>
          <h3 className="text-xl font-bold text-white">{studentProfile.name}</h3>
          <p className="text-sm text-gray-400 mt-1">{studentProfile.email}</p>
          <div className="mt-3 flex gap-2">
            <span className="text-xs px-3 py-1 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              {studentProfile.department}
            </span>
            <span className="text-xs px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              {studentProfile.year}
            </span>
          </div>

          {/* Quick Stats */}
          <div className="w-full mt-6 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Student ID</span>
              <span className="text-white font-mono text-xs">{studentProfile.studentId}</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Semester</span>
              <span className="text-white">{studentProfile.semester}</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">CGPA</span>
              <span className="text-emerald-400 font-bold">{studentProfile.cgpa}</span>
            </div>
            <div className="h-px bg-white/5" />
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Credits Earned</span>
              <span className="text-white">{studentProfile.totalCredits}</span>
            </div>
          </div>
        </GlassCard>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Skills Progress */}
          <GlassCard title="Skills & Proficiency" subtitle="Technical competencies">
            <div className="space-y-4">
              {studentProfile.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-gray-400 font-mono text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${
                          skill.level >= 80 ? '#10b981' : skill.level >= 60 ? '#06b6d4' : '#f59e0b'
                        }, ${
                          skill.level >= 80 ? '#10b98188' : skill.level >= 60 ? '#06b6d488' : '#f59e0b88'
                        })`,
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          {/* Achievements */}
          <GlassCard title="Achievements" subtitle="Badges earned">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {studentProfile.achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass p-3 rounded-xl text-center border border-white/5 hover:border-purple-500/30 transition-all cursor-pointer"
                >
                  <div className="text-2xl mb-2">{achievement.icon}</div>
                  <h4 className="text-xs font-semibold text-white">{achievement.title}</h4>
                  <p className="text-[10px] text-gray-500 mt-1">{achievement.date}</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
