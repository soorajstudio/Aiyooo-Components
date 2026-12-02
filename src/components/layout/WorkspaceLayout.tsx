import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import {
  ArrowLeftRight,
  Bookmark,
  BookOpen,
  Box,
  Briefcase,
  ChevronDown,
  Compass,
  Copy,
  FileCode2,
  Frame,
  Github,
  Globe,
  Grid2x2,
  Image,
  Layers,
  LayoutGrid,
  Loader2,
  Menu,
  MousePointer,
  MousePointerClick,
  PanelLeft,
  Presentation,
  Search,
  Sparkles,
  SquareMousePointer,
  Sun,
  Moon,
  Type,
  X,
} from 'lucide-react';
import { BrandLogo } from './Navbar';
import { SearchModal } from './SearchModal';
import { useTheme } from '../../context/ThemeContext';
import { useSavedComponents } from '../../context/SavedComponentsContext';
import { COMPONENTS_REGISTRY } from '../../data/componentsRegistry';
import { filterComponents, groupByCategory } from '../../utils/catalog';
import type { ComponentCategory } from '../../types/component';

function CategoryIcon({ category }: { category: ComponentCategory }) {
  const cls = 'h-3.5 w-3.5 shrink-0 text-zinc-400';
  switch (category) {
    case 'Buttons':
      return <SquareMousePointer className={cls} />;
    case 'Cards':
      return <Layers className={cls} />;
    case 'Backgrounds':
      return <Grid2x2 className={cls} />;
    case 'Text Animations':
      return <Type className={cls} />;
    case 'Cursor':
      return <MousePointer className={cls} />;
    case 'Hero Section':
      return <Frame className={cls} />;
    case 'Transitions':
      return <ArrowLeftRight className={cls} />;
    case 'Image Gallery':
      return <Image className={cls} />;
    case 'Showcase':
      return <Presentation className={cls} />;
    case 'Book':
      return <BookOpen className={cls} />;
    case 'Parallax':
      return <Layers className={cls} />;
    case '3D Website':
      return <Globe className={cls} />;
    case 'Portfolio':
      return <Briefcase className={cls} />;
    case 'Website Clones':
      return <Copy className={cls} />;
    case 'Navigation':
      return <Compass className={cls} />;
    case 'Loaders':
      return <Loader2 className={cls} />;
    case 'Interactive Effects':
      return <MousePointerClick className={cls} />;
    case '3D Components':
      return <Box className={cls} />;
    case 'Layouts':
      return <LayoutGrid className={cls} />;
    case 'Special Effects':
      return <Sparkles className={cls} />;
  }
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface WorkspaceLayoutProps {
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
}

export function WorkspaceLayout({
  breadcrumbs,
  children,
}: WorkspaceLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const { savedSlugs } = useSavedComponents();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [sidebarFilter, setSidebarFilter] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const location = useLocation();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredComponents = filterComponents(COMPONENTS_REGISTRY, {
    query: sidebarFilter,
  });
  const grouped = groupByCategory(filteredComponents);

  const isSavedView =
    location.pathname === '/components' && searchParams.get('saved') === '1';
  const isAllComponentsView =
    location.pathname === '/components' &&
    !searchParams.get('saved') &&
    !searchParams.get('category');

  const toggleCategory = (cat: string) => {
    setCollapsed((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Sidebar Header */}
      <div className="flex h-14 items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 px-4 shrink-0">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md"
        >
          <BrandLogo />
          <span>AIYOOO</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          aria-label="Close sidebar navigation"
          className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Sidebar Filter Input */}
      <div className="border-b border-zinc-200/80 dark:border-zinc-800/60 p-3 shrink-0">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <label htmlFor="workspace-sidebar-filter" className="sr-only">
            Filter sidebar navigation
          </label>
          <input
            id="workspace-sidebar-filter"
            type="text"
            value={sidebarFilter}
            onChange={(e) => setSidebarFilter(e.target.value)}
            placeholder="Filter navigation..."
            className="h-8 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 pl-8 pr-3 text-xs text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Scrollable Navigation Tree */}
      <nav
        aria-label="Library sidebar navigation"
        className="flex-1 space-y-6 overflow-y-auto px-3 py-4"
      >
        {/* Get Started Group */}
        <div>
          <p className="px-2.5 text-[11px] font-semibold tracking-wider text-zinc-500 dark:text-zinc-400 uppercase">
            Get Started
          </p>
          <ul className="mt-2 space-y-0.5">
            <li>
              <NavLink
                to="/docs"
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-violet-600/12 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                  }`
                }
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>Introduction</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/templates"
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-violet-600/12 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                  }`
                }
              >
                <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                <span>Templates</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/showcase"
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-violet-600/12 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                  }`
                }
              >
                <PanelLeft className="h-3.5 w-3.5 shrink-0" />
                <span>Live Showcase</span>
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Library Collection Group */}
        <div>
          <p className="px-2.5 text-[11px] font-semibold tracking-wider text-zinc-500 dark:text-zinc-400 uppercase">
            Library
          </p>
          <ul className="mt-2 space-y-0.5">
            <li>
              <Link
                to="/components"
                className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isAllComponentsView
                    ? 'bg-violet-600/12 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
                  <span>All Components</span>
                </span>
                <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                  {COMPONENTS_REGISTRY.length}
                </span>
              </Link>
            </li>
            <li>
              <Link
                to="/components?saved=1"
                className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isSavedView
                    ? 'bg-violet-600/12 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Bookmark className="h-3.5 w-3.5 shrink-0" />
                  <span>Saved Components</span>
                </span>
                <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                  {String(savedSlugs.length).padStart(2, '0')}
                </span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Component Categories Tree (React Bits Style) */}
        <div>
          <p className="px-2.5 text-[11px] font-semibold tracking-wider text-zinc-500 dark:text-zinc-400 uppercase">
            Components
          </p>
          <div className="mt-2 space-y-2">
            {grouped.length === 0 ? (
              <p className="px-2.5 py-2 text-xs text-zinc-500 dark:text-zinc-400">
                No matches found.
              </p>
            ) : (
              grouped.map((group) => {
                const isCollapsed = Boolean(collapsed[group.category]) && !sidebarFilter;
                return (
                  <div key={group.category}>
                    <button
                      type="button"
                      onClick={() => toggleCategory(group.category)}
                      aria-expanded={!isCollapsed}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <CategoryIcon category={group.category} />
                        <span>{group.category}</span>
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-zinc-400 transition-transform ${
                          isCollapsed ? '-rotate-90' : ''
                        }`}
                      />
                    </button>

                    {!isCollapsed && (
                      <ul className="mt-1 ml-3.5 space-y-0.5 border-l border-zinc-200 dark:border-zinc-800 pl-2.5">
                        {group.items.map((item) => (
                          <li key={item.slug}>
                            <NavLink
                              to={`/components/${item.slug}`}
                              className={({ isActive }) =>
                                `block rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                                  isActive
                                    ? 'bg-violet-600/12 font-medium text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 hover:text-zinc-950 dark:hover:text-zinc-100'
                                }`
                              }
                            >
                              {item.name}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </nav>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-950 dark:bg-[#09090D] dark:text-zinc-50">
      {/* Desktop Persistent Left Sidebar */}
      <aside
        aria-label="Workspace navigation"
        className="hidden lg:block lg:w-[264px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-[#0B0B10]"
      >
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sidebar menu"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B10]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column: Top Utility Bar + Scrollable Viewport */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800/80 bg-white/85 dark:bg-[#09090D]/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open sidebar navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden shrink-0"
            >
              <Menu className="h-4 w-4" />
            </button>

            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-xs">
              <Link
                to="/"
                className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                Home
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={`${crumb.label}-${idx}`}>
                  <span aria-hidden="true" className="text-zinc-400">
                    /
                  </span>
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white whitespace-nowrap truncate"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-zinc-950 dark:text-zinc-100 whitespace-nowrap truncate">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search components"
              className="inline-flex h-8 items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 px-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline font-mono text-[10px] text-zinc-400">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
