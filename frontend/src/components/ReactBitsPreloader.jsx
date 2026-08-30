import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Server, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

/**
 * React Bits Inspired Preloader & Loading Gesture Component
 * Features:
 * - Animated percentage counter (0% to 100%)
 * - Multi-column sliding curtain / stair reveal effect
 * - Interactive ambient glowing orb gesture with motion spring
 * - Cold-start status messaging for Render cloud hosting
 */
export default function ReactBitsPreloader({ isLoading, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const statusMessages = [
    { text: "Initializing application...", icon: Zap },
    { text: "Connecting to database...", icon: Server },
    { text: "Warming up cloud backend...", icon: Sparkles },
    { text: "Preparing workspace...", icon: ShieldCheck },
    { text: "Ready to launch!", icon: CheckCircle2 }
  ];

  // Mouse gesture tracking for ambient glowing orb
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    setMousePos({
      x: clientX - window.innerWidth / 2,
      y: clientY - window.innerHeight / 2
    });
  };

  // Progress counter simulation synced with loading lifecycle
  useEffect(() => {
    let timer;
    if (isLoading) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) {
            clearInterval(timer);
            return 95;
          }
          const diff = Math.floor(Math.random() * 8) + 2;
          return Math.min(prev + diff, 95);
        });
      }, 120);
    } else {
      // Rapidly complete to 100% when backend responds
      setProgress(100);
    }
    return () => clearInterval(timer);
  }, [isLoading]);

  // Rotate status messages during long cold starts
  useEffect(() => {
    const statusTimer = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % (statusMessages.length - 1));
    }, 1800);
    return () => clearInterval(statusTimer);
  }, [statusMessages.length]);

  const CurrentIcon = statusMessages[progress === 100 ? 4 : statusIndex].icon;

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {(isLoading || progress < 100) && (
        <motion.div
          onMouseMove={handleMouseMove}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.4 } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden select-none font-sans"
        >
          {/* React Bits Interactive Gesture - Magnetic Ambient Glow Orb */}
          <motion.div
            animate={{
              x: mousePos.x * 0.15,
              y: mousePos.y * 0.15,
              scale: [1, 1.2, 1],
              opacity: [0.35, 0.55, 0.35]
            }}
            transition={{
              x: { type: 'spring', damping: 20, stiffness: 100 },
              y: { type: 'spring', damping: 20, stiffness: 100 },
              scale: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
              opacity: { repeat: Infinity, duration: 4, ease: 'easeInOut' }
            }}
            className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-indigo-600/40 via-purple-600/40 to-pink-500/30 blur-[120px] pointer-events-none"
          />

          {/* React Bits Multi-Stair Sliding Curtain Exit Effect */}
          <div className="absolute inset-0 grid grid-cols-5 pointer-events-none">
            {[0, 1, 2, 3, 4].map((colIndex) => (
              <motion.div
                key={colIndex}
                className="w-full h-full bg-slate-900 border-r border-slate-800/40"
                exit={{
                  y: '-100%',
                  transition: {
                    duration: 0.7,
                    delay: colIndex * 0.08,
                    ease: [0.76, 0, 0.24, 1]
                  }
                }}
              />
            ))}
          </div>

          {/* Content Container */}
          <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
            {/* Pulsing Core Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative mb-8 p-4 rounded-2xl bg-slate-900/80 border border-slate-700/60 shadow-2xl backdrop-blur-xl group cursor-pointer"
            >
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-30 blur group-hover:opacity-60 transition duration-500" />
              <div className="relative flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white shadow-inner">
                <CurrentIcon className="w-7 h-7 animate-pulse" />
              </div>
            </motion.div>

            {/* Title / App Brand */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-2"
            >
              Student Project Portal
            </motion.h1>

            {/* React Bits Dynamic Status Message */}
            <motion.div
              key={statusIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-6 flex items-center gap-2 text-sm text-indigo-400 font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
              <span>{statusMessages[progress === 100 ? 4 : statusIndex].text}</span>
            </motion.div>

            {/* Progress Bar & Numeric Counter */}
            <div className="w-64 space-y-2">
              <div className="flex justify-between items-center text-xs font-mono text-slate-400 px-1">
                <span>SYSTEM INIT</span>
                <span className="text-indigo-400 font-bold">{progress}%</span>
              </div>
              
              <div className="relative w-full h-2 rounded-full bg-slate-800/80 overflow-hidden border border-slate-700/40">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut', duration: 0.3 }}
                />
              </div>
            </div>

            {/* Render Cloud Cold-Start Info Note */}
            <p className="mt-8 text-xs text-slate-500 max-w-xs leading-relaxed">
              ⚡ Free cloud backends may take a few seconds to spin up on initial load.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
