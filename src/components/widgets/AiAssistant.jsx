import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSparkles, HiOutlineXMark, HiOutlinePaperAirplane } from 'react-icons/hi2';
import useStore from '../../store/useStore';

/**
 * AI Study Assistant — Floating chatbot widget.
 * Shows quick action buttons and a simple chat UI.
 */
const AiAssistant = () => {
  const { showAiAssistant, toggleAiAssistant } = useStore();
  const [input, setInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: "Hi! 👋 I'm your AI Study Assistant. How can I help you today?" },
  ]);

  const quickActions = [
    '📝 Explain recursion',
    '🔢 Solve a math problem',
    '📖 Summarize a topic',
    '💡 Study tips',
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text: input },
      { role: 'assistant', text: "Thanks for your question! In a full implementation, this would connect to an AI API to provide real-time study assistance. 🤖" },
    ]);
    setInput('');
  };

  const handleQuickAction = (action) => {
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text: action },
      { role: 'assistant', text: `Great question about "${action.slice(2)}"! I'd love to help you with that. In a production version, I would provide a detailed explanation here. 📚` },
    ]);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleAiAssistant}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-glow-purple flex items-center justify-center z-50"
      >
        {showAiAssistant ? (
          <HiOutlineXMark className="w-6 h-6" />
        ) : (
          <HiOutlineSparkles className="w-6 h-6" />
        )}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {showAiAssistant && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 glass rounded-2xl border border-white/10 shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-white/5 bg-gradient-to-r from-purple-500/10 to-cyan-500/10">
              <div className="flex items-center gap-2">
                <HiOutlineSparkles className="w-5 h-5 text-purple-400" />
                <h3 className="text-sm font-semibold text-white">AI Study Assistant</h3>
                <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="h-64 overflow-y-auto p-4 space-y-3">
              {chatMessages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-purple-500/20 text-purple-100 rounded-br-sm'
                        : 'glass text-gray-300 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {quickActions.map((action) => (
                <button
                  key={action}
                  onClick={() => handleQuickAction(action)}
                  className="text-[10px] px-2 py-1 rounded-lg glass text-gray-400 hover:text-white hover:border-purple-500/30 transition-all"
                >
                  {action}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 pb-4 pt-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 glass px-3 py-2 rounded-xl text-xs text-white placeholder-gray-500 border-none outline-none bg-transparent"
                />
                <button
                  onClick={handleSend}
                  className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center hover:bg-purple-500/30 transition-colors"
                >
                  <HiOutlinePaperAirplane className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AiAssistant;
