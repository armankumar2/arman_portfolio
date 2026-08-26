'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const lines = [
  { text: 'Initializing Neural Core...', color: 'text-white' },
  { text: 'Loading Arman_Architect_v4.2...', color: 'text-neon-purple' },
  { text: 'Scanning Local Datasets...', color: 'text-white/60' },
  { text: 'Synchronizing Multimodal Agents...', color: 'text-white/60' },
  { text: 'Optimizing Vision Transformers...', color: 'text-neon-blue' },
  { text: 'System Status: OPTIMAL', color: 'text-emerald-500' },
];

export default function AITerminal() {
  const [index, setIndex] = useState(0);
  const [complete, setComplete] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);

  useEffect(() => {
    if (index < lines.length) {
      const timer = setTimeout(() => {
        setIndex(index + 1);
      }, 400 + Math.random() * 800);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setComplete(true), 1000);
    }
  }, [index]);

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] bg-navy-black flex items-center justify-center font-mono p-6"
        >
          <div className="max-w-2xl w-full">
            <div className="flex gap-2 mb-8">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
            </div>
            
            <div className="space-y-3">
              {lines.slice(0, index).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`text-sm md:text-lg font-bold tracking-tight ${line.color}`}
                >
                  <span className="opacity-30 mr-4">[{time}]</span>
                  <span className="mr-2">❯</span>
                  {line.text}
                  {i === index - 1 && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                      className="inline-block w-2 h-5 bg-white ml-2 align-middle"
                    />
                  )}
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12 h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(index / lines.length) * 100}%` }}
                className="h-full bg-gradient-to-r from-neon-purple to-neon-blue shadow-[0_0_20px_rgba(139,92,246,0.5)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
