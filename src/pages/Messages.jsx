import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { messages } from '../data/mockData';

const Messages = () => {
  const [selectedMessage, setSelectedMessage] = useState(null);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Messages</h2>
          <p className="text-gray-400 text-sm mt-1">
            {messages.filter(m => m.unread).length} unread messages
          </p>
        </div>
        <button className="btn-primary text-sm">✉️ Compose</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Message List */}
        <div className="lg:col-span-1 space-y-2">
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              onClick={() => setSelectedMessage(msg)}
              className={`glass p-4 rounded-xl cursor-pointer transition-all ${
                selectedMessage?.id === msg.id
                  ? 'border border-purple-500/30 bg-purple-500/5'
                  : 'border border-white/5 hover:border-white/10'
              } ${msg.unread ? 'border-l-4 border-l-purple-500' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">{msg.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h4 className={`text-sm font-semibold truncate ${msg.unread ? 'text-white' : 'text-gray-300'}`}>
                      {msg.sender}
                    </h4>
                    <span className="text-[10px] text-gray-500 whitespace-nowrap ml-2">{msg.time}</span>
                  </div>
                  <p className="text-xs text-gray-400 font-medium truncate">{msg.subject}</p>
                  <p className="text-xs text-gray-600 truncate mt-0.5">{msg.preview}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <GlassCard>
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/5">
                <div className="text-3xl">{selectedMessage.avatar}</div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{selectedMessage.subject}</h3>
                  <p className="text-sm text-gray-400">From: {selectedMessage.sender} · {selectedMessage.time}</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{selectedMessage.preview}</p>
              <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                This is a preview of the message content. In a full implementation, this would display the complete message body with support for rich text formatting, attachments, and inline replies.
              </p>
              <div className="flex gap-3 mt-6">
                <button className="btn-primary text-sm">↩️ Reply</button>
                <button className="glass px-4 py-2 rounded-xl text-sm text-gray-400 hover:text-white transition-colors">
                  ↪️ Forward
                </button>
              </div>
            </GlassCard>
          ) : (
            <GlassCard className="flex flex-col items-center justify-center h-64">
              <p className="text-4xl mb-3">💬</p>
              <p className="text-gray-400">Select a message to read</p>
            </GlassCard>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Messages;
