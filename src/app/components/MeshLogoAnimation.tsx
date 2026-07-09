import { motion } from 'motion/react';
import { useEffect } from 'react';

interface MeshLogoAnimationProps {
  onComplete: () => void;
  duration?: number;
}

export function MeshLogoAnimation({ onComplete, duration = 1000 }: MeshLogoAnimationProps) {
  const animationDuration = duration / 1000; // Convert to seconds

  useEffect(() => {
    // Call onComplete after the full duration
    const timer = setTimeout(onComplete, duration);
    return () => clearTimeout(timer);
  }, [duration, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 1.2, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center gap-3"
      >
        {/* Mesh Logo - using the mint/teal color */}
        <motion.div
          className="relative w-24 h-24"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: animationDuration * 0.8,
            ease: "easeInOut",
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Interlocking circles representing "mesh" */}
            <circle
              cx="35"
              cy="50"
              r="20"
              stroke="#6B9D96"
              strokeWidth="4"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r="20"
              stroke="#7FCCC1"
              strokeWidth="4"
              fill="none"
            />
            <circle
              cx="65"
              cy="50"
              r="20"
              stroke="#6B9D96"
              strokeWidth="4"
              fill="none"
            />
          </svg>
        </motion.div>
        <motion.h2
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-primary"
        >
          Mesh
        </motion.h2>
      </motion.div>
    </motion.div>
  );
}
