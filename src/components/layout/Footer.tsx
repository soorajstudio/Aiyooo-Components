import React from 'react';
import { Link } from 'react-router-dom';
import { Github } from 'lucide-react';
import { BrandLogo } from './Navbar';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#09090D]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-base font-bold text-zinc-950 dark:text-white"
            >
              <BrandLogo />
              <span>AIYOOO Components</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Build Beyond Ordinary UI. A curated library of reusable,
              accessible, and motion-crafted React components for frontend
              teams and creative developers.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
              Library
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  to="/components"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  All Components
                </Link>
              </li>
              <li>
                <Link
                  to="/templates"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Templates
                </Link>
              </li>
              <li>
                <Link
                  to="/showcase"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Live Showcase
                </Link>
              </li>
              <li>
                <Link
                  to="/docs"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link
                  to="/components/animated-button"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Buttons &amp; Triggers
                </Link>
              </li>
              <li>
                <Link
                  to="/components/spotlight-card"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Spotlight &amp; 3D Cards
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  X / Community
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800/80 pt-8 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AIYOOO Studio. All rights reserved.</p>
          <p>React · TypeScript · Tailwind CSS · Motion · GSAP</p>
        </div>
      </div>
    </footer>
  );
}
