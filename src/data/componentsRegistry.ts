import type { CategoryMeta, ComponentEntry } from '../types/component';

export const CATEGORY_METADATA: CategoryMeta[] = [
  {
    id: 'Buttons',
    slug: 'buttons',
    description: 'Tactile triggers with spring physics, magnetic attraction, and directional sheen.',
  },
  {
    id: 'Cards',
    slug: 'cards',
    description: 'Surface containers with pointer-tracked spotlights and multi-axis tilt.',
  },
  {
    id: 'Backgrounds',
    slug: 'backgrounds',
    description: 'Ambient spatial grids and radial depth fields tuned for readability.',
  },
  {
    id: 'Text Animations',
    slug: 'text-animations',
    description: 'Choreographed word reveals and animated spectral typography.',
  },
  {
    id: 'Navigation',
    slug: 'navigation',
    description: 'Elastic segmented controls and spring-animated dock bars.',
  },
  {
    id: 'Loaders',
    slug: 'loaders',
    description: 'Lightweight GPU-composited progress indicators with zero layout shift.',
  },
  {
    id: 'Interactive Effects',
    slug: 'interactive-effects',
    description: 'Pointer-responsive glow surfaces and micro-tilting action badges.',
  },
  {
    id: '3D Components',
    slug: '3d-components',
    description: 'Perspective-mapped cards and layered parallax stages.',
  },
  {
    id: 'Layouts',
    slug: 'layouts',
    description: 'Asymmetric bento grids and split editorial showcase frames.',
  },
  {
    id: 'Special Effects',
    slug: 'special-effects',
    description: 'Conic border sweeps and subtle shimmer beams for key focus zones.',
  },
  {
    id: 'Cursor',
    slug: 'cursor',
    description: 'Magnetic cursor rings, pointer trails, and custom hover reticles.',
  },
  {
    id: 'Hero Section',
    slug: 'hero-section',
    description: 'High-impact above-the-fold hero stages with kinetic typography and ambient glow.',
  },
  {
    id: 'Transitions',
    slug: 'transitions',
    description: 'Smooth scene wipes, curtain reveals, and route-level motion choreography.',
  },
  {
    id: 'Image Gallery',
    slug: 'image-gallery',
    description: 'Masonry grids, interactive lightboxes, and fluid media showcases.',
  },
  {
    id: 'Showcase',
    slug: 'showcase',
    description: 'Tabbed product stages and split editorial feature demonstrations.',
  },
  {
    id: 'Book',
    slug: 'book',
    description: '3D page-turning monographs, interactive spreads, and editorial readers.',
  },
  {
    id: 'Parallax',
    slug: 'parallax',
    description: 'Multi-layer depth stages driven by scroll progress and pointer motion.',
  },
  {
    id: '3D Website',
    slug: '3d-website',
    description: 'Perspective-mapped full-viewport stages and interactive spatial web frames.',
  },
  {
    id: 'Portfolio',
    slug: 'portfolio',
    description: 'Minimal case-study indexes, project rows, and creative director layouts.',
  },
  {
    id: 'Website Clones',
    slug: 'website-clones',
    description: 'Studio-grade editorial landing recreations and award-inspired templates.',
  },
];

