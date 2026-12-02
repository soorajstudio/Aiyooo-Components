import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

const DEFAULT_IMAGES = [
  'https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/4/4d/Avengers_Infinity_War_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png',
  'https://upload.wikimedia.org/wikipedia/en/3/37/Logan_2017_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/9/9e/Captain_America_The_Winter_Soldier_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/3/33/Guardians_of_the_Galaxy_%28film%29_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/7/7d/Thor_Ragnarok_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/0/0c/X-Men_Days_of_Future_Past_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/5/53/Captain_America_Civil_War_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/4/4c/Deadpool_%26_Wolverine_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/7/74/Guardians_of_the_Galaxy_Vol._3_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/a/a1/Doctor_Strange_%282016_film%29_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/7/74/Shang-Chi_and_the_Legend_of_the_Ten_Rings_poster.jpeg',
  'https://upload.wikimedia.org/wikipedia/en/4/4e/Spider-Man_2_USA_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/3/3e/X2_poster.jpg',
  'https://upload.wikimedia.org/wikipedia/en/3/37/Captain_America_The_First_Avenger_poster.jpg',
];

export interface Globe3DImageGalleryProps {
  images?: string[];
  radius?: number;
  cardCount?: number;
  autoRotate?: boolean;
  rotateOnScroll?: boolean;
  grayscaleOverlay?: number;
  fadeBrightness?: number;
  compact?: boolean;
  className?: string;
}

export function Globe3DImageGallery({
  images = DEFAULT_IMAGES,
  radius = 165,
  cardCount = 24,
  autoRotate = true,
  rotateOnScroll = true,
  grayscaleOverlay = 80,
  fadeBrightness = 0.6,
  compact = false,
  className,
}: Globe3DImageGalleryProps) {
  const prefersReduced = useReducedMotion();
  const [rotationY, setRotationY] = useState(0);
  const [rotationX, setRotationX] = useState(12);
  const [scrollOffset, setScrollOffset] = useState({ y: 0, x: 0 });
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

  useEffect(() => {
    if (!rotateOnScroll || prefersReduced) {
      setScrollOffset({ y: 0, x: 0 });
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      setScrollOffset({
        y: scrollY * 0.35,
        x: progress * 30,
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [rotateOnScroll, prefersReduced]);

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

  const totalRotY = rotationY + scrollOffset.y;
  const totalRotX = rotationX + scrollOffset.x;
  const normalizedProgress = (((totalRotY % 360) + 360) % 360) / 360;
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
          transform: `rotateX(${totalRotX}deg) rotateY(${totalRotY}deg)`,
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
                style={{
                  filter: isActive
                    ? 'grayscale(0%) brightness(1)'
                    : `grayscale(${grayscaleOverlay}%) brightness(${fadeBrightness})`,
                }}
                className="h-full w-full rounded-lg object-cover transition-all duration-300"
              />
            </div>
          );
        })}
      </div>

      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[10px] font-mono text-zinc-400 backdrop-blur-xs">
        {rotateOnScroll ? 'Scroll or drag to orbit' : 'Drag to orbit'} · {cards.length} cards
      </span>
    </div>
  );
}
