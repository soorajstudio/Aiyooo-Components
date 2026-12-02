import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Layers, Sparkles, X } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface MagneticCursorRingProps {
  ringColor?: string;
  label?: string;
  className?: string;
}

export function MagneticCursorRing({
  ringColor = '#8b5cf6',
  label = 'Hover targets inside',
  className,
}: MagneticCursorRingProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 120, y: 70, active: false, hovered: false });
  const prefersReduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!areaRef.current) return;
    const rect = areaRef.current.getBoundingClientRect();
    setPos((prev) => ({
      ...prev,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    }));
  };

  return (
    <div
      ref={areaRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false, hovered: false }))}
      className={cn(
        'relative flex h-44 w-full max-w-md flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-5 select-none',
        className
      )}
    >
      <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{label}</p>
      <div className="flex items-center gap-3">
        {['Explore', 'Inspect', 'Select'].map((item) => (
          <button
            key={item}
            type="button"
            onMouseEnter={() => setPos((p) => ({ ...p, hovered: true }))}
            onMouseLeave={() => setPos((p) => ({ ...p, hovered: false }))}
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors hover:border-violet-500/60"
          >
            {item}
          </button>
        ))}
      </div>
      {!prefersReduced && pos.active && (
        <motion.div
          aria-hidden="true"
          animate={{
            x: pos.x - (pos.hovered ? 20 : 14),
            y: pos.y - (pos.hovered ? 20 : 14),
            width: pos.hovered ? 40 : 28,
            height: pos.hovered ? 40 : 28,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          style={{ borderColor: ringColor }}
          className="pointer-events-none absolute top-0 left-0 rounded-full border-2 bg-violet-500/10"
        />
      )}
    </div>
  );
}

export interface KineticHeroSectionProps {
  badge?: string;
  headline?: string;
  ctaLabel?: string;
  className?: string;
}

export function KineticHeroSection({
  badge = 'New Release · v2.4',
  headline = 'Interfaces that move with intent.',
  ctaLabel = 'Get Started',
  className,
}: KineticHeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={cn(
        'relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-zinc-50 to-white dark:from-[#13131b] dark:to-[#0c0c10] p-6 text-center',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 h-36 w-72 -translate-x-1/2 rounded-full bg-violet-500/20 blur-2xl"
      />
      <motion.span
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[11px] font-medium text-violet-700 dark:text-violet-300"
      >
        <Sparkles className="h-3 w-3" />
        {badge}
      </motion.span>
      <motion.h3
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
      >
        {headline}
      </motion.h3>
      <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
        Composable hero stage with ambient radial depth and spring entrance.
      </p>
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-white px-4 py-2 text-xs font-medium text-white dark:text-zinc-950 transition-transform hover:scale-[1.02]"
        >
          {ctaLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export interface CurtainPageTransitionProps {
  accent?: string;
  className?: string;
}

const SCENES = [
  { id: 'overview', title: '01 · Overview', subtitle: 'Spatial layout & tokens' },
  { id: 'motion', title: '02 · Motion', subtitle: 'Spring & physics curves' },
  { id: 'ship', title: '03 · Deploy', subtitle: 'Zero-config edge bundle' },
];

export function CurtainPageTransition({
  accent = 'bg-violet-600',
  className,
}: CurtainPageTransitionProps) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const scene = SCENES[index];

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-4',
        className
      )}
    >
      <div className="relative h-28 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between"
          >
            <span className={cn('inline-block h-1.5 w-10 rounded-full', accent)} />
            <div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">{scene.title}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{scene.subtitle}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-mono text-zinc-500">Scene {index + 1} / {SCENES.length}</span>
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % SCENES.length)}
          className="rounded-md border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Next Transition
        </button>
      </div>
    </div>
  );
}

const GALLERY_ITEMS = [
  { id: 'g1', title: 'Prism Horizon', tone: 'from-violet-500/30 to-indigo-500/20' },
  { id: 'g2', title: 'Kinetic Glass', tone: 'from-cyan-500/30 to-blue-500/20' },
  { id: 'g3', title: 'Obsidian Mesh', tone: 'from-amber-500/30 to-rose-500/20' },
  { id: 'g4', title: 'Studio Grid', tone: 'from-emerald-500/30 to-teal-500/20' },
];

