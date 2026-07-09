import { motion } from 'motion/react';

/**
 * Brief branded launch screen shown while the app boots and rehydrates state.
 * Matches the mesh mark (three overlapping rings) used across the app.
 */
export function BrandSplash() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4"
      >
        <svg viewBox="0 0 100 100" className="w-20 h-20" fill="none">
          <motion.circle
            cx="35" cy="50" r="20" stroke="#6B9D96" strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="50" cy="50" r="20" stroke="#7FCCC1" strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="65" cy="50" r="20" stroke="#6B9D96" strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.24, ease: 'easeInOut' }}
          />
        </svg>
        <span className="text-xl font-medium tracking-wide text-[#6B9D96]">
          Mesh
        </span>
      </motion.div>
    </motion.div>
  );
}
