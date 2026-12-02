import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'motion/react';
import { cn } from '../../utils/cn';

export interface AnimatedButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'violet' | 'cobalt' | 'obsidian';
  sheen?: boolean;
  children: React.ReactNode;
}

export function AnimatedButton({
  variant = 'violet',
  sheen = true,
  className,
  children,
  ...props
}: AnimatedButtonProps) {
  const prefersReduced = useReducedMotion();

  const variantClasses = {
    violet:
      'bg-violet-600 hover:bg-violet-500 text-white border-violet-400/30 shadow-sm shadow-violet-900/20',
    cobalt:
      'bg-blue-600 hover:bg-blue-500 text-white border-blue-400/30 shadow-sm shadow-blue-900/20',
    obsidian:
      'bg-zinc-900 hover:bg-zinc-800 text-zinc-50 border-zinc-700/80 dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-950 dark:border-zinc-300',
  };

  return (
    <motion.button
      whileHover={prefersReduced ? undefined : { y: -1, scale: 1.015 }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        className
      )}
      {...(props as any)}
    >
      {sheen && !prefersReduced && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

export interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: React.ReactNode;
}

export function MagneticButton({
  strength = 0.35,
  className,
  children,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const springConfig = { stiffness: 260, damping: 18, mass: 0.5 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={buttonRef}
      style={prefersReduced ? undefined : { x, y }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-violet-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500',
        hovered && 'shadow-md shadow-violet-500/10',
        className
      )}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
