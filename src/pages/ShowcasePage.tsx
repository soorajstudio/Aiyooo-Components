import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Compass, Layers, Sparkles, Terminal } from 'lucide-react';
import { AuroraGridBackground } from '../components/library/Backgrounds';
import { AnimatedButton, MagneticButton } from '../components/library/Buttons';
import { SpotlightCard, ThreeDCard } from '../components/library/Cards';
import { FloatingDockNav, ElasticTabs } from '../components/library/Navigation';
import { MorphingBarLoader, OrbitalPulseLoader } from '../components/library/Loaders';
import { AnimatedBorderFrame, ShimmerSweepBeam } from '../components/library/SpecialEffects';
import { TextReveal } from '../components/library/TextAnimations';

export function ShowcasePage() {
  const [activeDock, setActiveDock] = useState('overview');
  const [density, setDensity] = useState('balanced');
  const [simulating, setSimulating] = useState(false);

  useEffect(() => {
    document.title = 'Live Showcase — AIYOOO Components';
  }, []);

  const triggerSimulation = () => {
    setSimulating(true);
    setTimeout(() => setSimulating(false), 1600);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
            Interactive Composition
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            AIYOOO Motion Studio
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Test how AIYOOO navigation, spatial cards, loaders, and trigger
            buttons coordinate inside a unified workspace.
          </p>
        </div>

        <ElasticTabs
          layoutId="showcase-density-tabs"
          activeTab={density}
          onChange={setDensity}
          tabs={[
            { id: 'balanced', label: 'Balanced Grid' },
            { id: 'focus', label: '3D Focus' },
          ]}
        />
      </div>

      <div className="mt-8">
        <AuroraGridBackground intensity="subtle" className="p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-zinc-200/70 dark:border-zinc-800/80 pb-6 sm:flex-row sm:items-center">
            <TextReveal
              key={activeDock}
              text={
                activeDock === 'overview'
                  ? 'Active workspace: Overview & Live Triggers'
                  : activeDock === 'layers'
                    ? 'Active workspace: Surface Elevation Layers'
                    : activeDock === 'spatial'
                      ? 'Active workspace: 3D Spatial Perspective'
                      : 'Active workspace: Effects & Motion Timing'
              }
              className="font-display text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl"
            />
            <FloatingDockNav
              activeId={activeDock}
              onSelect={setActiveDock}
              items={[
                { id: 'overview', label: 'Overview', icon: <Compass className="h-4 w-4" /> },
                { id: 'layers', label: 'Layers', icon: <Layers className="h-4 w-4" /> },
                { id: 'spatial', label: '3D Spatial', icon: <Box className="h-4 w-4" /> },
                { id: 'cli', label: 'CLI', icon: <Terminal className="h-4 w-4" /> },
                { id: 'effects', label: 'Effects', icon: <Sparkles className="h-4 w-4" /> },
              ]}
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              className={
                density === 'focus' ? 'lg:col-span-7' : 'lg:col-span-6'
              }
            >
              <ThreeDCard tiltIntensity={12} className="p-5">
                <img
                  src="/src/assets/images/spatial_prism_surface_1796034232461.jpg"
                  alt="Obsidian geometric glass monoliths"
                  referrerPolicy="no-referrer"
                  className="h-60 w-full rounded-lg object-cover"
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                      Interactive Spatial Deck
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Combines 3D perspective tilt with specular surface light.
                    </p>
                  </div>
                  <Link
                    to="/components/3d-card"
                    className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
                  >
                    View 3D Card
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </ThreeDCard>
            </div>

            <div
              className={
                density === 'focus'
                  ? 'lg:col-span-5 space-y-5'
                  : 'lg:col-span-6 space-y-5'
              }
            >
              <SpotlightCard>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                      Trigger &amp; Feedback Pipeline
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      Click the animated trigger below to coordinate button
                      feedback with live orbital and harmonic loaders.
                    </p>
                  </div>
                  {simulating ? (
                    <OrbitalPulseLoader size={36} label="" />
                  ) : (
                    <MorphingBarLoader bars={4} />
                  )}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <AnimatedButton
                    variant="violet"
                    onClick={triggerSimulation}
                  >
                    {simulating ? 'Running Build...' : 'Trigger Sequence'}
                  </AnimatedButton>
                  <MagneticButton strength={0.35}>
                    Magnetic Action
                  </MagneticButton>
                </div>
              </SpotlightCard>

              <AnimatedBorderFrame>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
                      Conic Perimeter Frame
                    </p>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      Rotating hairline border framing high-priority panels.
                    </p>
                  </div>
                  <Link
                    to="/components/animated-border-frame"
                    className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
                  >
                    Docs
                  </Link>
                </div>
              </AnimatedBorderFrame>

              <ShimmerSweepBeam label="ShimmerSweepBeam: Subtle horizontal reflection across announcement surfaces." />
            </div>
          </div>
        </AuroraGridBackground>
      </div>
    </div>
  );
}
