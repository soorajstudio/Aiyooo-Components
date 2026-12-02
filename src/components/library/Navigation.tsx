import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../utils/cn';

export interface DockNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface FloatingDockNavProps {
  items: DockNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export function FloatingDockNav({
  items,
  activeId,
  onSelect,
  className,
}: FloatingDockNavProps) {
  const [internalActive, setInternalActive] = useState(items[0]?.id ?? '');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const current = activeId ?? internalActive;

  const handleSelect = (id: string) => {
    setInternalActive(id);
    onSelect?.(id);
  };

  return (
    <nav
      aria-label="Floating dock navigation"
      className={cn(
        'inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 px-2.5 py-2 backdrop-blur-md shadow-sm',
        className
      )}
    >
      {items.map((item) => {
        const isActive = current === item.id;
        const isHovered = hoveredId === item.id;

        return (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => handleSelect(item.id)}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            animate={
              prefersReduced
                ? undefined
                : { scale: isHovered ? 1.12 : 1, y: isHovered ? -3 : 0 }
            }
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            aria-label={item.label}
            aria-pressed={isActive}
            className={cn(
              'relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500',
              isActive
                ? 'bg-violet-600 text-white'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100'
            )}
          >
            {item.icon}
          </motion.button>
        );
      })}
    </nav>
  );
}

export interface ElasticTabsProps {
  tabs: Array<{ id: string; label: string }>;
  activeTab?: string;
  onChange?: (id: string) => void;
  layoutId?: string;
  className?: string;
}

export function ElasticTabs({
  tabs,
  activeTab,
  onChange,
  layoutId = 'aiyooo-elastic-pill',
  className,
}: ElasticTabsProps) {
  const [internal, setInternal] = useState(tabs[0]?.id ?? '');
  const current = activeTab ?? internal;

  const handleSelect = (id: string) => {
    setInternal(id);
    onChange?.(id);
  };

  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900/90 p-1',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = current === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => handleSelect(tab.id)}
            className={cn(
              'relative rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500',
              isActive
                ? 'text-zinc-950 dark:text-white'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                className="absolute inset-0 rounded-md bg-white dark:bg-zinc-800 shadow-xs"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
