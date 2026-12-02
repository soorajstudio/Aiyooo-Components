import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

const ORBIT_SLIDES = [
  {
    title: 'One Piece',
    description:
      'One Piece is a Japanese manga series written and illustrated by Eiichiro Oda, serialized in Weekly Shōnen Jump since July 1997.',
    image: '/assets/gallery/spinning-orbit/op.jpg',
  },
  {
    title: 'Naruto',
    description:
      'Naruto follows Naruto Uzumaki, a young ninja who seeks recognition from his peers and dreams of becoming the Hokage.',
    image: '/assets/gallery/spinning-orbit/n.jpg',
  },
  {
    title: 'Dragon Balls',
    description:
      'Dragon Ball Z follows the adventures of Goku and the Z Warriors as they defend Earth with teamwork and determination.',
    image: '/assets/gallery/spinning-orbit/g.jpg',
  },
  {
    title: 'Demon Slayer',
    description:
      'Demon Slayer: Kimetsu no Yaiba is a Japanese manga series written and illustrated by Koyoharu Gotouge.',
    image: '/assets/gallery/spinning-orbit/ds.jpg',
  },
];

export interface OrbitalCarouselGalleryProps {
  autoplay?: boolean;
  speed?: number;
  compact?: boolean;
  className?: string;
}

