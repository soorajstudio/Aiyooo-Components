import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Box,
  Compass,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  CATEGORY_METADATA,
  COMPONENTS_REGISTRY,
} from '../data/componentsRegistry';
import { filterComponents } from '../utils/catalog';
import { ComponentPreviewRenderer } from '../components/registry/ComponentPreviewRenderer';
import {
  AnimatedButton,
  MagneticButton,
} from '../components/library/Buttons';
import { SpotlightCard, ThreeDCard } from '../components/library/Cards';
import { GradientText, TextReveal } from '../components/library/TextAnimations';
import { AuroraGridBackground } from '../components/library/Backgrounds';
import { ElasticTabs, FloatingDockNav } from '../components/library/Navigation';
import { OrbitalPulseLoader } from '../components/library/Loaders';

gsap.registerPlugin(ScrollTrigger);

const BENEFITS = [
  {
    index: '01',
    title: 'Copy and use',
    body: 'Self-contained TypeScript components with minimal dependencies. Copy directly into your repository without heavy package lock-in.',
  },
  {
    index: '02',
    title: 'Fully customizable',
    body: 'Built on Tailwind CSS utility layers and clean prop interfaces so every spacing, color, and motion curve adapts to your brand.',
  },
  {
    index: '03',
    title: 'Developer-friendly',
    body: 'Strict TypeScript types, predictable prop defaults, semantic HTML, and modular file boundaries you can audit in seconds.',
  },
  {
    index: '04',
    title: 'Responsive by design',
    body: 'Fluid grids, pointer-safe touch fallbacks, and adaptive layouts tested from 390px mobile screens up to 1440px studio displays.',
  },
  {
    index: '05',
    title: 'Smooth animations',
    body: 'Choreographed with Framer Motion springs and GSAP timelines using compositor-only transforms and prefers-reduced-motion guards.',
  },
  {
    index: '06',
    title: 'Production-oriented code',
    body: 'Accessible keyboard focus states, aria semantics, and clean light/dark theme pairing engineered for shipping real software.',
  },
];

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();
  const featured = filterComponents(COMPONENTS_REGISTRY, {
    featuredOnly: true,
  });
  const [showcaseMode, setShowcaseMode] = useState('studio');
  const [heroClicks, setHeroClicks] = useState(0);
  const benefitsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'AIYOOO Components — Build Beyond Ordinary UI';
  }, []);

  useEffect(() => {
    if (prefersReduced || !benefitsRef.current) return;
    const cards = benefitsRef.current.querySelectorAll('.benefit-cell');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: benefitsRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, benefitsRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div className="relative">
      {/* B. Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#09090D]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-studio-grid opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-violet-600/12 dark:bg-violet-600/18 blur-[120px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-violet-600 dark:text-violet-400">
                AIYOOO Components · Build Beyond Ordinary UI
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Interfaces That Move{' '}
                <GradientText>Beyond Ordinary.</GradientText>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                Discover beautifully crafted React components, interactive
                animations and creative UI experiences. Build extraordinary
                interfaces without starting from scratch.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/docs"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/components"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  Explore Components
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="tabular-nums">{COMPONENTS_REGISTRY.length} Interactive Components</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>{CATEGORY_METADATA.length} Curated Categories</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>TypeScript &amp; Tailwind CSS</span>
              </div>
            </div>

            {/* Live interactive visual demonstration stage */}
            <div className="lg:col-span-6">
              <AuroraGridBackground intensity="subtle" className="p-5 sm:p-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="sm:col-span-2"
                  >
                    <SpotlightCard className="p-5">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Interactive Preview
                          </p>
                          <p className="mt-0.5 font-display text-sm font-semibold text-zinc-950 dark:text-white">
                            Spotlight &amp; Trigger Composition
                          </p>
                        </div>
                        <AnimatedButton
                          variant="violet"
                          onClick={() => setHeroClicks((c) => c + 1)}
                          className="px-4 py-2 text-xs"
                        >
                          <span>
                            {heroClicks > 0 ? `Tested (${heroClicks})` : 'Run Action'}
                          </span>
                        </AnimatedButton>
                      </div>
                    </SpotlightCard>
                  </motion.div>

                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ThreeDCard tiltIntensity={10} className="p-4">
                      <img
                        src="/src/assets/images/spatial_prism_surface_1796034232461.jpg"
                        alt="Refracted obsidian geometric prisms"
                        referrerPolicy="no-referrer"
                        className="h-24 w-full rounded-lg object-cover"
                      />
                      <p className="mt-3 font-display text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                        3D Perspective Card
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                        Pointer-mapped tilt
                      </p>
                    </ThreeDCard>
                  </motion.div>

                  <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Spring Controls
                      </span>
                      <OrbitalPulseLoader size={24} label="" />
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <ElasticTabs
                        layoutId="hero-elastic-tabs"
                        tabs={[
                          { id: 'motion', label: 'Motion' },
                          { id: 'gsap', label: 'GSAP' },
                        ]}
                      />
                      <MagneticButton strength={0.35} className="w-full py-2 text-xs">
                        Magnetic Pull Button
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </AuroraGridBackground>
            </div>
          </div>
        </div>
      </section>

      {/* C. Featured Components */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl text-balance">
              Featured Components
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
              Interactive primitives built with Framer Motion and GSAP. Every
              card below is a live, functioning component—hover, click, and
              explore its source code.
            </p>
          </div>
          <Link
            to="/components"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 dark:text-violet-400 hover:text-violet-500 whitespace-nowrap shrink-0"
          >
            <span>Browse all {COMPONENTS_REGISTRY.length} components</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <div
              key={item.slug}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111116] transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <div className="flex min-h-[210px] items-center justify-center border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-[#0B0B10] p-6">
                <ComponentPreviewRenderer slug={item.slug} compact />
              </div>
              <div className="flex items-end justify-between gap-4 p-5">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-zinc-950 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.summary}
                  </p>
                </div>
                <Link
                  to={`/components/${item.slug}`}
                  aria-label={`View details for ${item.name}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>View details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* D. Component Categories */}
      <section className="border-y border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#0D0D12]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl text-balance">
              {CATEGORY_METADATA.length} Component Categories
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
              Organized by interface role so engineers can jump straight to
              triggers, spatial cards, kinetic typography, or layout scaffolds.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORY_METADATA.map((cat) => {
              const count = COMPONENTS_REGISTRY.filter(
                (c) => c.category === cat.id
              ).length;
              return (
                <Link
                  key={cat.id}
                  to={`/components?category=${encodeURIComponent(cat.id)}`}
                  className="group flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111116] p-5 transition-colors hover:border-violet-500/60"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {cat.id}
                      </h3>
                      <span className="font-mono text-xs text-zinc-400 tabular-nums">
                        {count}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {cat.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                    Explore
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Why AIYOOO Components? */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl text-balance">
            Why AIYOOO Components?
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            Engineered as clean, auditable React modules rather than opaque
            black-box dependencies.
          </p>
        </div>

        <div
          ref={benefitsRef}
          className="mt-10 grid grid-cols-1 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800 md:grid-cols-3 md:divide-y-0"
        >
          {BENEFITS.map((item, idx) => (
            <div
              key={item.index}
              className={`benefit-cell p-6 sm:p-8 ${
                idx % 3 !== 2
                  ? 'md:border-r md:border-zinc-200 dark:md:border-zinc-800'
                  : ''
              } ${
                idx < 3
                  ? 'md:border-b md:border-zinc-200 dark:md:border-zinc-800'
                  : ''
              }`}
            >
              <span className="font-mono text-xs text-violet-600 dark:text-violet-400 tabular-nums">
                {item.index}.
              </span>
              <h3 className="mt-2 font-display text-base font-semibold text-zinc-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* F. Live Showcase */}
      <section className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#0D0D12]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl text-balance">
                Live Interactive Showcase
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
                Multiple AIYOOO components composed together inside a live
                workspace. Switch scenes to test navigation, reveal timing, and
                3D surfaces interacting in real time.
              </p>
            </div>
            <ElasticTabs
              layoutId="home-showcase-tabs"
              activeTab={showcaseMode}
              onChange={setShowcaseMode}
              tabs={[
                { id: 'studio', label: 'Studio Scene' },
                { id: 'motion', label: 'Motion Lab' },
                { id: 'spatial', label: 'Spatial Card' },
              ]}
            />
          </div>

          <div className="mt-8">
            <AuroraGridBackground intensity="subtle" className="p-6 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6 space-y-5">
                  <TextReveal
                    key={showcaseMode}
                    text={
                      showcaseMode === 'studio'
                        ? 'Composable motion primitives built for real product teams.'
                        : showcaseMode === 'motion'
                          ? 'Choreographed GSAP entrances paired with spring interactions.'
                          : 'Perspective depth cards with crisp hairline elevation.'
                    }
                    className="font-display text-2xl font-bold text-zinc-950 dark:text-white sm:text-3xl"
                  />
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Combine FloatingDockNav, SpotlightCard, TextReveal, and
                    AnimatedButton without layout conflicts or theme mismatches.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <AnimatedButton
                      variant="violet"
                      onClick={() => navigate('/showcase')}
                    >
                      <span>Open Full Showcase</span>
                      <ArrowRight className="h-4 w-4" />
                    </AnimatedButton>
                    <FloatingDockNav
                      items={[
                        { id: 'compass', label: 'Explore', icon: <Compass className="h-4 w-4" /> },
                        { id: 'layers', label: 'Layers', icon: <Layers className="h-4 w-4" /> },
                        { id: 'box', label: '3D Stage', icon: <Box className="h-4 w-4" /> },
                        { id: 'cli', label: 'CLI', icon: <Terminal className="h-4 w-4" /> },
                        { id: 'fx', label: 'Effects', icon: <Sparkles className="h-4 w-4" /> },
                      ]}
                    />
                  </div>
                </div>

                <div className="lg:col-span-6">
                  {showcaseMode === 'spatial' ? (
                    <ThreeDCard tiltIntensity={14} className="p-5">
                      <img
                        src="/src/assets/images/template_editorial_stage_1796034234880.jpg"
                        alt="Minimalist architectural design studio"
                        referrerPolicy="no-referrer"
                        className="h-56 w-full rounded-lg object-cover"
                      />
                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <p className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
                            Architectural Stage
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Hardware-accelerated 3D surface
                          </p>
                        </div>
                        <Link
                          to="/components/3d-card"
                          className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
                        >
                          Inspect 3D Card
                        </Link>
                      </div>
                    </ThreeDCard>
                  ) : (
                    <SpotlightCard className="p-6">
                      <img
                        src="/src/assets/images/studio_waveform_mesh_1796034233202.jpg"
                        alt="Anodized aluminum acoustic baffle surface"
                        referrerPolicy="no-referrer"
                        className="h-44 w-full rounded-lg object-cover"
                      />
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                            {showcaseMode === 'motion'
                              ? 'Motion Timing Composition'
                              : 'Spotlight Surface Panel'}
                          </p>
                          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                            Move pointer across surface to trigger radial tracking.
                          </p>
                        </div>
                        <OrbitalPulseLoader size={34} label="" />
                      </div>
                    </SpotlightCard>
                  )}
                </div>
              </div>
            </AuroraGridBackground>
          </div>
        </div>
      </section>

      {/* G. CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] px-6 py-14 text-center sm:px-12">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
            Your Next Great Interface Starts Here.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            Browse every interactive primitive, test live props, and copy clean
            TypeScript code directly into your React project.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/components"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Explore Components</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/docs"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 transition-colors"
            >
              Read Documentation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
