import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  RotateCcw,
} from 'lucide-react';
import { COMPONENTS_REGISTRY } from '../data/componentsRegistry';
import { getAdjacentComponents } from '../utils/catalog';
import { ComponentPreviewRenderer } from '../components/registry/ComponentPreviewRenderer';
import { ElasticTabs } from '../components/library/Navigation';
import { CodeBlock } from '../components/ui/CodeBlock';
import { useSavedComponents } from '../context/SavedComponentsContext';

export function ComponentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const component = COMPONENTS_REGISTRY.find((c) => c.slug === slug);
  const { isSaved, toggleSaved } = useSavedComponents();

  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [playgroundProps, setPlaygroundProps] = useState<
    Record<string, string | number | boolean>
  >(component?.defaultPlaygroundProps ?? {});

  useEffect(() => {
    if (component) {
      document.title = `${component.name} — AIYOOO Components`;
      setPlaygroundProps(component.defaultPlaygroundProps);
      setActiveTab('preview');
    } else {
      document.title = 'Component Not Found — AIYOOO Components';
    }
  }, [component]);

  if (!component) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
          Component not found
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          The component route <span className="font-mono">{slug}</span> does not
          exist in the registry.
        </p>
        <Link
          to="/components"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-500"
        >
          Browse All Components
        </Link>
      </div>
    );
  }

  const { prev, next } = getAdjacentComponents(
    COMPONENTS_REGISTRY,
    component.slug
  );
  const saved = isSaved(component.slug);

  const handlePropChange = (key: string, value: string | number | boolean) => {
    setPlaygroundProps((prevState) => ({ ...prevState, [key]: value }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1fr_260px]">
        {/* Main Documentation Content */}
        <div className="min-w-0 space-y-10">
          <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                  {component.category}
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                  {component.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => toggleSaved(component.slug)}
                aria-pressed={saved}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  saved
                    ? 'border-violet-500/40 bg-violet-600/12 text-violet-700 dark:text-violet-300'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {component.description}
            </p>
            <p className="mt-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              Dependencies: {component.dependencies.join(' · ')}
            </p>
          </div>

          {/* Preview / Code Switcher */}
          <section id="preview">
            <div className="mb-4 flex items-center justify-between gap-4">
              <ElasticTabs
                layoutId="doc-preview-code-tabs"
                activeTab={activeTab}
                onChange={(id) => setActiveTab(id as 'preview' | 'code')}
                tabs={[
                  { id: 'preview', label: 'Preview' },
                  { id: 'code', label: 'Code' },
                ]}
              />
              {component.controls.length > 0 && activeTab === 'preview' && (
                <button
                  type="button"
                  onClick={() =>
                    setPlaygroundProps(component.defaultPlaygroundProps)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Props
                </button>
              )}
            </div>

            {activeTab === 'preview' ? (
              <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0B0B10] bg-studio-grid p-6 sm:p-10">
                <ComponentPreviewRenderer
                  slug={component.slug}
                  propsOverride={playgroundProps}
                />
              </div>
            ) : (
              <CodeBlock
                code={component.sourceCode}
                filename={`${component.slug}.tsx`}
                language="tsx"
              />
            )}
          </section>

          {/* Installation */}
          <section id="installation" className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              Installation
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Install required peer packages, then copy the component source
              from the Code tab into your project.
            </p>
            <CodeBlock
              code={component.installCommand}
              filename="terminal"
              language="bash"
            />
          </section>

          {/* Usage */}
          <section id="usage" className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              Usage Example
            </h2>
            <CodeBlock
              code={component.usageExample}
              filename="Example.tsx"
              language="tsx"
            />
          </section>

          {/* Props API */}
          <section id="props" className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
              Props API
            </h2>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    <th className="px-4 py-3">Prop</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Default</th>
                    <th className="px-4 py-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
                  {component.props.map((prop) => (
                    <tr key={prop.name}>
                      <td className="px-4 py-3 font-mono font-medium text-violet-600 dark:text-violet-400 whitespace-nowrap">
                        {prop.name}
                      </td>
                      <td className="px-4 py-3 font-mono text-zinc-700 dark:text-zinc-300">
                        {prop.type}
                      </td>
                      <td className="px-4 py-3 font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {prop.defaultValue}
                      </td>
                      <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                        {prop.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Prev / Next Navigation */}
          <div className="flex flex-col justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-8 sm:flex-row">
            {prev ? (
              <Link
                to={`/components/${prev.slug}`}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] px-4 py-3 hover:border-violet-500/60 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 text-zinc-400" />
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Previous
                  </p>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                    {prev.name}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                to={`/components/${next.slug}`}
                className="flex items-center justify-end gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] px-4 py-3 text-right hover:border-violet-500/60 transition-colors"
              >
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Next
                  </p>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                    {next.name}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-400" />
              </Link>
            ) : null}
          </div>
        </div>

        {/* Right Secondary Panel: Interactive Props + Outline */}
        <aside className="space-y-6 xl:sticky xl:top-20 xl:self-start">
          {component.controls.length > 0 && (
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-5">
              <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
                Interactive Props
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Adjust properties to test live behavior.
              </p>

              <div className="mt-4 space-y-4">
                {component.controls.map((ctrl) => {
                  const val = playgroundProps[ctrl.key];
                  return (
                    <div key={ctrl.key} className="space-y-1.5">
                      <label
                        htmlFor={`ctrl-${ctrl.key}`}
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {ctrl.label}
                      </label>

                      {ctrl.type === 'text' && (
                        <input
                          id={`ctrl-${ctrl.key}`}
                          type="text"
                          value={String(val ?? '')}
                          onChange={(e) =>
                            handlePropChange(ctrl.key, e.target.value)
                          }
                          className="h-9 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 text-xs text-zinc-950 dark:text-zinc-100 focus:border-violet-500 focus:outline-none"
                        />
                      )}

                      {ctrl.type === 'number' && (
                        <div className="flex items-center gap-3">
                          <input
                            id={`ctrl-${ctrl.key}`}
                            type="range"
                            min={ctrl.min ?? 0}
                            max={ctrl.max ?? 100}
                            step={ctrl.step ?? 1}
                            value={Number(val ?? 0)}
                            onChange={(e) =>
                              handlePropChange(ctrl.key, Number(e.target.value))
                            }
                            className="w-full accent-violet-600"
                          />
                          <span className="w-10 text-right font-mono text-xs text-zinc-600 dark:text-zinc-400 tabular-nums">
                            {String(val)}
                          </span>
                        </div>
                      )}

                      {ctrl.type === 'select' && (
                        <select
                          id={`ctrl-${ctrl.key}`}
                          value={String(val ?? '')}
                          onChange={(e) =>
                            handlePropChange(ctrl.key, e.target.value)
                          }
                          className="h-9 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 text-xs text-zinc-950 dark:text-zinc-100 focus:border-violet-500 focus:outline-none"
                        >
                          {ctrl.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      )}

                      {ctrl.type === 'boolean' && (
                        <button
                          id={`ctrl-${ctrl.key}`}
                          type="button"
                          role="switch"
                          aria-checked={Boolean(val)}
                          onClick={() => handlePropChange(ctrl.key, !val)}
                          className={`inline-flex h-7 w-12 items-center rounded-full p-1 transition-colors ${
                            val
                              ? 'bg-violet-600 justify-end'
                              : 'bg-zinc-300 dark:bg-zinc-700 justify-start'
                          }`}
                        >
                          <span className="h-5 w-5 rounded-full bg-white shadow-xs" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] p-5">
            <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
              On This Page
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <li>
                <a
                  href="#preview"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Interactive Preview &amp; Code
                </a>
              </li>
              <li>
                <a
                  href="#installation"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Installation
                </a>
              </li>
              <li>
                <a
                  href="#usage"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Usage Example
                </a>
              </li>
              <li>
                <a
                  href="#props"
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  Props API
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
