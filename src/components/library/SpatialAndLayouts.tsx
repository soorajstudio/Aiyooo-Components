import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface SpatialShowcaseCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  caption: string;
  className?: string;
}

export function SpatialShowcaseCard({
  imageSrc,
  imageAlt,
  title,
  caption,
  className,
}: SpatialShowcaseCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const prefersReduced = useReducedMotion();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 14 });
  };

  return (
    <div style={{ perspective: '1100px' }}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        animate={prefersReduced ? undefined : { rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={cn(
          'relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950',
          className
        )}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          className="h-52 w-full object-cover opacity-90 transition-transform duration-300"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
        />
        <div
          style={{ transform: 'translateZ(24px)' }}
          className="absolute inset-x-0 bottom-0 p-5"
        >
          <p className="text-base font-semibold text-white">{title}</p>
          <p className="mt-1 text-xs text-zinc-300">{caption}</p>
        </div>
      </motion.div>
    </div>
  );
}

export interface ParallaxDepthLayerProps {
  depth?: number;
  className?: string;
  children: React.ReactNode;
}

export function ParallaxDepthLayer({
  depth = 18,
  className,
  children,
}: ParallaxDepthLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * depth, y: ny * depth });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className={cn(
        'relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#111116] p-6',
        className
      )}
    >
      <motion.div
        animate={prefersReduced ? undefined : { x: offset.x, y: offset.y }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export interface AsymmetricBentoGridProps {
  className?: string;
  children: React.ReactNode;
}

export function AsymmetricBentoGrid({
  className,
  children,
}: AsymmetricBentoGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[minmax(160px,auto)]',
        className
      )}
    >
      {children}
    </div>
  );
}

export interface SplitShowcasePanelProps {
  title: string;
  description: string;
  media: React.ReactNode;
  className?: string;
}

export function SplitShowcasePanel({
  title,
  description,
  media,
  className,
}: SplitShowcasePanelProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] md:grid-cols-2',
        className
      )}
    >
      <div className="flex flex-col justify-center p-6">
        <h4 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          {title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>
      <div className="relative min-h-[180px] border-t border-zinc-200 dark:border-zinc-800 md:border-t-0 md:border-l">
        {media}
      </div>
    </div>
  );
}
