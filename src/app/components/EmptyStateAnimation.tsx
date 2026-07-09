import { motion } from 'motion/react';

export function EmptyStateAnimation() {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-32 h-32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left circle - starts from left and moves to position */}
        <motion.circle
          cx="35"
          cy="50"
          r="20"
          stroke="#6B9D96"
          strokeWidth="4"
          fill="none"
          initial={{ cx: -20, opacity: 0 }}
          animate={{ cx: 35, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        
        {/* Center circle - starts from above and moves to position */}
        <motion.circle
          cx="50"
          cy="50"
          r="20"
          stroke="#7FCCC1"
          strokeWidth="4"
          fill="none"
          initial={{ cy: -20, opacity: 0 }}
          animate={{ cy: 50, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        />
        
        {/* Right circle - starts from right and moves to position */}
        <motion.circle
          cx="65"
          cy="50"
          r="20"
          stroke="#6B9D96"
          strokeWidth="4"
          fill="none"
          initial={{ cx: 120, opacity: 0 }}
          animate={{ cx: 65, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        />
      </svg>
      
      <motion.div
        className="absolute bottom-16 text-center"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <h3 className="text-primary">Mesh</h3>
      </motion.div>
    </div>
  );
}
