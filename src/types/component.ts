export type ComponentCategory =
  | 'Buttons'
  | 'Cards'
  | 'Backgrounds'
  | 'Text Animations'
  | 'Navigation'
  | 'Loaders'
  | 'Interactive Effects'
  | '3D Components'
  | 'Layouts'
  | 'Special Effects'
  | 'Cursor'
  | 'Hero Section'
  | 'Transitions'
  | 'Image Gallery'
  | 'Showcase'
  | 'Book'
  | 'Parallax'
  | '3D Website'
  | 'Portfolio'
  | 'Website Clones';

export interface ComponentPropSpec {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface InteractiveControlSpec {
  key: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'boolean';
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
}

export interface ComponentEntry {
  slug: string;
  name: string;
  category: ComponentCategory;
  summary: string;
  description: string;
  featured?: boolean;
  dependencies: string[];
  installCommand: string;
  usageExample: string;
  sourceCode: string;
  props: ComponentPropSpec[];
  defaultPlaygroundProps: Record<string, string | number | boolean>;
  controls: InteractiveControlSpec[];
}

export interface CategoryMeta {
  id: ComponentCategory;
  description: string;
  slug: string;
}
