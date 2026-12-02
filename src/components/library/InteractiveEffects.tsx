import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface CursorGlowTrailProps {
  glowColor?: string;
  className?: string;
  children: React.ReactNode;
}

export function CursorGlowTrail({
  glowColor = 'rgba(99, 102, 241, 0.25)',
  className,
  children,
}: CursorGlowTrailProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  const prefersReduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !areaRef.current) return;
    const rect = areaRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={areaRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((p) => ({ ...p, active: false }))}
      className={cn(
        'relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116]',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: !prefersReduced && coords.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export interface InteractiveTiltBadgeProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function InteractiveTiltBadge({
  title,
  subtitle,
  className,
}: InteractiveTiltBadgeProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { scale: 1.03, rotate: -0.75 }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className={cn(
        'inline-flex flex-col gap-0.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 shadow-xs cursor-default',
        className
      )}
    >
      <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
        {title}
      </span>
      {subtitle && (
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {subtitle}
        </span>
      )}
    </motion.div>
  );
}