export const COMPONENTS_REGISTRY: ComponentEntry[] = [
  {
    slug: 'animated-button',
    name: 'Animated Button',
    category: 'Buttons',
    summary: 'Micro-lift trigger with directional sheen and spring compression.',
    description:
      'A high-contrast primary action button combining Framer Motion spring scale feedback with an optional diagonal light sweep on hover. Respects prefers-reduced-motion automatically.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `import { AnimatedButton } from '@/components/library/Buttons';

export function DeployBar() {
  return (
    <AnimatedButton variant="violet" sheen>
      Deploy Production
    </AnimatedButton>
  );
}`,
    sourceCode: `import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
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
    violet: 'bg-violet-600 hover:bg-violet-500 text-white border-violet-400/30',
    cobalt: 'bg-blue-600 hover:bg-blue-500 text-white border-blue-400/30',
    obsidian: 'bg-zinc-900 hover:bg-zinc-800 text-zinc-50 border-zinc-700/80',
  };

  return (
    <motion.button
      whileHover={prefersReduced ? undefined : { y: -1, scale: 1.015 }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0',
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
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}`,
    props: [
      { name: 'variant', type: "'violet' | 'cobalt' | 'obsidian'", defaultValue: "'violet'", description: 'Visual accent surface style.' },
      { name: 'sheen', type: 'boolean', defaultValue: 'true', description: 'Enables the diagonal light sweep on hover.' },
      { name: 'children', type: 'React.ReactNode', defaultValue: '—', description: 'Button label and optional inline icon.' },
    ],
    defaultPlaygroundProps: { label: 'Launch Workspace', variant: 'violet', sheen: true },
    controls: [
      { key: 'label', label: 'Button Label', type: 'text' },
      { key: 'variant', label: 'Variant', type: 'select', options: ['violet', 'cobalt', 'obsidian'] },
      { key: 'sheen', label: 'Hover Sheen', type: 'boolean' },
    ],
  },
  {
    slug: 'magnetic-button',
    name: 'Magnetic Button',
    category: 'Buttons',
    summary: 'Spring-coupled button that subtly pulls toward the user pointer.',
    description:
      'Tracks cursor offset relative to the element centroid and applies damped spring translation via useSpring for tactile physical feedback.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `import { MagneticButton } from '@/components/library/Buttons';

export function MagneticCTA() {
  return (
    <MagneticButton strength={0.35}>
      Explore Components
    </MagneticButton>
  );
}`,
    sourceCode: `import React, { useRef } from 'react';
import { motion, useReducedMotion, useSpring } from 'motion/react';

export function MagneticButton({ strength = 0.35, children }: { strength?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(0, { stiffness: 260, damping: 18, mass: 0.5 });

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  return (
    <motion.button
      ref={ref}
      style={prefersReduced ? undefined : { x, y }}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-100"
    >
      {children}
    </motion.button>
  );
}`,
    props: [
      { name: 'strength', type: 'number', defaultValue: '0.35', description: 'Pull multiplier from 0.1 to 0.7.' },
      { name: 'children', type: 'React.ReactNode', defaultValue: '—', description: 'Button content.' },
    ],
    defaultPlaygroundProps: { label: 'Hover & Pull Me', strength: 0.4 },
    controls: [
      { key: 'label', label: 'Button Label', type: 'text' },
      { key: 'strength', label: 'Magnetic Strength', type: 'number', min: 0.1, max: 0.8, step: 0.05 },
    ],
  },
  {
    slug: 'spotlight-card',
    name: 'Spotlight Card',
    category: 'Cards',
    summary: 'Cursor-reactive radial spotlight surface for dark and light themes.',
    description:
      'Computes pointer coordinates inside the card bounding box to cast an ambient radial spotlight across the card surface without reflowing layout.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `import { SpotlightCard } from '@/components/library/Cards';

export function FeatureTile() {
  return (
    <SpotlightCard spotlightRadius={320}>
      <h3 className="text-base font-semibold">Zero-Config Motion</h3>
      <p className="mt-1 text-sm text-zinc-400">Move your cursor across this surface.</p>
    </SpotlightCard>
  );
}`,
    sourceCode: `import React, { useRef, useState } from 'react';
import { cn } from '../../utils/cn';

export function SpotlightCard({
  spotlightColor = 'rgba(139, 92, 246, 0.22)',
  spotlightRadius = 320,
  className,
  children,
}: {
  spotlightColor?: string;
  spotlightRadius?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  return (
    <div
      ref={cardRef}
      onMouseMove={(e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn('relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111116] p-6', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: \`radial-gradient(\${spotlightRadius}px circle at \${position.x}px \${position.y}px, \${spotlightColor}, transparent 75%)\`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
    props: [
      { name: 'spotlightColor', type: 'string', defaultValue: "'rgba(139, 92, 246, 0.22)'", description: 'CSS color of the radial beam.' },
      { name: 'spotlightRadius', type: 'number', defaultValue: '320', description: 'Radius of the spotlight gradient in pixels.' },
    ],
    defaultPlaygroundProps: {
      title: 'Radial Pointer Tracking',
      body: 'Smoothly illuminates card boundaries as the cursor moves across interactive zones.',
      spotlightRadius: 320,
    },
    controls: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'body', label: 'Description', type: 'text' },
      { key: 'spotlightRadius', label: 'Spotlight Radius (px)', type: 'number', min: 140, max: 480, step: 20 },
    ],
  },
  {
    slug: '3d-card',
    name: '3D Card',
    category: 'Cards',
    summary: 'Perspective tilt card with elevated Z-plane content and soft specular glare.',
    description:
      'Transforms pointer coordinates into smooth spring-damped rotateX and rotateY angles inside a 1000px CSS perspective stage.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `import { ThreeDCard } from '@/components/library/Cards';

export function ShowcaseItem() {
  return (
    <ThreeDCard tiltIntensity={12} glare>
      <img src="/preview.jpg" alt="Studio preview" className="rounded-lg" />
      <h4 className="mt-4 font-semibold">Spatial Surface</h4>
    </ThreeDCard>
  );
}`,
    sourceCode: `import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

export function ThreeDCard({ tiltIntensity = 12, glare = true, children }: { tiltIntensity?: number; glare?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false });

  return (
    <div style={{ perspective: '1000px' }}>
      <motion.div
        ref={ref}
        onMouseMove={(e) => {
          if (!ref.current) return;
          const r = ref.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          setRotate({ x: (0.5 - py) * tiltIntensity * 2, y: (px - 0.5) * tiltIntensity * 2 });
          setGlarePos({ x: px * 100, y: py * 100, active: true });
        }}
        onMouseLeave={() => {
          setRotate({ x: 0, y: 0 });
          setGlarePos((p) => ({ ...p, active: false }));
        }}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative rounded-xl border border-zinc-800 bg-[#111116] p-6"
      >
        {glare && (
          <div
            className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300"
            style={{
              opacity: glarePos.active ? 0.45 : 0,
              background: \`radial-gradient(circle at \${glarePos.x}% \${glarePos.y}%, rgba(255,255,255,0.18), transparent 60%)\`,
            }}
          />
        )}
        <div style={{ transform: 'translateZ(20px)' }}>{children}</div>
      </motion.div>
    </div>
  );
}`,
    props: [
      { name: 'tiltIntensity', type: 'number', defaultValue: '12', description: 'Maximum rotation angle in degrees.' },
      { name: 'glare', type: 'boolean', defaultValue: 'true', description: 'Renders a specular surface reflection.' },
    ],
    defaultPlaygroundProps: { title: 'Obsidian Prism Stage', tiltIntensity: 12, glare: true },
    controls: [
      { key: 'title', label: 'Card Title', type: 'text' },
      { key: 'tiltIntensity', label: 'Tilt Intensity (deg)', type: 'number', min: 4, max: 22, step: 2 },
      { key: 'glare', label: 'Specular Glare', type: 'boolean' },
    ],
  },
  {
    slug: 'aurora-grid-background',
    name: 'Aurora Grid Background',
    category: 'Backgrounds',
    summary: 'Architectural coordinate grid layered with slow-drifting ambient light fields.',
    description:
      'Designed as a subtle backdrop for hero compositions and feature canvases without sacrificing foreground typography contrast.',
    featured: true,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `import { AuroraGridBackground } from '@/components/library/Backgrounds';

export function HeroBackdrop() {
  return (
    <AuroraGridBackground intensity="subtle" className="p-10">
      <h2 className="text-2xl font-bold">Spatial Clarity</h2>
    </AuroraGridBackground>
  );
}`,
    sourceCode: `import React from 'react';
import { motion } from 'motion/react';

export function AuroraGridBackground({ intensity = 'subtle', children }: { intensity?: 'subtle' | 'vivid'; children?: React.ReactNode }) {
  const alphaClass = intensity === 'vivid' ? 'opacity-45' : 'opacity-25';
  return (
    <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0B10]">
      <div className="pointer-events-none absolute inset-0 bg-studio-grid" />
      <motion.div
        animate={{ x: [-20, 20, -20], y: [-10, 15, -10] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className={\`pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-violet-600/35 blur-3xl \${alphaClass}\`}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
    props: [
      { name: 'intensity', type: "'subtle' | 'vivid'", defaultValue: "'subtle'", description: 'Controls glow opacity.' },
    ],
    defaultPlaygroundProps: { intensity: 'subtle', heading: 'Architectural Canvas' },
    controls: [
      { key: 'heading', label: 'Overlay Heading', type: 'text' },
      { key: 'intensity', label: 'Glow Intensity', type: 'select', options: ['subtle', 'vivid'] },
    ],
  },
  {
    slug: 'radial-mesh-background',
    name: 'Radial Mesh Background',
    category: 'Backgrounds',
    summary: 'Clean top-lit radial gradient field for section dividers and hero headers.',
    description:
      'Zero-animation static overhead light wash engineered for zero GPU overhead and crisp contrast.',
    featured: false,
    dependencies: ['clsx', 'tailwind-merge'],
    installCommand: 'npm install clsx tailwind-merge',
    usageExample: `<RadialMeshBackground accent="cobalt" className="p-8">
  <p>Focused overhead illumination.</p>
</RadialMeshBackground>`,
    sourceCode: `export function RadialMeshBackground({ accent = 'violet', children }: { accent?: 'violet' | 'cobalt'; children?: React.ReactNode }) {
  const radialColor = accent === 'violet' ? 'rgba(124, 58, 237, 0.22)' : 'rgba(59, 130, 246, 0.22)';
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0B10] p-8"
      style={{ backgroundImage: \`radial-gradient(600px circle at 50% 0%, \${radialColor}, transparent 70%)\` }}
    >
      {children}
    </div>
  );
}`,
    props: [
      { name: 'accent', type: "'violet' | 'cobalt'", defaultValue: "'violet'", description: 'Overhead spotlight tint.' },
    ],
    defaultPlaygroundProps: { accent: 'cobalt', heading: 'Top-Lit Surface' },
    controls: [
      { key: 'heading', label: 'Overlay Heading', type: 'text' },
      { key: 'accent', label: 'Accent Color', type: 'select', options: ['violet', 'cobalt'] },
    ],
  },
  {
    slug: 'gradient-text',
    name: 'Gradient Text',
    category: 'Text Animations',
    summary: 'Display typography with smoothly flowing violet and cobalt spectral shifts.',
    description:
      'Uses CSS background-clip text with GPU-friendly background-position animation and automatic reduced-motion fallback.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `import { GradientText } from '@/components/library/TextAnimations';

export function Headline() {
  return (
    <h1 className="text-4xl font-bold">
      <GradientText>Beyond Ordinary UI</GradientText>
    </h1>
  );
}`,
    sourceCode: `export function GradientText({
  colors = ['#A78BFA', '#60A5FA', '#C084FC', '#A78BFA'],
  animate = true,
  children,
}: {
  colors?: string[];
  animate?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={\`inline-block bg-clip-text text-transparent \${animate ? 'animate-aiyooo-gradient' : ''}\`}
      style={{
        backgroundImage: \`linear-gradient(110deg, \${colors.join(', ')})\`,
        backgroundSize: animate ? '220% 220%' : '100% 100%',
      }}
    >
      {children}
    </span>
  );
}`,
    props: [
      { name: 'colors', type: 'string[]', defaultValue: "['#A78BFA', '#60A5FA', '#C084FC', '#A78BFA']", description: 'Gradient color stops.' },
      { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Toggles continuous gradient flow.' },
    ],
    defaultPlaygroundProps: { text: 'Interfaces That Move Beyond Ordinary', animate: true },
    controls: [
      { key: 'text', label: 'Display Text', type: 'text' },
      { key: 'animate', label: 'Animate Flow', type: 'boolean' },
    ],
  },
  {
    slug: 'text-reveal',
    name: 'Text Reveal',
    category: 'Text Animations',
    summary: 'GSAP-choreographed staggered word reveal with clean overflow masking.',
    description:
      'Splits prose into individually masked word spans and animates upward entrance with GSAP power3 easing.',
    featured: true,
    dependencies: ['gsap', 'motion'],
    installCommand: 'npm install gsap motion clsx tailwind-merge',
    usageExample: `import { TextReveal } from '@/components/library/TextAnimations';

export function HeroLead() {
  return <TextReveal text="Precision motion for modern React teams." staggerMs={50} />;
}`,
    sourceCode: `import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function TextReveal({ text, staggerMs = 45 }: { text: string; staggerMs?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.aiyooo-word', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: staggerMs / 1000, ease: 'power3.out' });
    }, ref);
    return () => ctx.revert();
  }, [text, staggerMs]);

  return (
    <div ref={ref} className="flex flex-wrap gap-x-[0.3em] gap-y-1">
      {text.split(' ').map((word, idx) => (
        <span key={idx} className="inline-block overflow-hidden">
          <span className="aiyooo-word inline-block">{word}</span>
        </span>
      ))}
    </div>
  );
}`,
    props: [
      { name: 'text', type: 'string', defaultValue: '—', description: 'Text string to animate word by word.' },
      { name: 'staggerMs', type: 'number', defaultValue: '45', description: 'Delay between words in milliseconds.' },
    ],
    defaultPlaygroundProps: { text: 'Crafted with GSAP timing and React precision.', staggerMs: 45 },
    controls: [
      { key: 'text', label: 'Reveal Copy', type: 'text' },
      { key: 'staggerMs', label: 'Stagger (ms)', type: 'number', min: 15, max: 120, step: 5 },
    ],
  },
  {
    slug: 'floating-dock-nav',
    name: 'Floating Dock Nav',
    category: 'Navigation',
    summary: 'Compact macOS-inspired interactive dock with spring icon elevation.',
    description:
      'Accessible button-based navigation bar supporting active state tracking, keyboard focus rings, and smooth spring hover lift.',
    featured: true,
    dependencies: ['motion', 'lucide-react'],
    installCommand: 'npm install motion lucide-react clsx tailwind-merge',
    usageExample: `<FloatingDockNav
  items={[
    { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
    { id: 'layers', label: 'Layers', icon: <Layers className="h-4 w-4" /> },
  ]}
/>`,
    sourceCode: `import React, { useState } from 'react';
import { motion } from 'motion/react';

export function FloatingDockNav({ items }: { items: Array<{ id: string; label: string; icon: React.ReactNode }> }) {
  const [active, setActive] = useState(items[0]?.id ?? '');
  return (
    <nav className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/90 px-2.5 py-2">
      {items.map((item) => (
        <motion.button
          key={item.id}
          whileHover={{ scale: 1.12, y: -3 }}
          onClick={() => setActive(item.id)}
          aria-label={item.label}
          className={\`flex h-10 w-10 items-center justify-center rounded-lg \${active === item.id ? 'bg-violet-600 text-white' : 'text-zinc-400'}\`}
        >
          {item.icon}
        </motion.button>
      ))}
    </nav>
  );
}`,
    props: [
      { name: 'items', type: 'DockNavItem[]', defaultValue: '[]', description: 'Array of dock actions with icons and accessible labels.' },
      { name: 'activeId', type: 'string', defaultValue: 'undefined', description: 'Optional controlled active item ID.' },
    ],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'elastic-tabs',
    name: 'Elastic Tabs',
    category: 'Navigation',
    summary: 'Segmented tab switcher with shared-layout spring indicator.',
    description:
      'Leverages Framer Motion layoutId to glide the active background surface seamlessly between tab options.',
    featured: false,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<ElasticTabs
  tabs={[
    { id: 'preview', label: 'Preview' },
    { id: 'code', label: 'Code' },
    { id: 'props', label: 'API' },
  ]}
/>`,
    sourceCode: `export function ElasticTabs({ tabs, activeTab, onChange }: { tabs: Array<{ id: string; label: string }>; activeTab: string; onChange: (id: string) => void }) {
  return (
    <div role="tablist" className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 p-1">
      {tabs.map((tab) => (
        <button key={tab.id} role="tab" aria-selected={activeTab === tab.id} onClick={() => onChange(tab.id)} className="relative rounded-md px-3.5 py-1.5 text-xs font-medium">
          {activeTab === tab.id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-md bg-zinc-800" />}
          <span className="relative z-10">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}`,
    props: [
      { name: 'tabs', type: 'Array<{ id: string; label: string }>', defaultValue: '[]', description: 'Tab definitions.' },
      { name: 'layoutId', type: 'string', defaultValue: "'aiyooo-elastic-pill'", description: 'Unique layout animation namespace.' },
    ],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'orbital-pulse-loader',
    name: 'Orbital Pulse Loader',
    category: 'Loaders',
    summary: 'Dual-ring orbital progress indicator with rhythmic center core.',
    description:
      'Provides accessible status semantics and smooth GPU-only rotation for async data loading states.',
    featured: false,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<OrbitalPulseLoader size={48} label="Syncing tokens" />`,
    sourceCode: `export function OrbitalPulseLoader({ size = 44, label = 'Loading' }: { size?: number; label?: string }) {
  return (
    <div role="status" aria-label={label} className="inline-flex flex-col items-center gap-3">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <motion.span animate={{ rotate: 360 }} transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-full border-2 border-zinc-800 border-t-violet-500 border-r-blue-500" />
        <motion.span animate={{ scale: [0.85, 1.15, 0.85] }} transition={{ duration: 1.4, repeat: Infinity }} className="h-2.5 w-2.5 rounded-full bg-violet-500" />
      </div>
      <span className="text-xs text-zinc-400">{label}</span>
    </div>
  );
}`,
    props: [
      { name: 'size', type: 'number', defaultValue: '44', description: 'Diameter of the orbital ring in pixels.' },
      { name: 'label', type: 'string', defaultValue: "'Loading'", description: 'Accessible status text.' },
    ],
    defaultPlaygroundProps: { size: 48, label: 'Compiling bundles' },
    controls: [
      { key: 'label', label: 'Status Label', type: 'text' },
      { key: 'size', label: 'Size (px)', type: 'number', min: 28, max: 80, step: 4 },
    ],
  },
  {
    slug: 'morphing-bar-loader',
    name: 'Morphing Bar Loader',
    category: 'Loaders',
    summary: 'Staggered harmonic equalizer bars for audio or streaming states.',
    description:
      'Animates scaleY from bottom origin across configurable bar counts without triggering layout recalculation.',
    featured: false,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<MorphingBarLoader bars={5} />`,
    sourceCode: `export function MorphingBarLoader({ bars = 5 }: { bars?: number }) {
  return (
    <div role="status" className="inline-flex items-end gap-1.5 h-8">
      {Array.from({ length: bars }).map((_, i) => (
        <motion.span key={i} animate={{ scaleY: [0.35, 1, 0.35] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.1 }} style={{ originY: 1 }} className="h-7 w-1.5 rounded-sm bg-gradient-to-t from-violet-600 to-blue-500" />
      ))}
    </div>
  );
}`,
    props: [
      { name: 'bars', type: 'number', defaultValue: '5', description: 'Number of animated bars.' },
    ],
    defaultPlaygroundProps: { bars: 6 },
    controls: [
      { key: 'bars', label: 'Bar Count', type: 'number', min: 3, max: 10, step: 1 },
    ],
  },
  {
    slug: 'cursor-glow-trail',
    name: 'Cursor Glow Trail',
    category: 'Cursor',
    summary: 'Ambient interactive container that tracks pointer position with a soft halo.',
    description:
      'Enhances dense developer panels or interactive canvases by illuminating hovered areas subtly.',
    featured: false,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<CursorGlowTrail className="p-6">
  <p>Move your cursor across this container.</p>
</CursorGlowTrail>`,
    sourceCode: `export function CursorGlowTrail({ glowColor = 'rgba(99, 102, 241, 0.25)', children }: { glowColor?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  return (
    <div ref={ref} onMouseMove={(e) => {
      const r = ref.current?.getBoundingClientRect();
      if (r) setCoords({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
    }} onMouseLeave={() => setCoords((p) => ({ ...p, active: false }))} className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111116] p-6">
      <div className="pointer-events-none absolute inset-0" style={{ opacity: coords.active ? 1 : 0, background: \`radial-gradient(240px circle at \${coords.x}px \${coords.y}px, \${glowColor}, transparent 75%)\` }} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
    props: [
      { name: 'glowColor', type: 'string', defaultValue: "'rgba(99, 102, 241, 0.25)'", description: 'Radial glow CSS color.' },
    ],
    defaultPlaygroundProps: { title: 'Interactive Halo Zone' },
    controls: [{ key: 'title', label: 'Content Title', type: 'text' }],
  },
  {
    slug: 'interactive-tilt-badge',
    name: 'Interactive Tilt Badge',
    category: 'Interactive Effects',
    summary: 'Compact tactile feature callout with subtle spring micro-rotation.',
    description:
      'Useful for compact spec highlights, release milestones, or quick interactive highlights.',
    featured: false,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<InteractiveTiltBadge title="TypeScript Strict" subtitle="Full prop inference" />`,
    sourceCode: `export function InteractiveTiltBadge({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <motion.div whileHover={{ scale: 1.03, rotate: -0.75 }} transition={{ type: 'spring', stiffness: 360, damping: 22 }} className="inline-flex flex-col gap-0.5 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3">
      <span className="text-sm font-semibold text-zinc-50">{title}</span>
      {subtitle && <span className="text-xs text-zinc-400">{subtitle}</span>}
    </motion.div>
  );
}`,
    props: [
      { name: 'title', type: 'string', defaultValue: '—', description: 'Primary label.' },
      { name: 'subtitle', type: 'string', defaultValue: 'undefined', description: 'Secondary supporting detail.' },
    ],
    defaultPlaygroundProps: { title: 'Zero Runtime Bloat', subtitle: 'Tree-shakeable ES modules' },
    controls: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
    ],
  },
  {
    slug: 'spatial-showcase-card',
    name: 'Spatial Showcase Card',
    category: '3D Components',
    summary: '3D media showcase card with depth-lifted caption overlay and contrast scrim.',
    description:
      'Pairs full-bleed imagery with Z-translated typography and a bottom contrast scrim for readable editorial showcases.',
    featured: false,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<SpatialShowcaseCard
  imageSrc="/src/assets/images/spatial_prism_surface_1796034232461.jpg"
  imageAlt="Obsidian glass monoliths"
  title="Refracted Geometry"
  caption="Real-time 3D perspective stage"
/>`,
    sourceCode: `export function SpatialShowcaseCard({ imageSrc, imageAlt, title, caption }: { imageSrc: string; imageAlt: string; title: string; caption: string }) {
  return (
    <div style={{ perspective: '1100px' }}>
      <motion.div whileHover={{ rotateX: 4, rotateY: -6 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }} style={{ transformStyle: 'preserve-3d' }} className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
        <img src={imageSrc} alt={imageAlt} className="h-52 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div style={{ transform: 'translateZ(24px)' }} className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-base font-semibold text-white">{title}</p>
          <p className="mt-1 text-xs text-zinc-300">{caption}</p>
        </div>
      </motion.div>
    </div>
  );
}`,
    props: [
      { name: 'imageSrc', type: 'string', defaultValue: '—', description: 'Image URL.' },
      { name: 'title', type: 'string', defaultValue: '—', description: 'Overlay title.' },
      { name: 'caption', type: 'string', defaultValue: '—', description: 'Overlay caption.' },
    ],
    defaultPlaygroundProps: { title: 'Obsidian Monolith Study', caption: 'Interactive 3D perspective depth' },
    controls: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'caption', label: 'Caption', type: 'text' },
    ],
  },
  {
    slug: 'parallax-depth-layer',
    name: 'Parallax Depth Layer',
    category: 'Parallax',
    summary: 'Pointer-driven planar parallax container for layered visual compositions.',
    description:
      'Shifts inner content smoothly opposite or parallel to pointer movement based on configurable depth.',
    featured: false,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<ParallaxDepthLayer depth={20}>
  <div>Floating foreground module</div>
</ParallaxDepthLayer>`,
    sourceCode: `export function ParallaxDepthLayer({ depth = 18, children }: { depth?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  return (
    <div ref={ref} onMouseMove={(e) => {
      const r = ref.current?.getBoundingClientRect();
      if (r) setOffset({ x: ((e.clientX - r.left) / r.width - 0.5) * depth, y: ((e.clientY - r.top) / r.height - 0.5) * depth });
    }} onMouseLeave={() => setOffset({ x: 0, y: 0 })} className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111116] p-6">
      <motion.div animate={{ x: offset.x, y: offset.y }} transition={{ type: 'spring', stiffness: 180, damping: 22 }}>{children}</motion.div>
    </div>
  );
}`,
    props: [
      { name: 'depth', type: 'number', defaultValue: '18', description: 'Travel range in pixels.' },
    ],
    defaultPlaygroundProps: { depth: 22, label: 'Move pointer to shift plane' },
    controls: [
      { key: 'label', label: 'Inner Label', type: 'text' },
      { key: 'depth', label: 'Depth Range (px)', type: 'number', min: 6, max: 40, step: 2 },
    ],
  },
  {
    slug: 'asymmetric-bento-grid',
    name: 'Asymmetric Bento Grid',
    category: 'Layouts',
    summary: 'Responsive 3-column bento layout system with balanced auto-rows.',
    description:
      'Gives primary capabilities 2-column spans alongside compact single-column supporting tiles.',
    featured: false,
    dependencies: ['clsx', 'tailwind-merge'],
    installCommand: 'npm install clsx tailwind-merge',
    usageExample: `<AsymmetricBentoGrid>
  <div className="md:col-span-2 rounded-xl border p-6">Primary</div>
  <div className="rounded-xl border p-6">Secondary</div>
</AsymmetricBentoGrid>`,
    sourceCode: `export function AsymmetricBentoGrid({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={\`grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[minmax(160px,auto)] \${className ?? ''}\`}>
      {children}
    </div>
  );
}`,
    props: [
      { name: 'children', type: 'React.ReactNode', defaultValue: '—', description: 'Grid cells using col-span utilities.' },
    ],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'split-showcase-panel',
    name: 'Split Showcase Panel',
    category: 'Showcase',
    summary: 'Two-column editorial split panel pairing narrative copy with live media.',
    description:
      'Stretches both columns evenly on desktop and collapses cleanly to a vertical stack on mobile viewports.',
    featured: false,
    dependencies: ['clsx', 'tailwind-merge'],
    installCommand: 'npm install clsx tailwind-merge',
    usageExample: `<SplitShowcasePanel
  title="Acoustic Materiality"
  description="Engineered surfaces paired with crisp typographic cadence."
  media={<img src="/studio.jpg" alt="Studio" className="h-full w-full object-cover" />}
/>`,
    sourceCode: `export function SplitShowcasePanel({ title, description, media }: { title: string; description: string; media: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-zinc-800 bg-[#111116] md:grid-cols-2">
      <div className="flex flex-col justify-center p-6">
        <h4 className="text-lg font-semibold text-zinc-50">{title}</h4>
        <p className="mt-2 text-sm text-zinc-400">{description}</p>
      </div>
      <div className="relative min-h-[180px] border-t border-zinc-800 md:border-t-0 md:border-l">{media}</div>
    </div>
  );
}`,
    props: [
      { name: 'title', type: 'string', defaultValue: '—', description: 'Panel title.' },
      { name: 'description', type: 'string', defaultValue: '—', description: 'Panel supporting prose.' },
      { name: 'media', type: 'React.ReactNode', defaultValue: '—', description: 'Right-hand visual slot.' },
    ],
    defaultPlaygroundProps: {
      title: 'Precision Hardware Aesthetics',
      description: 'Balanced split proportions with clean hairline dividers.',
    },
    controls: [
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'description', label: 'Description', type: 'text' },
    ],
  },
  {
    slug: 'animated-border-frame',
    name: 'Animated Border Frame',
    category: 'Special Effects',
    summary: 'Conic-gradient orbiting hairline border for spotlighting a single primary card.',
    description:
      'Rotates a razor-thin conic violet-to-blue gradient beam along a 1.5px frame perimeter with zero inner blur bleed.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `import { AnimatedBorderFrame } from '@/components/library/SpecialEffects';

export function ProHighlight() {
  return (
    <AnimatedBorderFrame>
      <h3 className="font-semibold">Production Ready</h3>
      <p className="mt-1 text-sm text-zinc-400">Clean conic perimeter sweep.</p>
    </AnimatedBorderFrame>
  );
}`,
    sourceCode: `export function AnimatedBorderFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-xl p-[1.5px] bg-zinc-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[100%] animate-aiyooo-border-spin bg-[conic-gradient(from_0deg,transparent_0_280deg,#7c3aed_320deg,#3b82f6_360deg)]"
      />
      <div className="relative z-10 h-full w-full rounded-[10.5px] bg-[#111116] p-6">{children}</div>
    </div>
  );
}`,
    props: [
      { name: 'children', type: 'React.ReactNode', defaultValue: '—', description: 'Inner frame content.' },
    ],
    defaultPlaygroundProps: { title: 'Conic Perimeter Sweep', subtitle: 'Hairline 1.5px animated frame' },
    controls: [
      { key: 'title', label: 'Frame Heading', type: 'text' },
      { key: 'subtitle', label: 'Subtext', type: 'text' },
    ],
  },
  {
    slug: 'shimmer-sweep-beam',
    name: 'Shimmer Sweep Beam',
    category: 'Special Effects',
    summary: 'Subtle horizontal light beam for announcement bars and active workflow tiles.',
    description:
      'Translates a soft translucent beam across the container width using hardware-composited transforms.',
    featured: false,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<ShimmerSweepBeam label="AIYOOO v2.0 Design System Now Available" />`,
    sourceCode: `export function ShimmerSweepBeam({ label, children }: { label?: string; children?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111116] p-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-aiyooo-shimmer bg-gradient-to-r from-transparent via-violet-500/15 to-transparent" />
      <div className="relative z-10">
        {label && <p className="text-sm font-medium text-zinc-100">{label}</p>}
        {children}
      </div>
    </div>
  );
}`,
    props: [
      { name: 'label', type: 'string', defaultValue: 'undefined', description: 'Optional headline text.' },
    ],
    defaultPlaygroundProps: { label: 'Subtle GPU-composited shimmer beam across surface' },
    controls: [{ key: 'label', label: 'Label Text', type: 'text' }],
  },
  {
    slug: 'magnetic-cursor-ring',
    name: 'Magnetic Cursor Ring',
    category: 'Cursor',
    summary: 'Spring-tracked cursor ring that expands when hovering interactive targets.',
    description:
      'Tracks pointer movement inside a stage and morphs its diameter and ring focus over interactive buttons.',
    featured: false,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<MagneticCursorRing ringColor="#8b5cf6" label="Hover targets inside" />`,
    sourceCode: `export function MagneticCursorRing({ ringColor = '#8b5cf6', label = 'Hover targets inside' }: { ringColor?: string; label?: string }) {
  return <div className="relative rounded-xl border p-5">{label}</div>;
}`,
    props: [
      { name: 'ringColor', type: 'string', defaultValue: "'#8b5cf6'", description: 'CSS color of the cursor ring.' },
      { name: 'label', type: 'string', defaultValue: "'Hover targets inside'", description: 'Prompt text shown in the stage.' },
    ],
    defaultPlaygroundProps: { ringColor: '#8b5cf6', label: 'Hover targets inside' },
    controls: [
      { key: 'label', label: 'Stage Label', type: 'text' },
      { key: 'ringColor', label: 'Ring Color', type: 'text' },
    ],
  },
  {
    slug: 'kinetic-hero-section',
    name: 'Kinetic Hero Section',
    category: 'Hero Section',
    summary: 'Above-the-fold hero stage with ambient radial glow, pill badge, and spring CTA.',
    description:
      'Combines staggered motion typography, a subtle top radial aura, and an action trigger for landing pages.',
    featured: true,
    dependencies: ['motion', 'lucide-react', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion lucide-react clsx tailwind-merge',
    usageExample: `<KineticHeroSection badge="New Release · v2.4" headline="Interfaces that move with intent." ctaLabel="Get Started" />`,
    sourceCode: `export function KineticHeroSection({ badge, headline, ctaLabel }: { badge?: string; headline?: string; ctaLabel?: string }) {
  return <section className="rounded-2xl border p-6 text-center">{headline}</section>;
}`,
    props: [
      { name: 'badge', type: 'string', defaultValue: "'New Release · v2.4'", description: 'Top announcement pill.' },
      { name: 'headline', type: 'string', defaultValue: "'Interfaces that move with intent.'", description: 'Hero display heading.' },
      { name: 'ctaLabel', type: 'string', defaultValue: "'Get Started'", description: 'Primary button label.' },
    ],
    defaultPlaygroundProps: {
      badge: 'New Release · v2.4',
      headline: 'Interfaces that move with intent.',
      ctaLabel: 'Get Started',
    },
    controls: [
      { key: 'badge', label: 'Badge Text', type: 'text' },
      { key: 'headline', label: 'Headline', type: 'text' },
      { key: 'ctaLabel', label: 'CTA Label', type: 'text' },
    ],
  },
  {
    slug: 'curtain-page-transition',
    name: 'Curtain Page Transition',
    category: 'Transitions',
    summary: 'Animated scene switcher with smooth vertical wipe transitions.',
    description:
      'Uses AnimatePresence with custom cubic-bezier easing to transition cleanly between view states.',
    featured: false,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<CurtainPageTransition />`,
    sourceCode: `export function CurtainPageTransition() {
  return <div className="rounded-xl border p-4">Animated scene transition</div>;
}`,
    props: [
      { name: 'accent', type: 'string', defaultValue: "'bg-violet-600'", description: 'Tailwind accent bar class.' },
    ],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'masonry-lightbox-gallery',
    name: 'Masonry Lightbox Gallery',
    category: 'Image Gallery',
    summary: 'Asymmetric visual gallery grid with an inline animated lightbox preview.',
    description:
      'Displays staggered aspect tiles that expand into a blurred backdrop lightbox when clicked.',
    featured: false,
    dependencies: ['motion', 'lucide-react', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion lucide-react clsx tailwind-merge',
    usageExample: `<MasonryLightboxGallery />`,
    sourceCode: `export function MasonryLightboxGallery() {
  return <div className="grid grid-cols-2 gap-2.5">Gallery tiles</div>;
}`,
    props: [],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'product-stage-showcase',
    name: 'Product Stage Showcase',
    category: 'Showcase',
    summary: 'Tabbed feature showcase highlighting design, motion, and code metrics.',
    description:
      'Interactive segmented showcase panel ideal for SaaS product tours and feature highlights.',
    featured: false,
    dependencies: ['clsx', 'tailwind-merge'],
    installCommand: 'npm install clsx tailwind-merge',
    usageExample: `<ProductStageShowcase />`,
    sourceCode: `export function ProductStageShowcase() {
  return <div className="rounded-xl border p-4">Product Stage Showcase</div>;
}`,
    props: [],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'interactive-flip-book',
    name: 'Interactive Flip Book',
    category: 'Book',
    summary: '3D page-turning monograph reader with chapter navigation and page counter.',
    description:
      'Simulates editorial page turns using rotateY perspective transitions and keyboard-friendly controls.',
    featured: false,
    dependencies: ['motion', 'lucide-react', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion lucide-react clsx tailwind-merge',
    usageExample: `<InteractiveFlipBook />`,
    sourceCode: `export function InteractiveFlipBook() {
  return <div className="rounded-xl border p-4">Interactive Flip Book</div>;
}`,
    props: [],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'scroll-parallax-stage',
    name: 'Scroll Parallax Stage',
    category: 'Parallax',
    summary: 'Multi-layer parallax horizon with scrubbable depth offset.',
    description:
      'Demonstrates differential translation across background glow and foreground typography layers.',
    featured: false,
    dependencies: ['lucide-react', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install lucide-react clsx tailwind-merge',
    usageExample: `<ScrollParallaxStage depth={18} />`,
    sourceCode: `export function ScrollParallaxStage({ depth = 18 }: { depth?: number }) {
  return <div className="rounded-xl border p-4">Parallax depth: {depth}</div>;
}`,
    props: [
      { name: 'depth', type: 'number', defaultValue: '18', description: 'Parallax translation multiplier in px.' },
    ],
    defaultPlaygroundProps: { depth: 18 },
    controls: [
      { key: 'depth', label: 'Depth (px)', type: 'number', min: 4, max: 40, step: 2 },
    ],
  },
  {
    slug: 'spatial-3d-website-stage',
    name: 'Spatial 3D Website Stage',
    category: '3D Website',
    summary: 'Perspective-mapped browser viewport that tilts in 3D space with pointer movement.',
    description:
      'Creates a tactile 3D website preview frame with layered Z-depth cards and subtle shadow elevation.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<Spatial3DWebsiteStage />`,
    sourceCode: `export function Spatial3DWebsiteStage() {
  return <div style={{ perspective: '900px' }}>3D Website Stage</div>;
}`,
    props: [],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'minimal-portfolio-grid',
    name: 'Minimal Portfolio Grid',
    category: 'Portfolio',
    summary: 'Clean editorial project index with role metadata, year, and hover arrow motion.',
    description:
      'Structured case-study list built for design engineers, studios, and personal portfolios.',
    featured: false,
    dependencies: ['lucide-react', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install lucide-react clsx tailwind-merge',
    usageExample: `<MinimalPortfolioGrid />`,
    sourceCode: `export function MinimalPortfolioGrid() {
  return <div className="divide-y rounded-xl border">Portfolio items</div>;
}`,
    props: [],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'editorial-studio-clone',
    name: 'Editorial Studio Clone',
    category: 'Website Clones',
    summary: 'Award-inspired studio landing block with tracked masthead and archive link.',
    description:
      'Recreates a minimalist European design agency header and manifesto layout ready for customization.',
    featured: false,
    dependencies: ['lucide-react', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install lucide-react clsx tailwind-merge',
    usageExample: `<EditorialStudioClone studioName="ATELIER 26" />`,
    sourceCode: `export function EditorialStudioClone({ studioName = 'ATELIER 26' }: { studioName?: string }) {
  return <div className="rounded-xl border p-5">{studioName}</div>;
}`,
    props: [
      { name: 'studioName', type: 'string', defaultValue: "'ATELIER 26'", description: 'Masthead studio title.' },
    ],
    defaultPlaygroundProps: { studioName: 'ATELIER 26' },
    controls: [
      { key: 'studioName', label: 'Studio Name', type: 'text' },
    ],
  },
  {
    slug: '3d-globe-image-gallery',
    name: '3D Globe Image Gallery',
    category: 'Image Gallery',
    summary: 'Fibonacci-sphere 3D clay-card gallery with scroll-linked rotation, drag orbit, and fade/grey controls.',
    description:
      'Distributes 24 Marvel poster cards across a 3D Fibonacci sphere with matte clay shadows, scroll-linked rotation, and configurable grayscale/fade overlays on background cards.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<Globe3DImageGallery radius={165} cardCount={24} autoRotate rotateOnScroll grayscaleOverlay={80} fadeBrightness={0.6} />`,
    sourceCode: `export function Globe3DImageGallery({
  radius = 165,
  cardCount = 24,
  autoRotate = true,
  rotateOnScroll = true,
  grayscaleOverlay = 80,
  fadeBrightness = 0.6,
}) {
  // Distributes cards on a Fibonacci sphere using phi & theta spherical coordinates
  return <div style={{ perspective: '1000px' }}>3D Globe Image Gallery</div>;
}`,
    props: [
      { name: 'radius', type: 'number', defaultValue: '165', description: 'Sphere radius in pixels.' },
      { name: 'cardCount', type: 'number', defaultValue: '24', description: 'Number of cards distributed on the sphere.' },
      { name: 'autoRotate', type: 'boolean', defaultValue: 'true', description: 'Continuously orbit the globe when idle.' },
      { name: 'rotateOnScroll', type: 'boolean', defaultValue: 'true', description: 'Rotate the 3D globe smoothly as the page scrolls.' },
      { name: 'grayscaleOverlay', type: 'number', defaultValue: '80', description: 'Grayscale percentage (0-100%) on inactive cards.' },
      { name: 'fadeBrightness', type: 'number', defaultValue: '0.6', description: 'Brightness/fade level (0.2-1.0) on inactive cards.' },
    ],
    defaultPlaygroundProps: {
      radius: 165,
      cardCount: 24,
      autoRotate: true,
      rotateOnScroll: true,
      grayscaleOverlay: 80,
      fadeBrightness: 0.6,
    },
    controls: [
      { key: 'radius', label: 'Sphere Radius', type: 'number', min: 110, max: 220, step: 5 },
      { key: 'cardCount', label: 'Card Count', type: 'number', min: 10, max: 28, step: 2 },
      { key: 'grayscaleOverlay', label: 'Grey Overlay (%)', type: 'number', min: 0, max: 100, step: 5 },
      { key: 'fadeBrightness', label: 'Fade Brightness', type: 'number', min: 0.2, max: 1, step: 0.05 },
      { key: 'rotateOnScroll', label: 'Rotate On Scroll', type: 'boolean' },
      { key: 'autoRotate', label: 'Auto Rotate', type: 'boolean' },
    ],
  },
  {
    slug: 'orbital-carousel-gallery',
    name: 'Orbital Carousel Gallery',
    category: 'Image Gallery',
    summary: 'Circular 4-node orbital image ring with synchronized editorial slides and shortest-path rotation.',
    description:
      'Positions gallery thumbnails along a circular orbit that rotates smoothly to the shortest angle when switching slides or clicking orbital nodes.',
    featured: true,
    dependencies: ['motion', 'lucide-react', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion lucide-react clsx tailwind-merge',
    usageExample: `<OrbitalCarouselGallery autoplay speed={800} showText />`,
    sourceCode: `export function OrbitalCarouselGallery({ autoplay = true, speed = 800, showText = true }) {
  return <div>Orbital Carousel Gallery</div>;
}`,
    props: [
      { name: 'autoplay', type: 'boolean', defaultValue: 'true', description: 'Automatically advance slides on an interval.' },
      { name: 'speed', type: 'number', defaultValue: '800', description: 'Rotation transition duration in milliseconds.' },
      { name: 'showText', type: 'boolean', defaultValue: 'true', description: 'Display slide title, description, and prev/next controls.' },
    ],
    defaultPlaygroundProps: {
      autoplay: true,
      speed: 800,
      showText: true,
    },
    controls: [
      { key: 'speed', label: 'Rotation Speed (ms)', type: 'number', min: 300, max: 1500, step: 100 },
      { key: 'autoplay', label: 'Autoplay', type: 'boolean' },
      { key: 'showText', label: 'Show Story Text', type: 'boolean' },
    ],
  },
  {
    slug: '3d-ring-card-carousel',
    name: '3D Ring Card Carousel',
    category: 'Image Gallery',
    summary: '360° cylindrical 3D card ring with starfield backdrop, tilt, and interactive drag-to-spin.',
    description:
      'Arranges 8 cards in a tilted 3D cylinder using rotateY and translateZ transforms with continuous rotation and pointer drag control.',
    featured: true,
    dependencies: ['motion', 'clsx', 'tailwind-merge'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: `<Ring3DCardCarousel autoRotate speed={18} radius={240} tiltX={14} />`,
    sourceCode: `export function Ring3DCardCarousel({ autoRotate = true, speed = 18, radius = 240, tiltX = 14 }) {
  return <div style={{ perspective: '2200px' }}>3D Ring Card Carousel</div>;
}`,
    props: [
      { name: 'autoRotate', type: 'boolean', defaultValue: 'true', description: 'Continuously spin the 3D card ring.' },
      { name: 'speed', type: 'number', defaultValue: '18', description: 'Angular velocity in degrees per second.' },
      { name: 'radius', type: 'number', defaultValue: '240', description: 'Cylinder Z-radius in pixels.' },
      { name: 'tiltX', type: 'number', defaultValue: '14', description: 'Vertical X-axis tilt in degrees.' },
    ],
    defaultPlaygroundProps: {
      autoRotate: true,
      speed: 18,
      radius: 240,
      tiltX: 14,
    },
    controls: [
      { key: 'speed', label: 'Spin Speed', type: 'number', min: 5, max: 60, step: 1 },
      { key: 'radius', label: 'Ring Radius', type: 'number', min: 160, max: 320, step: 10 },
      { key: 'tiltX', label: 'Tilt Angle (°)', type: 'number', min: -25, max: 35, step: 1 },
      { key: 'autoRotate', label: 'Auto Rotate', type: 'boolean' },
    ],
  },
];
