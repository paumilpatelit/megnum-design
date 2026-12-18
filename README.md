# megnum-design

**Megnum Design** is a lightweight React UI library that wraps **Ant Design (`antd`)**.

- Consumers install **one package** (`megnum-design`).
- All Ant Design components and types are re-exported automatically.
- Selected Ant Design components can be customized in `src/overrides/`.
- Brand-new Megnum-only components live in `src/components/`.
- Updating Ant Design is a single command with no source-fork merge conflicts.

## Components Overview Site

Run the local Megnum Design overview site (similar to `ant.design/components/overview/`):

```bash
npm run site:dev
```

Build the static overview site into `site-dist/`:

```bash
npm run site:build
```

## Installation

```bash
npm install megnum-design
```

## Basic Usage

```tsx
import { Alert, Button, MegnumProvider, StatusTag } from 'megnum-design';

export function App() {
  return (
    <MegnumProvider>
      <Alert title="Powered by Ant Design, wrapped by Megnum Design" type="info" />
      <Button type="primary" tone="brand">
        Save
      </Button>
      <StatusTag status="success">Active</StatusTag>
    </MegnumProvider>
  );
}
```

## Project Structure

```text
src/
├── index.ts                  # Re-exports antd + Megnum overrides + provider + custom components
├── theme/                    # Megnum design tokens (ThemeConfig)
├── provider/                 # MegnumProvider (wraps antd ConfigProvider)
├── overrides/                # Wrapped/enhanced antd components (only what you customize)
│   └── button/
└── components/               # Brand-new Megnum-only components
    └── status-tag/
```

## Adding a Wrapped Ant Design Component

1. Create `src/overrides/<name>/<Name>.tsx` wrapping the component imported from `'antd'`.
2. Export it from `src/overrides/<name>/index.ts` and `src/overrides/index.ts`.
3. Add an explicit named export in `src/index.ts` so it shadows the `export * from 'antd'` export.

## Adding a New Megnum Component

1. Create `src/components/<name>/<Name>.tsx` using `antd` primitives and `theme.useToken()` so it respects light/dark mode and `MegnumProvider`.
2. Export it from `src/components/<name>/index.ts` and `src/components/index.ts`.

## Upgrading Ant Design

```bash
npm run upgrade:antd
```

This updates `antd` to the latest version and runs `typecheck`, `test`, and `build` to catch any breaking changes immediately.
