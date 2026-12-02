import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterComponents,
  getAdjacentComponents,
  groupByCategory,
  toggleSavedSlug,
  tokenizeCodeLine,
} from './catalog';
import type { ComponentEntry } from '../types/component';

const SAMPLE: ComponentEntry[] = [
  {
    slug: 'animated-button',
    name: 'Animated Button',
    category: 'Buttons',
    summary: 'Micro-lift button with directional sheen.',
    description: 'Accessible animated button.',
    featured: true,
    dependencies: ['motion'],
    installCommand: 'npm install motion clsx tailwind-merge',
    usageExample: '<AnimatedButton>Deploy</AnimatedButton>',
    sourceCode: 'export function AnimatedButton() {}',
    props: [],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'spotlight-card',
    name: 'Spotlight Card',
    category: 'Cards',
    summary: 'Cursor-reactive radial spotlight card.',
    description: 'Card with pointer spotlight.',
    featured: true,
    dependencies: ['motion'],
    installCommand: 'npm install motion',
    usageExample: '<SpotlightCard />',
    sourceCode: 'export function SpotlightCard() {}',
    props: [],
    defaultPlaygroundProps: {},
    controls: [],
  },
  {
    slug: 'orbital-pulse-loader',
    name: 'Orbital Pulse Loader',
    category: 'Loaders',
    summary: 'Dual-ring orbital progress indicator.',
    description: 'Loader for async states.',
    featured: false,
    dependencies: ['motion'],
    installCommand: 'npm install motion',
    usageExample: '<OrbitalPulseLoader />',
    sourceCode: 'export function OrbitalPulseLoader() {}',
    props: [],
    defaultPlaygroundProps: {},
    controls: [],
  },
];

test('filterComponents filters by search query across name and summary', () => {
  const result = filterComponents(SAMPLE, { query: 'spotlight' });
  assert.equal(result.length, 1);
  assert.equal(result[0].slug, 'spotlight-card');
});

test('filterComponents filters by category and featuredOnly', () => {
  const featured = filterComponents(SAMPLE, { featuredOnly: true });
  assert.equal(featured.length, 2);

  const loaders = filterComponents(SAMPLE, { category: 'Loaders' });
  assert.equal(loaders.length, 1);
  assert.equal(loaders[0].slug, 'orbital-pulse-loader');
});

test('filterComponents supports savedOnly and alphabetical sorting', () => {
  const saved = filterComponents(SAMPLE, {
    savedOnly: true,
    savedSlugs: ['orbital-pulse-loader'],
  });
  assert.equal(saved.length, 1);
  assert.equal(saved[0].slug, 'orbital-pulse-loader');

  const sorted = filterComponents(SAMPLE, { sortBy: 'name' });
  assert.deepEqual(
    sorted.map((s) => s.slug),
    ['animated-button', 'orbital-pulse-loader', 'spotlight-card']
  );
});

test('toggleSavedSlug adds and removes component slugs cleanly', () => {
  const added = toggleSavedSlug(['animated-button'], 'spotlight-card');
  assert.deepEqual(added, ['animated-button', 'spotlight-card']);

  const removed = toggleSavedSlug(added, 'animated-button');
  assert.deepEqual(removed, ['spotlight-card']);
});

test('groupByCategory preserves canonical category order', () => {
  const groups = groupByCategory(SAMPLE);
  assert.deepEqual(
    groups.map((g) => g.category),
    ['Buttons', 'Cards', 'Loaders']
  );
});

test('getAdjacentComponents returns prev and next accurately', () => {
  const mid = getAdjacentComponents(SAMPLE, 'spotlight-card');
  assert.equal(mid.prev?.slug, 'animated-button');
  assert.equal(mid.next?.slug, 'orbital-pulse-loader');

  const first = getAdjacentComponents(SAMPLE, 'animated-button');
  assert.equal(first.prev, null);
  assert.equal(first.next?.slug, 'spotlight-card');
});

test('tokenizeCodeLine identifies keywords and strings', () => {
  const tokens = tokenizeCodeLine("import React from 'react';");
  assert.equal(tokens[0].type, 'keyword');
  assert.equal(tokens[0].value, 'import');
  const stringToken = tokens.find((t) => t.type === 'string');
  assert.equal(stringToken?.value, "'react'");
});
