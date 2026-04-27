'use client';

import { motion } from 'framer-motion';

export function LoadingState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-8">
      <div className="relative mb-5">
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 blur-2xl"
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="relative h-16 w-16 rounded-full border-2 border-violet-500/30 border-t-violet-400"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />
      </div>
      <h3 className="text-base font-semibold text-gray-100 mb-1">Analyzing your code…</h3>
      <p className="text-xs text-gray-400">The model is reading every line carefully.</p>
    </div>
  );
}
