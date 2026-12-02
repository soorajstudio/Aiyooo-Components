import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface GradientTextProps {
  colors?: string[];
  animate?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function GradientText({
  colors,
  animate = true,
  className,
  children,
}: GradientTextProps) {
  const prefersReduced = useReducedMotion();
  const customGradient = colors ? `linear-gradient(110deg, ${colors.join(', ')})` : undefined;

  return (
    <span
      className={cn(
        'inline-block bg-clip-text text-transparent font-display',
        !customGradient &&
          'bg-gradient-to-r from-violet-700 via-blue-600 to-purple-700 dark:from-violet-400 dark:via-sky-400 dark:to-purple-400',
        animate && !prefersReduced && 'animate-aiyooo-gradient',
        className
      )}
      style={{
        ...(customGradient ? { backgroundImage: customGradient } : {}),
        backgroundSize: animate ? '220% 220%' : '100% 100%',
      }}
    >
      {children}
    </span>
  );
}

export interface TextRevealProps {
  text: string;
  staggerMs?: number;
  replayKey?: number | string;
  className?: string;
}

export function TextReveal({
  text,
  staggerMs = 45,
  replayKey = 0,
  className,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !containerRef.current) return;
    const words = containerRef.current.querySelectorAll('.aiyooo-word');
    if (words.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: staggerMs / 1000,
          ease: 'power3.out',
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, staggerMs, replayKey, prefersReduced]);

  const words = text.split(' ');

  return (
    <div
      ref={containerRef}
      className={cn('flex flex-wrap gap-x-[0.3em] gap-y-1', className)}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
          <span className="aiyooo-word inline-block">{word}</span>
        </span>
      ))}
    </div>
  );
}
