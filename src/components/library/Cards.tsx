import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface SpotlightCardProps {
  spotlightColor?: string;
  spotlightRadius?: number;
  className?: string;
  children: React.ReactNode;
}

export function SpotlightCard({
  spotlightColor = 'rgba(139, 92, 246, 0.22)',
  spotlightRadius = 320,
  className,
  children,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        'relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111116] p-6 transition-colors duration-200',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: prefersReduced ? 0 : opacity,
          background: `radial-gradient(${spotlightRadius}px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export interface ThreeDCardProps {
  tiltIntensity?: number;
  glare?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function ThreeDCard({
  tiltIntensity = 12,
  glare = true,
  className,
  children,
}: ThreeDCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setRotate({
      x: (0.5 - py) * tiltIntensity * 2,
      y: (px - 0.5) * tiltIntensity * 2,
    });
    setGlarePos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div style={{ perspective: '1000px' }} className="w-full">
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          prefersReduced
            ? undefined
            : { rotateX: rotate.x, rotateY: rotate.y }
        }
        transition={{ type: 'spring', stiffness: 280, damping: 24, mass: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={cn(
          'relative rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-6',
          className
        )}
      >
        {glare && !prefersReduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300"
            style={{
              opacity: glarePos.active ? 0.45 : 0,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.18), transparent 60%)`,
            }}
          />
        )}
        <div style={{ transform: 'translateZ(20px)' }}>{children}</div>
      </motion.div>
    </div>
  );
}