export function MasonryLightboxGallery({ className }: { className?: string }) {
  const [selected, setSelected] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <div className={cn('relative w-full max-w-md', className)}>
      <div className="grid grid-cols-2 gap-2.5">
        {GALLERY_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className={cn(
              'group relative flex items-end overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br p-3 text-left transition-transform hover:scale-[1.02]',
              item.tone,
              idx === 0 || idx === 3 ? 'h-24' : 'h-20'
            )}
          >
            <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
              {item.title}
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col justify-between rounded-xl border border-violet-500/40 bg-white/95 dark:bg-zinc-950/95 p-4 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-violet-600 dark:text-violet-400">Lightbox Preview</span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="rounded-md p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className={cn('my-2 flex-1 rounded-lg bg-gradient-to-br p-3', selected.tone)}>
              <p className="text-sm font-semibold text-zinc-950 dark:text-white">{selected.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const SHOWCASE_TABS = [
  { id: 'design', label: 'Design', metric: '99.9% Fidelity', desc: 'Token-driven surfaces with crisp contrast.' },
  { id: 'motion', label: 'Motion', metric: '60 FPS', desc: 'GPU-composited springs with reduced-motion fallback.' },
  { id: 'code', label: 'Export', metric: 'Zero Lock-in', desc: 'Copy-ready TypeScript + Tailwind components.' },
];

export function ProductStageShowcase({ className }: { className?: string }) {
  const [active, setActive] = useState(SHOWCASE_TABS[0]);

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-4',
        className
      )}
    >
      <div className="flex gap-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 p-1">
        {SHOWCASE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab)}
            className={cn(
              'flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
              active.id === tab.id
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-4">
        <span className="font-mono text-[11px] text-violet-600 dark:text-violet-400">{active.metric}</span>
        <p className="mt-1 text-sm font-semibold text-zinc-950 dark:text-white">{active.label} Stage</p>
        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{active.desc}</p>
      </div>
    </div>
  );
}

const BOOK_PAGES = [
  { title: 'Chapter I · Foundations', body: 'Grid rhythm, optical spacing, and typographic hierarchy.' },
  { title: 'Chapter II · Motion', body: 'Spring stiffness, damping ratios, and spatial continuity.' },
  { title: 'Chapter III · Systems', body: 'Scaling reusable UI primitives across product surfaces.' },
];

export function InteractiveFlipBook({ className }: { className?: string }) {
  const [page, setPage] = useState(0);
  const prefersReduced = useReducedMotion();
  const current = BOOK_PAGES[page];

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-4',
        className
      )}
    >
      <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
          <BookOpen className="h-3.5 w-3.5 text-violet-500" />
          Design Monograph
        </span>
        <span className="font-mono tabular-nums">Page {page + 1} / {BOOK_PAGES.length}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={prefersReduced ? false : { opacity: 0, rotateY: -12 }}
          animate={{ opacity: 1, rotateY: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, rotateY: 12 }}
          transition={{ duration: 0.25 }}
          className="mt-3 min-h-[88px] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-4"
        >
          <p className="text-sm font-semibold text-zinc-950 dark:text-white">{current.title}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{current.body}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-xs disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </button>
        <button
          type="button"
          disabled={page === BOOK_PAGES.length - 1}
          onClick={() => setPage((p) => Math.min(BOOK_PAGES.length - 1, p + 1))}
          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-xs disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function ScrollParallaxStage({ depth = 18, className }: { depth?: number; className?: string }) {
  const [offset, setOffset] = useState(0);

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-4',
        className
      )}
    >
      <div className="relative h-32 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-4">
        <div
          style={{ transform: `translateY(${offset * (depth * 0.4)}px)` }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.35),transparent_55%)] transition-transform duration-150"
        />
        <div
          style={{ transform: `translateY(${-offset * depth}px)` }}
          className="relative z-10 flex h-full flex-col justify-between transition-transform duration-150"
        >
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-mono text-violet-200">
            <Layers className="h-3 w-3" />
            Parallax Depth
          </span>
          <p className="text-sm font-semibold text-white">Multi-Layer Horizon</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-[11px] font-mono text-zinc-500">Scroll</span>
        <input
          type="range"
          min={-1}
          max={1}
          step={0.05}
          value={offset}
          onChange={(e) => setOffset(Number(e.target.value))}
          className="w-full accent-violet-600"
        />
      </div>
    </div>
  );
}

export function Spatial3DWebsiteStage({ className }: { className?: string }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const prefersReduced = useReducedMotion();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 14 });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ perspective: '900px' }}
      className={cn('w-full max-w-md', className)}
    >
      <div
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
        className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-white to-zinc-100 dark:from-[#151520] dark:to-[#0d0d12] p-4 shadow-lg transition-transform duration-150"
      >
        <div className="flex items-center gap-1.5 border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[10px] font-mono text-zinc-400">studio.3d</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg bg-violet-500/15 p-3">
            <p className="text-xs font-semibold text-zinc-900 dark:text-white">3D Spatial Hero</p>
            <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Move pointer to tilt stage</p>
          </div>
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 p-3 flex items-center justify-center">
            <span className="text-xs font-mono text-violet-600 dark:text-violet-400">Z+24</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const PORTFOLIO_PROJECTS = [
  { name: 'Aether OS', role: 'Design System', year: '2026' },
  { name: 'Kinetix Lab', role: 'WebGL & Motion', year: '2025' },
  { name: 'Monolith UI', role: 'Product Direction', year: '2025' },
];

export function MinimalPortfolioGrid({ className }: { className?: string }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div
      className={cn(
        'w-full max-w-md divide-y divide-zinc-200 dark:divide-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116]',
        className
      )}
    >
      {PORTFOLIO_PROJECTS.map((proj) => (
        <div
          key={proj.name}
          onMouseEnter={() => setHovered(proj.name)}
          onMouseLeave={() => setHovered(null)}
          className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
        >
          <div>
            <p className="text-sm font-semibold text-zinc-950 dark:text-white">{proj.name}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{proj.role}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-zinc-400">{proj.year}</span>
            <ArrowUpRight
              className={cn(
                'h-4 w-4 transition-transform',
                hovered === proj.name ? 'translate-x-0.5 -translate-y-0.5 text-violet-500' : 'text-zinc-400'
              )}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EditorialStudioClone({
  studioName = 'ATELIER 26',
  className,
}: {
  studioName?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0e0e13] p-5',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <span className="font-display text-xs font-bold tracking-[0.18em] text-zinc-950 dark:text-white">
          {studioName}
        </span>
        <span className="text-[11px] font-mono text-zinc-500">INDEX · 04</span>
      </div>
      <h4 className="mt-4 font-display text-lg font-bold leading-snug tracking-tight text-zinc-950 dark:text-white">
        Human-centered digital systems &amp; kinetic brand architecture.
      </h4>
      <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <span>Selected Works (12)</span>
        <span className="inline-flex items-center gap-1 font-medium text-zinc-900 dark:text-zinc-200">
          View Archive <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}
