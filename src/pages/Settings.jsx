import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import useStore from '../store/useStore';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useStore();

  const settingSections = [
    {
      title: 'Appearance',
      items: [
        {
          label: 'Dark Mode',
          description: 'Toggle dark/light theme',
          type: 'toggle',
          value: isDarkMode,
          onChange: toggleTheme,
        },
        {
          label: 'Compact Sidebar',
          description: 'Use collapsed sidebar by default',
          type: 'toggle',
          value: false,
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        { label: 'Email Notifications', description: 'Receive updates via email', type: 'toggle', value: true },
        { label: 'Push Notifications', description: 'Browser push notifications', type: 'toggle', value: true },
        { label: 'Assignment Reminders', description: 'Get notified before deadlines', type: 'toggle', value: true },
        { label: 'Exam Alerts', description: 'Receive exam schedule alerts', type: 'toggle', value: true },
      ],
    },
    {
      title: 'Privacy',
      items: [
        { label: 'Profile Visibility', description: 'Show profile to other students', type: 'toggle', value: true },
        { label: 'Activity Status', description: 'Show when you\'re online', type: 'toggle', value: false },
      ],
    },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="text-gray-400 text-sm mt-1">Customize your experience</p>
      </div>

      {settingSections.map((section, sIndex) => (
        <GlassCard key={section.title} title={section.title} delay={sIndex * 0.1}>
          <div className="space-y-4">
            {section.items.map((item, iIndex) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: sIndex * 0.1 + iIndex * 0.05 }}
                className="flex items-center justify-between py-2"
              >
                <div>
                  <p className="text-sm text-white font-medium">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>

                {/* Toggle Switch */}
                <button
                  onClick={item.onChange}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    item.value ? 'bg-purple-500' : 'bg-white/10'
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                      item.value ? 'translate-x-[22px]' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      ))}

      {/* Danger Zone */}
      <GlassCard title="Danger Zone" delay={0.4}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-red-400 font-medium">Delete Account</p>
            <p className="text-xs text-gray-500">Permanently remove your account and all data</p>
          </div>
          <button className="px-4 py-2 rounded-xl text-sm font-medium bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors">
            Delete
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Settings;