export function OrbitalCarouselGallery({
  autoplay = true,
  speed = 5,
  compact = false,
  className,
}: OrbitalCarouselGalleryProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [angle, setAngle] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = ORBIT_SLIDES.length;
  const step = -360 / count;
  const clampedSpeed = Math.max(1, Math.min(10, speed));
  const transitionMs = Math.max(250, 1250 - clampedSpeed * 95);
  const autoplayMs = Math.max(900, 4800 - clampedSpeed * 380);

  const goToSlide = (nextRaw: number) => {
    const next = ((nextRaw % count) + count) % count;
    if (next === activeIndex) return;
    const half = count / 2;
    let delta = 0;
    const d1 = next - activeIndex;
    const d2 = next - activeIndex + count;
    const d3 = next - activeIndex - count;
    if (Math.abs(d1) <= half) delta = step * d1;
    else if (Math.abs(d2) <= half) delta = step * d2;
    else delta = step * d3;

    setAngle((prev) => prev + delta);
    setActiveIndex(next);
  };

  useEffect(() => {
    if (!autoplay || paused || prefersReduced) return;
    const id = window.setTimeout(() => {
      goToSlide(activeIndex + 1);
    }, autoplayMs);
    return () => window.clearTimeout(id);
  }, [autoplay, paused, prefersReduced, activeIndex, autoplayMs]);

  const current = ORBIT_SLIDES[activeIndex];
  const orbitSize = compact ? 170 : 250;
  const activeSize = compact ? 88 : 132;
  const dotSize = compact ? 12 : 16;
  const orbitRadius = orbitSize / 2;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn(
        'flex w-full items-center gap-4',
        compact ? 'justify-center py-1' : 'justify-between pr-4 sm:pr-8',
        className
      )}
    >
      {/* Half-circle clipped orbital stage */}
      <div
        style={{
          width: orbitRadius + activeSize / 2 + 12,
          height: orbitSize + 36,
        }}
        className="relative shrink-0 overflow-hidden flex items-center"
      >
        {/* Circle centered on the left edge so only the right half is visible */}
        <div
          style={{
            width: orbitSize,
            height: orbitSize,
            marginLeft: -orbitRadius,
          }}
          className="relative shrink-0 flex items-center justify-center"
        >
          {/* Dashed orbit track */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-dashed border-zinc-400/40 dark:border-zinc-700"
          />

          {/* Rotating ring */}
          <div
            style={{
              width: orbitSize,
              height: orbitSize,
              transform: `rotate(${angle}deg)`,
              transition: prefersReduced
                ? 'none'
                : `transform ${transitionMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
            className="relative"
          >
            {ORBIT_SLIDES.map((slide, i) => {
              const deg = (360 / count) * i;
              const isActive = i === activeIndex;
              const size = isActive ? activeSize : dotSize;
              return (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => goToSlide(i)}
                  aria-label={`Select ${slide.title}`}
                  style={{
                    width: size,
                    height: size,
                    left: '50%',
                    top: '50%',
                    marginLeft: -size / 2,
                    marginTop: -size / 2,
                    transform: `rotate(${deg}deg) translate(${orbitRadius}px) rotate(${-deg - angle}deg)`,
                    transition: prefersReduced
                      ? 'none'
                      : `transform ${transitionMs}ms cubic-bezier(0.22, 1, 0.36, 1), width 350ms ease, height 350ms ease, margin 350ms ease`,
                  }}
                  className={cn(
                    'absolute overflow-hidden rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500',
                    isActive
                      ? 'z-20 border-2 border-violet-500 shadow-[0_0_24px_rgba(139,92,246,0.45)]'
                      : 'z-10 border border-zinc-400/60 dark:border-zinc-500 bg-zinc-300 dark:bg-zinc-600 hover:bg-violet-500 dark:hover:bg-violet-400'
                  )}
                >
                  {isActive && (
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Slide Info */}
      {!compact && (
        <div className="max-w-sm flex-1 text-center md:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-violet-500">
                0{activeIndex + 1} / 0{count}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {current.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-center md:justify-start gap-2">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label="Previous slide"
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 text-zinc-700 dark:text-zinc-300 hover:border-violet-500/60"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label="Next slide"
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 text-zinc-700 dark:text-zinc-300 hover:border-violet-500/60"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const RING_CARDS = [
  '/assets/gallery/spinning-ring/card-1.png',
  '/assets/gallery/spinning-ring/card-2.png',
  '/assets/gallery/spinning-ring/card-3.png',
  '/assets/gallery/spinning-ring/card-4.png',
  '/assets/gallery/spinning-ring/card-1.png',
  '/assets/gallery/spinning-ring/card-2.png',
  '/assets/gallery/spinning-ring/card-3.png',
  '/assets/gallery/spinning-ring/card-4.png',
];

export interface Ring3DCardCarouselProps {
  autoRotate?: boolean;
  speed?: number;
  radius?: number;
  tiltX?: number;
  compact?: boolean;
  className?: string;
}

export function Ring3DCardCarousel({
  autoRotate = true,
  speed = 18,
  radius = 240,
  tiltX = 14,
  compact = false,
  className,
}: Ring3DCardCarouselProps) {
  const prefersReduced = useReducedMotion();
  const [angleY, setAngleY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; startAngle: number } | null>(null);

  const effectiveRadius = compact ? Math.min(radius, 155) : radius;
  const cardW = compact ? 105 : 165;
  const cardH = compact ? 62 : 96;

  const stars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53) % 100}%`,
        opacity: 0.25 + ((i * 19) % 70) / 100,
      })),
    []
  );

  useEffect(() => {
    if (!autoRotate || isDragging || prefersReduced) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setAngleY((prev) => (prev + dt * speed) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate, speed, isDragging, prefersReduced]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, startAngle: angleY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    setAngleY(dragStartRef.current.startAngle + dx * 0.45);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ perspective: '2200px' }}
      className={cn(
        'relative flex w-full select-none items-center justify-center cursor-grab active:cursor-grabbing',
        compact ? 'h-56' : 'h-[340px]',
        className
      )}
    >
      {/* Subtle starfield particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {stars.map((s) => (
          <span
            key={s.id}
            style={{ left: s.left, top: s.top, opacity: s.opacity }}
            className="absolute h-[1.5px] w-[1.5px] rounded-full bg-zinc-400"
          />
        ))}
      </div>

      {/* 3D Cylindrical Ring */}
      <div
        style={{
          width: cardW,
          height: cardH,
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tiltX}deg) rotateY(${angleY}deg) rotateZ(10deg)`,
        }}
        className="relative"
      >
        {RING_CARDS.map((src, i) => (
          <div
            key={i}
            style={{
              width: cardW,
              height: cardH,
              transform: `rotateY(${i * 45}deg) translateZ(${effectiveRadius}px)`,
              backfaceVisibility: 'visible',
            }}
            className="absolute inset-0 overflow-hidden rounded-lg shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
          >
            <img
              src={src}
              alt={`Ring card ${i + 1}`}
              draggable={false}
              className="h-full w-full object-cover pointer-events-none"
            />
          </div>
        ))}
      </div>

      <span className="pointer-events-none absolute bottom-2 right-3 rounded-full border border-zinc-300/30 dark:border-white/10 bg-black/40 px-2.5 py-0.5 text-[10px] font-mono text-zinc-300 backdrop-blur-xs">
        Drag to spin · 8 cards
      </span>
    </div>
  );
}
