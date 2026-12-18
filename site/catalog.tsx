import rawCatalog from './generated/catalog-data.json';

export type ComponentOrigin = 'megnum-custom' | 'megnum-override' | 'antd';

export interface ApiRow {
  property: string;
  description: string;
  type: string;
  default: string;
  version: string;
}

export interface ComponentItem {
  key: string;
  title: string;
  group: string;
  groupOrder: number;
  origin: ComponentOrigin;
  description: string;
  cover: string;
  coverDark: string;
  tag: string;
  importLine: string;
  whenToUse: string[];
  apiRows: ApiRow[];
}

export interface ComponentCategory {
  key: string;
  title: string;
  order: number;
  items: ComponentItem[];
}

const MEGN_CUSTOM_ITEMS: ComponentItem[] = [
  {
    key: 'status-tag',
    title: 'StatusTag',
    group: 'Megnum Custom',
    groupOrder: 0,
    origin: 'megnum-custom',
    description: 'Semantic status badge wired directly to MegnumProvider design tokens.',
    cover: '',
    coverDark: '',
    tag: '0.1.0',
    importLine: "import { StatusTag } from 'megnum-design';",
    whenToUse: [
      'When displaying semantic states (Active, Pending, Failed, In Review, Draft).',
      'Automatically adapts to light mode, dark mode, and custom MegnumProvider tokens.',
    ],
    apiRows: [
      {
        property: 'status',
        description: 'Visual status variant',
        type: "'success' | 'warning' | 'error' | 'info' | 'neutral'",
        default: "'neutral'",
        version: '0.1.0',
      },
      {
        property: '...TagProps',
        description: 'Inherits all Ant Design Tag props (except color)',
        type: "Omit<TagProps, 'color'>",
        default: '-',
        version: '0.1.0',
      },
    ],
  },
];

const OVERRIDE_KEYS = new Set(['button']);

const MEGN_EXTRA_API: Record<string, ApiRow[]> = {
  button: [
    {
      property: 'tone',
      description: 'Megnum-specific visual tone modifier',
      type: "'brand' | 'subtle'",
      default: '-',
      version: '0.1.0',
    },
  ],
};

function toImportName(item: { key: string; title: string }): string {
  if (item.key === 'message') return 'message';
  if (item.key === 'notification') return 'notification';
  return item.title.replace(/\s+/g, '');
}

const antdItems: ComponentItem[] = (rawCatalog as Omit<ComponentItem, 'origin' | 'importLine'>[]).map(
  (raw) => {
    const isOverride = OVERRIDE_KEYS.has(raw.key);
    const extraApi = MEGN_EXTRA_API[raw.key] ?? [];
    return {
      ...raw,
      origin: isOverride ? 'megnum-override' : 'antd',
      importLine: `import { ${toImportName(raw)} } from 'megnum-design';`,
      apiRows: [...extraApi, ...raw.apiRows],
    };
  },
);

export const allComponents: ComponentItem[] = [...MEGN_CUSTOM_ITEMS, ...antdItems];

export const componentCategories: ComponentCategory[] = (() => {
  const map = new Map<string, ComponentCategory>();
  for (const item of allComponents) {
    if (!map.has(item.group)) {
      map.set(item.group, {
        key: item.group.toLowerCase().replace(/\s+/g, '-'),
        title: item.group,
        order: item.groupOrder,
        items: [],
      });
    }
    map.get(item.group)!.items.push(item);
  }
  return Array.from(map.values()).sort((a, b) => a.order - b.order);
})();
