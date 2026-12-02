import type { ComponentCategory, ComponentEntry } from '../types/component';

export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  'Buttons',
  'Cards',
  'Backgrounds',
  'Text Animations',
  'Cursor',
  'Hero Section',
  'Transitions',
  'Image Gallery',
  'Showcase',
  'Book',
  'Parallax',
  '3D Components',
  '3D Website',
  'Portfolio',
  'Website Clones',
  'Navigation',
  'Loaders',
  'Interactive Effects',
  'Layouts',
  'Special Effects',
];

export function filterComponents(
  items: ComponentEntry[],
  options: {
    query?: string;
    category?: ComponentCategory | 'All';
    featuredOnly?: boolean;
    savedSlugs?: string[];
    savedOnly?: boolean;
    sortBy?: 'featured' | 'name';
  }
): ComponentEntry[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const savedSet = new Set(options.savedSlugs ?? []);

  const filtered = items.filter((item) => {
    if (options.featuredOnly && !item.featured) {
      return false;
    }
    if (options.savedOnly && !savedSet.has(item.slug)) {
      return false;
    }
    if (category !== 'All' && item.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      item.name,
      item.slug,
      item.category,
      item.summary,
      item.description,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  if (options.sortBy === 'name') {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (options.sortBy === 'featured') {
    return [...filtered].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }
  return filtered;
}

export function toggleSavedSlug(current: string[], slug: string): string[] {
  if (current.includes(slug)) {
    return current.filter((item) => item !== slug);
  }
  return [...current, slug];
}

export function groupByCategory(
  items: ComponentEntry[]
): Array<{ category: ComponentCategory; items: ComponentEntry[] }> {
  return COMPONENT_CATEGORIES.map((category) => ({
    category,
    items: items.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);
}

export function getAdjacentComponents(
  items: ComponentEntry[],
  currentSlug: string
): { prev: ComponentEntry | null; next: ComponentEntry | null } {
  const idx = items.findIndex((item) => item.slug === currentSlug);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? items[idx - 1] : null,
    next: idx < items.length - 1 ? items[idx + 1] : null,
  };
}

export interface CodeToken {
  type: 'keyword' | 'string' | 'type' | 'comment' | 'punctuation' | 'plain';
  value: string;
}

const KEYWORDS = new Set([
  'import',
  'export',
  'from',
  'default',
  'function',
  'const',
  'let',
  'return',
  'if',
  'else',
  'interface',
  'type',
  'true',
  'false',
  'null',
  'undefined',
  'as',
]);

export function tokenizeCodeLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  const trimmed = line.trimStart();
  if (trimmed.startsWith('//')) {
    return [{ type: 'comment', value: line }];
  }

  const regex = /('[^']*'|"[^"]*"|`[^`]*`|\b[A-Z][A-Za-z0-9_]*\b|\b[a-z_][A-Za-z0-9_]*\b|[{}()[\].,:;=<>/+-]+|\s+)/g;
  let match: RegExpExecArray | null;
  let lastIndex = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'plain', value: line.slice(lastIndex, match.index) });
    }
    const word = match[0];
    if (/^['"`]/.test(word)) {
      tokens.push({ type: 'string', value: word });
    } else if (KEYWORDS.has(word)) {
      tokens.push({ type: 'keyword', value: word });
    } else if (/^[A-Z]/.test(word)) {
      tokens.push({ type: 'type', value: word });
    } else if (/^[{}()[\].,:;=<>/+-]+$/.test(word)) {
      tokens.push({ type: 'punctuation', value: word });
    } else {
      tokens.push({ type: 'plain', value: word });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: 'plain', value: line.slice(lastIndex) });
  }

  return tokens;
}
