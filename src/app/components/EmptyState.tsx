import { motion } from 'motion/react';
import { EmptyStateAnimation } from './EmptyStateAnimation';

interface EmptyStateProps {
  onChangeFilters: () => void;
  onReviewSkipped: () => void;
}

export function EmptyState({ onChangeFilters, onReviewSkipped }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-full px-8 pb-32"
    >
      {/* Animated illustration */}
      <div className="mb-8">
        <EmptyStateAnimation />
      </div>

      {/* Heading */}
      <h2 className="text-center mb-3">
        Looks like everyone's out tonight — check back soon.
      </h2>

      {/* Subtitle */}
      <p className="text-center text-muted-foreground mb-12 max-w-sm">
        Try changing your filters so more people match your criteria—or check back later.
      </p>

      {/* Buttons */}
      <div className="w-full max-w-md space-y-3">
        <button
          onClick={onChangeFilters}
          className="w-full py-4 rounded-full bg-foreground text-background text-center"
        >
          Change filters
        </button>
        
        <button
          onClick={onReviewSkipped}
          className="w-full py-4 rounded-full bg-white border-2 border-border text-foreground text-center"
        >
          Review skipped profiles
        </button>
      </div>
    </motion.div>
  );
}
