import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { notifications } from '../data/mockData';

const typeConfig = {
  exam: { icon: '📝', color: 'border-red-500/30', bg: 'bg-red-500/10' },
  assignment: { icon: '📋', color: 'border-amber-500/30', bg: 'bg-amber-500/10' },
  event: { icon: '🎉', color: 'border-purple-500/30', bg: 'bg-purple-500/10' },
  grade: { icon: '⭐', color: 'border-emerald-500/30', bg: 'bg-emerald-500/10' },
  announcement: { icon: '📢', color: 'border-cyan-500/30', bg: 'bg-cyan-500/10' },
};

const Notifications = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Notifications</h2>
          <p className="text-gray-400 text-sm mt-1">
            {notifications.filter(n => !n.read).length} unread notifications
          </p>
        </div>
        <button className="glass px-4 py-2 rounded-xl text-sm text-gray-400 hover:text-white transition-colors">
          Mark all as read
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif, index) => {
          const config = typeConfig[notif.type] || typeConfig.announcement;
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`glass-card p-4 border-l-4 ${config.color} ${!notif.read ? 'bg-white/[0.02]' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${config.bg}`}>
                  {config.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-semibold ${notif.read ? 'text-gray-300' : 'text-white'}`}>
                      {notif.title}
                    </h4>
                    {!notif.read && (
                      <div className="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{notif.message}</p>
                  <p className="text-[10px] text-gray-600 mt-2">{notif.time}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Notifications;
