import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ElasticTabs } from '../components/library/Navigation';
import { SpotlightCard, ThreeDCard } from '../components/library/Cards';
import { AnimatedButton, MagneticButton } from '../components/library/Buttons';
import { AuroraGridBackground } from '../components/library/Backgrounds';
import { CodeBlock } from '../components/ui/CodeBlock';

interface TemplateItem {
  id: string;
  name: string;
  category: string;
  description: string;
  componentsUsed: string[];
  code: string;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: 'obsidian-hero',
    name: 'Obsidian Product Hero',
    category: 'Landing Section',
    description:
      'A high-contrast hero section pairing AuroraGridBackground, AnimatedButton, and a live 3D perspective stage.',
    componentsUsed: ['AuroraGridBackground', 'AnimatedButton', 'ThreeDCard'],
    code: `import { AuroraGridBackground } from '@/components/library/Backgrounds';
import { AnimatedButton } from '@/components/library/Buttons';
import { ThreeDCard } from '@/components/library/Cards';

export function ObsidianHero() {
  return (
    <AuroraGridBackground intensity="subtle" className="p-10">
      <div className="grid gap-8 lg:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl font-bold">Ship tactile interfaces faster.</h1>
          <AnimatedButton variant="violet" className="mt-6">Get Started</AnimatedButton>
        </div>
        <ThreeDCard tiltIntensity={10}>
          <img src="/studio.jpg" alt="Studio" className="rounded-lg" />
        </ThreeDCard>
      </div>
    </AuroraGridBackground>
  );
}`,
  },
  {
    id: 'spotlight-bento',
    name: 'Asymmetric Capability Grid',
    category: 'Feature Section',
    description:
      'Combines AsymmetricBentoGrid and SpotlightCard for pointer-illuminated feature overviews.',
    componentsUsed: ['AsymmetricBentoGrid', 'SpotlightCard', 'GradientText'],
    code: `import { AsymmetricBentoGrid } from '@/components/library/SpatialAndLayouts';
import { SpotlightCard } from '@/components/library/Cards';

export function CapabilityGrid() {
  return (
    <AsymmetricBentoGrid>
      <SpotlightCard className="md:col-span-2">Primary Architecture</SpotlightCard>
      <SpotlightCard>Zero-Config Motion</SpotlightCard>
    </AsymmetricBentoGrid>
  );
}`,
  },
];

export function TemplatesPage() {
  const [selectedId, setSelectedId] = useState(TEMPLATES[0].id);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');

  useEffect(() => {
    document.title = 'Templates — AIYOOO Components';
  }, []);

  const current = TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
          Page Sections &amp; Scaffolds
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
          Production Templates
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
          Ready-to-compose section layouts built exclusively from AIYOOO
          primitives. Inspect the live composition or copy the full TSX
          scaffold.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedId(tpl.id)}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                tpl.id === current.id
                  ? 'bg-violet-600 text-white'
                  : 'border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              {tpl.name}
            </button>
          ))}
        </div>

        <ElasticTabs
          layoutId="template-view-tabs"
          activeTab={viewMode}
          onChange={(id) => setViewMode(id as 'preview' | 'code')}
          tabs={[
            { id: 'preview', label: 'Live Preview' },
            { id: 'code', label: 'Template Code' },
          ]}
        />
      </div>

      <div className="mt-6">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              {current.name}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {current.category} · Uses {current.componentsUsed.join(', ')}
            </p>
          </div>
          <Link
            to="/components"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
          >
            Inspect individual components
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {viewMode === 'code' ? (
          <CodeBlock
            code={current.code}
            filename={`${current.id}.tsx`}
            language="tsx"
          />
        ) : current.id === 'obsidian-hero' ? (
          <AuroraGridBackground intensity="subtle" className="p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                  Release Architecture
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold text-zinc-950 dark:text-white text-balance">
                  Ship tactile interfaces without boilerplate.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {current.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <AnimatedButton variant="violet">Start Building</AnimatedButton>
                  <MagneticButton>View Spec</MagneticButton>
                </div>
              </div>
              <ThreeDCard tiltIntensity={10} className="p-4">
                <img
                  src="/src/assets/images/template_editorial_stage_1796034234880.jpg"
                  alt="Design studio desk at dusk"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full rounded-lg object-cover"
                />
              </ThreeDCard>
            </div>
          </AuroraGridBackground>
        ) : (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0B0B10] p-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <SpotlightCard className="md:col-span-2">
                <p className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  Primary Architecture Span
                </p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Asymmetric 2-column feature span paired with pointer-tracked
                  radial illumination.
                </p>
              </SpotlightCard>
              <SpotlightCard>
                <p className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  Zero Lock-In
                </p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Full ownership over styling tokens and animation curves.
                </p>
              </SpotlightCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
