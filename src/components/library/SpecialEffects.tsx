import React from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface AnimatedBorderFrameProps {
  className?: string;
  children: React.ReactNode;
}

export function AnimatedBorderFrame({
  className,
  children,
}: AnimatedBorderFrameProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl p-[1.5px] bg-zinc-200 dark:bg-zinc-800',
        className
      )}
    >
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[100%] animate-aiyooo-border-spin bg-[conic-gradient(from_0deg,transparent_0_280deg,#7c3aed_320deg,#3b82f6_360deg)]"
        />
      )}
      <div className="relative z-10 h-full w-full rounded-[10.5px] bg-white dark:bg-[#111116] p-6">
        {children}
      </div>
    </div>
  );
}

export interface ShimmerSweepBeamProps {
  label?: string;
  className?: string;
  children?: React.ReactNode;
}

export function ShimmerSweepBeam({
  label,
  className,
  children,
}: ShimmerSweepBeamProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-6',
        className
      )}
    >
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-aiyooo-shimmer bg-gradient-to-r from-transparent via-violet-500/15 to-transparent"
        />
      )}
      <div className="relative z-10">
        {label && (
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {label}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
