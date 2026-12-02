import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

const DEFAULT_IMAGES = [
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/xtra-group6.jpg?v=1764351424',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/dp-pack2.jpg?v=1764343183',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/cc-dp.jpg?v=1764280792',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/cc-serum.jpg?v=1764279474',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/cc-col-square.webp?v=1762416360',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/dp-bag-square-01-01.webp?v=1757416671',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/dermd-products.png?v=1753033534',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/candle-square-05-01.webp?v=1750833640',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/cps-square-01-01.webp?v=1748419375',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/exf-square-02.jpg?v=1750856965',
  'https://cdn.shopify.com/s/files/1/0185/5999/1872/files/fes-square-02.webp?v=1748941779',
];

export interface Globe3DImageGalleryProps {
  images?: string[];
  radius?: number;
  cardCount?: number;
  autoRotate?: boolean;
  compact?: boolean;
  className?: string;
}

export function Globe3DImageGallery({
  images = DEFAULT_IMAGES,
  radius = 165,
  cardCount = 20,
  autoRotate = true,
  compact = false,
  className,
}: Globe3DImageGalleryProps) {
  const prefersReduced = useReducedMotion();
  const [rotationY, setRotationY] = useState(0);
  const [rotationX, setRotationX] = useState(12);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; rotY: number; rotX: number } | null>(null);

  const effectiveRadius = compact ? Math.min(radius, 130) : radius;

  const cards = useMemo(() => {
    const pool = images.length > 0 ? images : DEFAULT_IMAGES;
    const items = Array.from({ length: cardCount }, (_, i) => pool[i % pool.length]);

    return items.map((src, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / items.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = effectiveRadius * Math.cos(theta) * Math.sin(phi);
      const y = effectiveRadius * Math.sin(theta) * Math.sin(phi);
      const z = effectiveRadius * Math.cos(phi);

      const rotY = Math.atan2(x, z) * (180 / Math.PI);
      const rotX = Math.asin(-y / effectiveRadius) * (180 / Math.PI);

      return { src, x, y, z, rotY, rotX, index: i };
    });
  }, [images, cardCount, effectiveRadius]);

  useEffect(() => {
    if (!autoRotate || isDragging || prefersReduced) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setRotationY((prev) => (prev + dt * 22) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate, isDragging, prefersReduced]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotY: rotationY,
      rotX: rotationX,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setRotationY(dragStartRef.current.rotY + dx * 0.45);
    setRotationX(Math.max(-35, Math.min(35, dragStartRef.current.rotX - dy * 0.3)));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const normalizedProgress = (((rotationY % 360) + 360) % 360) / 360;
  const focusIndex = Math.floor(normalizedProgress * cards.length);

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={cn(
        'relative flex w-full select-none items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-[#0a0a0b] cursor-grab active:cursor-grabbing',
        compact ? 'h-64' : 'h-96',
        className
      )}
      style={{ perspective: '1000px' }}
    >
      {/* Clinical Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient Network Lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,50 Q25,30 50,50 T100,50"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="0.25"
          fill="none"
        />
        <path
          d="M20,0 L80,100"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="0.25"
          fill="none"
        />
      </svg>

      {/* 3D Fibonacci Sphere */}
      <div
        className="relative h-0 w-0"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
          transition: isDragging ? 'none' : 'transform 0.08s linear',
        }}
      >
        {cards.map((card) => {
          const isActive = Math.abs(card.index - focusIndex) < 2;
          const cardW = compact ? 54 : 74;
          const cardH = compact ? 74 : 102;
          return (
            <div
              key={card.index}
              style={{
                width: `${cardW}px`,
                height: `${cardH}px`,
                left: `${-cardW / 2}px`,
                top: `${-cardH / 2}px`,
                transformStyle: 'preserve-3d',
                transform: `translate3d(${card.x}px, ${card.y}px, ${card.z}px) rotateY(${card.rotY}deg) rotateX(${card.rotX}deg)`,
                boxShadow:
                  '6px 6px 14px rgba(0,0,0,0.85), -3px -3px 8px rgba(255,255,255,0.02), inset 2px 2px 4px rgba(255,255,255,0.05), inset -2px -2px 4px rgba(0,0,0,0.6)',
              }}
              className={cn(
                'absolute rounded-xl border border-white/5 bg-[#18181b] p-1 transition-[filter] duration-300',
                isActive && 'drop-shadow-[0_0_14px_rgba(139,92,246,0.35)]'
              )}
            >
              <img
                src={card.src}
                alt={`Gallery item ${card.index + 1}`}
                loading="lazy"
                draggable={false}
                className={cn(
                  'h-full w-full rounded-lg object-cover transition-all duration-300',
                  isActive ? 'grayscale-0 brightness-100' : 'grayscale-[80%] brightness-60'
                )}
              />
            </div>
          );
        })}
      </div>

      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[10px] font-mono text-zinc-400 backdrop-blur-xs">
        Drag to orbit · {cards.length} cards
      </span>
    </div>
  );
}
