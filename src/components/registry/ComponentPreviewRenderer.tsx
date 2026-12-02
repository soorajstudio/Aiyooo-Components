import React, { useState } from 'react';
import {
  ArrowRight,
  Box,
  Compass,
  Layers,
  RotateCw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AnimatedButton, MagneticButton } from '../library/Buttons';
import { SpotlightCard, ThreeDCard } from '../library/Cards';
import { GradientText, TextReveal } from '../library/TextAnimations';
import {
  AuroraGridBackground,
  RadialMeshBackground,
} from '../library/Backgrounds';
import { ElasticTabs, FloatingDockNav } from '../library/Navigation';
import { MorphingBarLoader, OrbitalPulseLoader } from '../library/Loaders';
import {
  CursorGlowTrail,
  InteractiveTiltBadge,
} from '../library/InteractiveEffects';
import {
  AsymmetricBentoGrid,
  ParallaxDepthLayer,
  SpatialShowcaseCard,
  SplitShowcasePanel,
} from '../library/SpatialAndLayouts';
import {
  AnimatedBorderFrame,
  ShimmerSweepBeam,
} from '../library/SpecialEffects';
import {
  CurtainPageTransition,
  EditorialStudioClone,
  InteractiveFlipBook,
  KineticHeroSection,
  MagneticCursorRing,
  MasonryLightboxGallery,
  MinimalPortfolioGrid,
  ProductStageShowcase,
  ScrollParallaxStage,
  Spatial3DWebsiteStage,
} from '../library/ExtendedShowcase';
import { Globe3DImageGallery } from '../library/Globe3DImageGallery';
import {
  OrbitalCarouselGallery,
  Ring3DCardCarousel,
} from '../library/SpinningGalleries';

interface ComponentPreviewRendererProps {
  slug: string;
  propsOverride?: Record<string, string | number | boolean>;
  compact?: boolean;
}

