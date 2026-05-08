import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineClock, HiOutlinePlay, HiOutlinePause, HiOutlineArrowPath } from 'react-icons/hi2';

/**
 * PomodoroTimer — A floating Pomodoro timer widget.
 * Supports work/break sessions with animated UI.
 */
const PomodoroTimer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isBreak, setIsBreak] = useState(false);
  const [sessions, setSessions] = useState(0);

  const WORK_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Switch between work and break
      if (!isBreak) {
        setSessions((prev) => prev + 1);
        setIsBreak(true);
        setTimeLeft(BREAK_TIME);
      } else {
        setIsBreak(false);
        setTimeLeft(WORK_TIME);
      }
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, isBreak]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(WORK_TIME);
  }, []);

  const progress = isBreak
    ? ((BREAK_TIME - timeLeft) / BREAK_TIME) * 100
    : ((WORK_TIME - timeLeft) / WORK_TIME) * 100;

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-24 w-14 h-14 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg flex items-center justify-center z-50"
      >
        <HiOutlineClock className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-24 w-72 glass rounded-2xl border border-white/10 shadow-2xl z-50 p-5"
          >
            <div className="text-center">
              <h3 className="text-sm font-semibold text-white mb-1">
                {isBreak ? '☕ Break Time' : '🎯 Focus Mode'}
              </h3>
              <p className="text-[10px] text-gray-500 mb-4">Session #{sessions + 1}</p>

              {/* Circular Timer */}
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg width="128" height="128" className="transform -rotate-90">
                  <circle cx="64" cy="64" r="56" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" />
                  <motion.circle
                    cx="64" cy="64" r="56"
                    stroke={isBreak ? '#06b6d4' : '#f59e0b'}
                    strokeWidth="6" fill="none" strokeLinecap="round"
                    strokeDasharray={352}
                    animate={{ strokeDashoffset: 352 - (progress / 100) * 352 }}
                    transition={{ duration: 0.5 }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold font-mono text-white">{formatTime(timeLeft)}</span>
                  <span className="text-[10px] text-gray-500 mt-1">{isBreak ? 'Break' : 'Work'}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    isRunning
                      ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                      : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                  }`}
                >
                  {isRunning ? <HiOutlinePause className="w-5 h-5" /> : <HiOutlinePlay className="w-5 h-5" />}
                </button>
                <button
                  onClick={reset}
                  className="w-10 h-10 rounded-xl bg-white/5 text-gray-400 hover:text-white flex items-center justify-center transition-colors"
                >
                  <HiOutlineArrowPath className="w-5 h-5" />
                </button>
              </div>

              {/* Sessions Counter */}
              <p className="text-[10px] text-gray-600 mt-3">
                {sessions} session{sessions !== 1 ? 's' : ''} completed today
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PomodoroTimer;
