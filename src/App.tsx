import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Link,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { SavedComponentsProvider } from './context/SavedComponentsContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import {
  WorkspaceLayout,
  type BreadcrumbItem,
} from './components/layout/WorkspaceLayout';
import { HomePage } from './pages/HomePage';
import { ComponentsCatalogPage } from './pages/ComponentsCatalogPage';
import { ComponentDetailPage } from './pages/ComponentDetailPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { DocsPage } from './pages/DocsPage';
import { ShowcasePage } from './pages/ShowcasePage';
import { COMPONENTS_REGISTRY } from './data/componentsRegistry';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MarketingShell() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950 dark:bg-[#09090D] dark:text-zinc-50 transition-colors duration-200">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function WorkspaceShell() {
  const { pathname } = useLocation();
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();

  let breadcrumbs: BreadcrumbItem[] = [{ label: 'Library' }];

  if (pathname === '/components') {
    const isSaved = searchParams.get('saved') === '1';
    const category = searchParams.get('category');
    breadcrumbs = [{ label: 'Library', to: '/components' }];
    if (isSaved) {
      breadcrumbs.push({ label: 'Saved' });
    } else if (category) {
      breadcrumbs.push({ label: category });
    } else {
      breadcrumbs.push({ label: 'All Components' });
    }
  } else if (pathname.startsWith('/components/') && slug) {
    const found = COMPONENTS_REGISTRY.find((c) => c.slug === slug);
    breadcrumbs = [
      { label: 'Library', to: '/components' },
      ...(found
        ? [
            {
              label: found.category,
              to: `/components?category=${encodeURIComponent(found.category)}`,
            },
            { label: found.name },
          ]
        : [{ label: slug }]),
    ];
  } else if (pathname === '/docs') {
    breadcrumbs = [{ label: 'Documentation' }, { label: 'Introduction' }];
  } else if (pathname === '/templates') {
    breadcrumbs = [{ label: 'Templates' }];
  } else if (pathname === '/showcase') {
    breadcrumbs = [{ label: 'Live Showcase' }];
  }

  return (
    <WorkspaceLayout breadcrumbs={breadcrumbs}>
      <Outlet />
    </WorkspaceLayout>
  );
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-zinc-950 dark:text-white">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        The route you requested does not exist. Return to the component library
        home.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-500 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SavedComponentsProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route element={<MarketingShell />}>
                <Route path="/" element={<HomePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              <Route element={<WorkspaceShell />}>
                <Route path="/components" element={<ComponentsCatalogPage />} />
                <Route
                  path="/components/:slug"
                  element={<ComponentDetailPage />}
                />
                <Route path="/templates" element={<TemplatesPage />} />
                <Route path="/docs" element={<DocsPage />} />
                <Route path="/showcase" element={<ShowcasePage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </SavedComponentsProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