export function ComponentPreviewRenderer({
  slug,
  propsOverride = {},
  compact = false,
}: ComponentPreviewRendererProps) {
  const [clickCount, setClickCount] = useState(0);
  const [activeTab, setActiveTab] = useState('design');
  const [replayKey, setReplayKey] = useState(0);

  switch (slug) {
    case 'animated-button': {
      const label = String(propsOverride.label ?? 'Launch Workspace');
      const variant = (propsOverride.variant as 'violet' | 'cobalt' | 'obsidian') ?? 'violet';
      const sheen = propsOverride.sheen !== undefined ? Boolean(propsOverride.sheen) : true;
      return (
        <div className="flex flex-col items-center gap-3">
          <AnimatedButton
            variant={variant}
            sheen={sheen}
            onClick={() => setClickCount((c) => c + 1)}
          >
            <span>{label}</span>
            <ArrowRight className="h-4 w-4" />
          </AnimatedButton>
          {!compact && clickCount > 0 && (
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
              Triggered {clickCount} {clickCount === 1 ? 'time' : 'times'}
            </span>
          )}
        </div>
      );
    }

    case 'magnetic-button': {
      const label = String(propsOverride.label ?? 'Hover & Pull Me');
      const strength = Number(propsOverride.strength ?? 0.4);
      return (
        <div className="flex flex-col items-center gap-3">
          <MagneticButton
            strength={strength}
            onClick={() => setClickCount((c) => c + 1)}
          >
            <span>{label}</span>
          </MagneticButton>
          {!compact && clickCount > 0 && (
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
              Clicked {clickCount}×
            </span>
          )}
        </div>
      );
    }

    case 'spotlight-card': {
      const title = String(propsOverride.title ?? 'Radial Pointer Tracking');
      const body = String(
        propsOverride.body ??
          'Move your cursor over this container to illuminate the surface boundary.'
      );
      const radius = Number(propsOverride.spotlightRadius ?? 320);
      return (
        <SpotlightCard
          spotlightRadius={radius}
          className={compact ? 'w-full max-w-[280px] p-4' : 'w-full max-w-md'}
        >
          <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {title}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            {body}
          </p>
        </SpotlightCard>
      );
    }

    case '3d-card': {
      const title = String(propsOverride.title ?? 'Obsidian Prism Stage');
      const tiltIntensity = Number(propsOverride.tiltIntensity ?? 12);
      const glare = propsOverride.glare !== undefined ? Boolean(propsOverride.glare) : true;
      return (
        <div className={compact ? 'w-full max-w-[260px]' : 'w-full max-w-sm'}>
          <ThreeDCard
            tiltIntensity={tiltIntensity}
            glare={glare}
            className={compact ? 'p-4' : 'p-5'}
          >
            <img
              src="/src/assets/images/spatial_prism_surface_1796034232461.jpg"
              alt="Dark obsidian glass prisms"
              referrerPolicy="no-referrer"
              className={
                compact
                  ? 'h-24 w-full rounded-lg object-cover'
                  : 'h-36 w-full rounded-lg object-cover'
              }
            />
            <p className="mt-3 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              {title}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Hover across edges to inspect perspective tilt
            </p>
          </ThreeDCard>
        </div>
      );
    }

    case 'aurora-grid-background': {
      const intensity = (propsOverride.intensity as 'subtle' | 'vivid') ?? 'subtle';
      const heading = String(propsOverride.heading ?? 'Architectural Canvas');
      return (
        <AuroraGridBackground
          intensity={intensity}
          className={compact ? 'w-full p-5' : 'w-full max-w-lg p-10'}
        >
          <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {heading}
          </p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            Coordinate grid with slow ambient glow drift
          </p>
        </AuroraGridBackground>
      );
    }

    case 'radial-mesh-background': {
      const accent = (propsOverride.accent as 'violet' | 'cobalt') ?? 'cobalt';
      const heading = String(propsOverride.heading ?? 'Top-Lit Surface');
      return (
        <RadialMeshBackground
          accent={accent}
          className={compact ? 'w-full p-5' : 'w-full max-w-lg p-10'}
        >
          <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {heading}
          </p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            Zero-overhead overhead illumination wash
          </p>
        </RadialMeshBackground>
      );
    }

    case 'gradient-text': {
      const text = String(
        propsOverride.text ?? 'Interfaces That Move Beyond Ordinary'
      );
      const animate = propsOverride.animate !== undefined ? Boolean(propsOverride.animate) : true;
      return (
        <div className="px-2 text-center">
          <GradientText
            animate={animate}
            className={
              compact
                ? 'text-lg font-bold leading-snug'
                : 'text-2xl sm:text-3xl font-bold leading-tight'
            }
          >
            {text}
          </GradientText>
        </div>
      );
    }

    case 'text-reveal': {
      const text = String(
        propsOverride.text ?? 'Crafted with GSAP timing and React precision.'
      );
      const staggerMs = Number(propsOverride.staggerMs ?? 45);
      return (
        <div className="flex flex-col items-center gap-3 px-2">
          <TextReveal
            text={text}
            staggerMs={staggerMs}
            replayKey={replayKey}
            className={
              compact
                ? 'justify-center text-sm font-semibold text-zinc-900 dark:text-zinc-100'
                : 'justify-center text-xl font-semibold text-zinc-900 dark:text-zinc-100'
            }
          />
          {!compact && (
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <RotateCw className="h-3.5 w-3.5" />
              Replay Reveal
            </button>
          )}
        </div>
      );
    }

    case 'floating-dock-nav': {
      return (
        <FloatingDockNav
          items={[
            { id: 'overview', label: 'Overview', icon: <Compass className="h-4 w-4" /> },
            { id: 'components', label: 'Components', icon: <Layers className="h-4 w-4" /> },
            { id: 'spatial', label: '3D Models', icon: <Box className="h-4 w-4" /> },
            { id: 'cli', label: 'CLI Tools', icon: <Terminal className="h-4 w-4" /> },
            { id: 'effects', label: 'Effects', icon: <Sparkles className="h-4 w-4" /> },
          ]}
        />
      );
    }

    case 'elastic-tabs': {
      return (
        <div className="flex flex-col items-center gap-3">
          <ElasticTabs
            layoutId={compact ? 'compact-elastic' : 'preview-elastic'}
            activeTab={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: 'design', label: 'Design' },
              { id: 'motion', label: 'Motion' },
              { id: 'tokens', label: 'Tokens' },
            ]}
          />
          {!compact && (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Active tab: <strong className="text-zinc-900 dark:text-zinc-100">{activeTab}</strong>
            </span>
          )}
        </div>
      );
    }

    case 'orbital-pulse-loader': {
      const size = Number(propsOverride.size ?? 44);
      const label = String(propsOverride.label ?? 'Compiling bundles');
      return <OrbitalPulseLoader size={compact ? 36 : size} label={label} />;
    }

    case 'morphing-bar-loader': {
      const bars = Number(propsOverride.bars ?? 6);
      return <MorphingBarLoader bars={bars} />;
    }

    case 'cursor-glow-trail': {
      const title = String(propsOverride.title ?? 'Interactive Halo Zone');
      return (
        <CursorGlowTrail className={compact ? 'w-full p-4' : 'w-full max-w-md p-6'}>
          <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {title}
          </p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            Pointer movement illuminates nearby surface coordinates
          </p>
        </CursorGlowTrail>
      );
    }

    case 'interactive-tilt-badge': {
      const title = String(propsOverride.title ?? 'Zero Runtime Bloat');
      const subtitle = String(
        propsOverride.subtitle ?? 'Tree-shakeable ES modules'
      );
      return <InteractiveTiltBadge title={title} subtitle={subtitle} />;
    }

    case 'spatial-showcase-card': {
      const title = String(propsOverride.title ?? 'Obsidian Monolith Study');
      const caption = String(
        propsOverride.caption ?? 'Interactive 3D perspective depth'
      );
      return (
        <div className={compact ? 'w-full max-w-[260px]' : 'w-full max-w-sm'}>
          <SpatialShowcaseCard
            imageSrc="/src/assets/images/spatial_prism_surface_1796034232461.jpg"
            imageAlt="Obsidian glass prisms"
            title={title}
            caption={caption}
          />
        </div>
      );
    }

    case 'parallax-depth-layer': {
      const depth = Number(propsOverride.depth ?? 22);
      const label = String(propsOverride.label ?? 'Move pointer to shift plane');
      return (
        <ParallaxDepthLayer
          depth={depth}
          className={compact ? 'w-full p-4' : 'w-full max-w-md p-8'}
        >
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900 p-4 text-center">
            <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
              {label}
            </p>
          </div>
        </ParallaxDepthLayer>
      );
    }

    case 'asymmetric-bento-grid': {
      return (
        <AsymmetricBentoGrid className="w-full max-w-md">
          <div className="md:col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-3 flex flex-col justify-between">
            <span className="text-xs font-medium text-violet-600 dark:text-violet-400">Primary Span</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">2-column hero tile</span>
          </div>
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 p-3 flex flex-col justify-between">
            <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">Metric</span>
            <span className="text-sm font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">60 fps</span>
          </div>
        </AsymmetricBentoGrid>
      );
    }

    case 'split-showcase-panel': {
      const title = String(propsOverride.title ?? 'Precision Hardware Aesthetics');
      const description = String(
        propsOverride.description ?? 'Balanced split proportions with clean hairline dividers.'
      );
      return (
        <SplitShowcasePanel
          title={title}
          description={description}
          className="w-full max-w-lg"
          media={
            <img
              src="/src/assets/images/studio_waveform_mesh_1796034233202.jpg"
              alt="Anodized aluminum baffle surface"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          }
        />
      );
    }

    case 'animated-border-frame': {
      const title = String(propsOverride.title ?? 'Conic Perimeter Sweep');
      const subtitle = String(
        propsOverride.subtitle ?? 'Hairline 1.5px animated frame'
      );
      return (
        <AnimatedBorderFrame className={compact ? 'w-full max-w-[260px]' : 'w-full max-w-sm'}>
          <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            {title}
          </p>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>
        </AnimatedBorderFrame>
      );
    }

    case 'shimmer-sweep-beam': {
      const label = String(
        propsOverride.label ?? 'Subtle GPU-composited shimmer beam across surface'
      );
      return (
        <ShimmerSweepBeam
          label={label}
          className={compact ? 'w-full p-4' : 'w-full max-w-md'}
        />
      );
    }

    case 'magnetic-cursor-ring':
      return (
        <MagneticCursorRing
          ringColor={String(propsOverride.ringColor ?? '#8b5cf6')}
          label={String(propsOverride.label ?? 'Hover targets inside')}
        />
      );

    case 'kinetic-hero-section':
      return (
        <KineticHeroSection
          badge={String(propsOverride.badge ?? 'New Release · v2.4')}
          headline={String(propsOverride.headline ?? 'Interfaces that move with intent.')}
          ctaLabel={String(propsOverride.ctaLabel ?? 'Get Started')}
        />
      );

    case 'curtain-page-transition':
      return <CurtainPageTransition />;

    case 'masonry-lightbox-gallery':
      return <MasonryLightboxGallery />;

    case 'product-stage-showcase':
      return <ProductStageShowcase />;

    case 'interactive-flip-book':
      return <InteractiveFlipBook />;

    case 'scroll-parallax-stage':
      return <ScrollParallaxStage depth={Number(propsOverride.depth ?? 18)} />;

    case 'spatial-3d-website-stage':
      return <Spatial3DWebsiteStage />;

    case 'minimal-portfolio-grid':
      return <MinimalPortfolioGrid />;

    case 'editorial-studio-clone':
      return (
        <EditorialStudioClone
          studioName={String(propsOverride.studioName ?? 'ATELIER 26')}
        />
      );

    case '3d-globe-image-gallery':
      return (
        <Globe3DImageGallery
          radius={Number(propsOverride.radius ?? 165)}
          cardCount={Number(propsOverride.cardCount ?? 24)}
          grayscaleOverlay={Number(propsOverride.grayscaleOverlay ?? 80)}
          fadeBrightness={Number(propsOverride.fadeBrightness ?? 0.6)}
          rotateOnScroll={
            propsOverride.rotateOnScroll !== undefined
              ? Boolean(propsOverride.rotateOnScroll)
              : true
          }
          autoRotate={
            propsOverride.autoRotate !== undefined
              ? Boolean(propsOverride.autoRotate)
              : true
          }
          compact={compact}
        />
      );

    case 'orbital-carousel-gallery':
      return (
        <OrbitalCarouselGallery
          autoplay={
            propsOverride.autoplay !== undefined
              ? Boolean(propsOverride.autoplay)
              : true
          }
          speed={Number(propsOverride.speed ?? 800)}
          showText={
            propsOverride.showText !== undefined
              ? Boolean(propsOverride.showText)
              : true
          }
          compact={compact}
        />
      );

    case '3d-ring-card-carousel':
      return (
        <Ring3DCardCarousel
          autoRotate={
            propsOverride.autoRotate !== undefined
              ? Boolean(propsOverride.autoRotate)
              : true
          }
          speed={Number(propsOverride.speed ?? 18)}
          radius={Number(propsOverride.radius ?? 240)}
          tiltX={Number(propsOverride.tiltX ?? 14)}
          compact={compact}
        />
      );

    default:
      return null;
  }
}
