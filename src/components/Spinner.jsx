import React from 'react';
import { motion } from 'framer-motion';

export default function Spinner({ fullScreen = true, message = 'Loading...' }) {
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const ringVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [1, 0.5, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const dotVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 1.4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900/90 via-purple-900/90 to-slate-900/90 backdrop-blur-sm flex items-center justify-center z-50">
        <motion.div
          className="flex flex-col items-center justify-center gap-8"
          variants={containerVariants}
          animate="animate"
        >
          <div className="relative w-24 h-24">
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-400 border-r-yellow-300"
              variants={ringVariants}
              animate="animate"
            />

            <motion.div
              className="absolute inset-2 rounded-full border-2 border-transparent border-l-amber-300 border-b-yellow-400"
              variants={ringVariants}
              animate="animate"
              style={{ animationDirection: 'reverse' }}
            />

            <motion.div
              className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-400 to-yellow-300"
              variants={pulseVariants}
              animate="animate"
            />

            <div className="absolute inset-0 rounded-full blur-xl bg-gradient-to-br from-amber-400/30 to-yellow-300/30 animate-pulse" />
          </div>

          <div className="flex flex-col items-center gap-3">
            <p className="text-white font-semibold text-lg">{message}</p>
            <div className="flex gap-2">
              <motion.span
                className="w-2 h-2 rounded-full bg-amber-400"
                variants={dotVariants}
                animate="animate"
              />
              <motion.span
                className="w-2 h-2 rounded-full bg-yellow-300"
                variants={dotVariants}
                animate="animate"
                transition={{ delay: 0.2 }}
              />
              <motion.span
                className="w-2 h-2 rounded-full bg-amber-400"
                variants={dotVariants}
                animate="animate"
                transition={{ delay: 0.4 }}
              />
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              className="absolute w-32 h-32 rounded-full border border-amber-400/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute w-40 h-40 rounded-full border border-yellow-300/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <div className="relative w-16 h-16">
        <motion.div
          className="absolute inset-0 rounded-full border-3 border-transparent border-t-amber-400 border-r-yellow-300"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-400 to-yellow-300"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      {message && <p className="text-gray-300 text-sm font-medium">{message}</p>}
    </div>
  );
}
