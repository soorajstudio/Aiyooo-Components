import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface AuroraGridBackgroundProps {
  intensity?: 'subtle' | 'vivid';
  className?: string;
  children?: React.ReactNode;
}

export function AuroraGridBackground({
  intensity = 'subtle',
  className,
  children,
}: AuroraGridBackgroundProps) {
  const prefersReduced = useReducedMotion();
  const alphaClass = intensity === 'vivid' ? 'opacity-45' : 'opacity-25';

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0B0B10]',
        className
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-studio-grid" />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { x: [-20, 20, -20], y: [-10, 15, -10] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className={cn(
          'pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-violet-600/35 blur-3xl',
          alphaClass
        )}
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { x: [20, -20, 20], y: [15, -15, 15] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className={cn(
          'pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl',
          alphaClass
        )}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export interface RadialMeshBackgroundProps {
  accent?: 'violet' | 'cobalt';
  className?: string;
  children?: React.ReactNode;
}

export function RadialMeshBackground({
  accent = 'violet',
  className,
  children,
}: RadialMeshBackgroundProps) {
  const radialColor =
    accent === 'violet'
      ? 'rgba(124, 58, 237, 0.22)'
      : 'rgba(59, 130, 246, 0.22)';

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0B0B10]',
        className
      )}
      style={{
        backgroundImage: `radial-gradient(600px circle at 50% 0%, ${radialColor}, transparent 70%)`,
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
