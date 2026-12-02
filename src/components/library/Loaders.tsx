import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface OrbitalPulseLoaderProps {
  size?: number;
  label?: string;
  className?: string;
}

export function OrbitalPulseLoader({
  size = 44,
  label = 'Loading',
  className,
}: OrbitalPulseLoaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="status"
      aria-label={label}
      className={cn('inline-flex flex-col items-center gap-3', className)}
    >
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <motion.span
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-zinc-200 dark:border-zinc-800 border-t-violet-500 border-r-blue-500"
        />
        <motion.span
          animate={
            prefersReduced
              ? undefined
              : { scale: [0.85, 1.15, 0.85], opacity: [0.6, 1, 0.6] }
          }
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="h-2.5 w-2.5 rounded-full bg-violet-500"
        />
      </div>
      {label && (
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {label}
        </span>
      )}
    </div>
  );
}

export interface MorphingBarLoaderProps {
  bars?: number;
  className?: string;
}

export function MorphingBarLoader({
  bars = 5,
  className,
}: MorphingBarLoaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="status"
      aria-label="Processing"
      className={cn('inline-flex items-end gap-1.5 h-8', className)}
    >
      {Array.from({ length: bars }).map((_, index) => (
        <motion.span
          key={index}
          animate={
            prefersReduced
              ? { scaleY: 0.6 }
              : { scaleY: [0.35, 1, 0.35] }
          }
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.1,
          }}
          style={{ originY: 1 }}
          className="h-7 w-1.5 rounded-sm bg-gradient-to-t from-violet-600 to-blue-500"
        />
      ))}
    </div>
  );
}
