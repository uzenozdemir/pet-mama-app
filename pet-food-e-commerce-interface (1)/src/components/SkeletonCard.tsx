import { motion } from 'framer-motion';

interface SkeletonCardProps {
  count?: number;
}

export default function SkeletonCard({ count = 4 }: SkeletonCardProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.05 }}
          className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-sm"
        >
          {/* Image skeleton */}
          <div className="aspect-square bg-slate-200 dark:bg-slate-700 animate-pulse" />

          {/* Content skeleton */}
          <div className="p-4 space-y-3">
            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="w-20 h-3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
              <div className="w-12 h-3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            </div>

            {/* Brand */}
            <div className="w-16 h-2.5 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />

            {/* Name */}
            <div className="w-full h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            <div className="w-2/3 h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />

            {/* Weight */}
            <div className="w-12 h-3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />

            {/* Price */}
            <div className="flex items-center gap-2">
              <div className="w-20 h-6 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
              <div className="w-16 h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            </div>

            {/* Subscription hint */}
            <div className="w-full h-6 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />

            {/* Button */}
            <div className="w-full h-10 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
          </div>
        </motion.div>
      ))}
    </>
  );
}
