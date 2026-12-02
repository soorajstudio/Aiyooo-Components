import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CodeBlock } from '../components/ui/CodeBlock';

const INSTALL_CMD = `npm install motion gsap lucide-react clsx tailwind-merge`;

const CN_UTIL = `import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`;

const TAILWIND_SETUP = `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@keyframes aiyooo-shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(200%); }
}

@media (prefers-reduced-motion: reduce) {
  .animate-aiyooo-shimmer {
    animation: none !important;
  }
}`;

export function DocsPage() {
  useEffect(() => {
    document.title = 'Documentation — AIYOOO Components';
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
          Documentation
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
          Getting Started with AIYOOO
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          AIYOOO Components are designed to be copied directly into your React
          and TypeScript codebase. No opaque wrapper packages—you own every
          line of JSX, Tailwind CSS, Framer Motion, and GSAP code.
        </p>
      </div>

      <div className="mt-10 space-y-12">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
            01. Install Core Dependencies
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Install Framer Motion (<span className="font-mono">motion</span>),
            GSAP, Lucide icons, and Tailwind class merging utilities.
          </p>
          <CodeBlock code={INSTALL_CMD} filename="terminal" language="bash" />
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
            02. Add Class Utility Helper
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Create <span className="font-mono">src/utils/cn.ts</span> so
            components merge custom <span className="font-mono">className</span>{' '}
            overrides predictably.
          </p>
          <CodeBlock code={CN_UTIL} filename="src/utils/cn.ts" language="ts" />
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
            03. Configure Tailwind v4 &amp; Reduced Motion
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Enable class-based dark mode via{' '}
            <span className="font-mono">@custom-variant dark</span> and include
            motion-safe fallbacks in your global stylesheet.
          </p>
          <CodeBlock
            code={TAILWIND_SETUP}
            filename="src/index.css"
            language="css"
          />
        </section>

        <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
            Ready to pick your first component?
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Open any component page to test its interactive props, inspect the
            complete source code, and copy it directly into your app.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/components/spotlight-card"
              className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-medium text-white transition-colors"
            >
              <span>Inspect Spotlight Card</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/components"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Browse All 20 Components
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
