import React from 'react';
import { Alert, Anchor, Card, Divider, Space, Typography } from 'megnum-design';

const tocItems = [
  { key: 'getting-started', href: '#getting-started', title: 'Getting Started' },
  { key: 'customize-theme', href: '#customize-theme', title: 'Customize Theme' },
  { key: 'override-antd', href: '#override-antd', title: 'Override Antd Components' },
  { key: 'custom-components', href: '#custom-components', title: 'Add Custom Components' },
  { key: 'upgrade-antd', href: '#upgrade-antd', title: 'Upgrade Ant Design' },
  { key: 'project-structure', href: '#project-structure', title: 'Project Structure' },
];

export const DevelopmentGuide: React.FC = () => {
  return (
    <div className="mg-doc-layout">
      <article className="mg-doc-main">
        <Typography.Title level={1} style={{ marginTop: 0, fontSize: 32 }}>
          Development Guide
        </Typography.Title>
        <Typography.Paragraph style={{ fontSize: 15 }}>
          <strong>megnum-design</strong> is a lightweight React UI library wrapper built on top of
          Ant Design (<code>antd</code>). Consumers install a single package and get every Ant
          Design component plus Megnum overrides and custom components.
        </Typography.Paragraph>

        <Alert
          type="info"
          showIcon
          title="Single-command Ant Design upgrades"
          description="Because megnum-design depends on antd instead of copying its source code, upgrading Ant Design never causes git merge conflicts."
          style={{ marginBottom: 32 }}
        />

        <section id="getting-started" style={{ marginBottom: 36, scrollMarginTop: 84 }}>
          <Typography.Title level={2} style={{ fontSize: 22 }}>
            Getting Started
          </Typography.Title>
          <Typography.Paragraph>
            Install the package (Ant Design is bundled in <code>dependencies</code>):
          </Typography.Paragraph>
          <pre className="mg-code-block" style={{ borderRadius: 8, border: '1px solid var(--mg-border-color)' }}>
            <code>{`npm install megnum-design`}</code>
          </pre>
          <Typography.Paragraph style={{ marginTop: 16 }}>
            Wrap your application root with <code>MegnumProvider</code>:
          </Typography.Paragraph>
          <pre className="mg-code-block" style={{ borderRadius: 8, border: '1px solid var(--mg-border-color)' }}>
            <code>{`import { Button, MegnumProvider, StatusTag } from 'megnum-design';

export function App() {
  return (
    <MegnumProvider>
      <Button type="primary" tone="brand">Save</Button>
      <StatusTag status="success">Active</StatusTag>
    </MegnumProvider>
  );
}`}</code>
          </pre>
        </section>

        <section id="customize-theme" style={{ marginBottom: 36, scrollMarginTop: 84 }}>
          <Typography.Title level={2} style={{ fontSize: 22 }}>
            Customize Theme
          </Typography.Title>
          <Typography.Paragraph>
            Edit <code>src/theme/tokens.ts</code> to change Megnum Design global tokens (primary
            color, border radius, typography, and component-level overrides).
          </Typography.Paragraph>
          <pre className="mg-code-block" style={{ borderRadius: 8, border: '1px solid var(--mg-border-color)' }}>
            <code>{`import type { ThemeConfig } from 'antd';

export const megnumTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1677ff',
    borderRadius: 6,
  },
  components: {
    // Component-level token overrides
  },
};`}</code>
          </pre>
        </section>

        <section id="override-antd" style={{ marginBottom: 36, scrollMarginTop: 84 }}>
          <Typography.Title level={2} style={{ fontSize: 22 }}>
            Override Antd Components
          </Typography.Title>
          <Typography.Paragraph>
            To enhance or modify an existing Ant Design component (like <code>Button</code>):
          </Typography.Paragraph>
          <Space direction="vertical" size={12} style={{ width: '100%' }}>
            <Card size="small" title="1. Create the wrapper">
              Create <code>src/overrides/&lt;name&gt;/&lt;Name&gt;.tsx</code> importing from{' '}
              <code>antd</code>, preserving all props and <code>ref</code>.
            </Card>
            <Card size="small" title="2. Re-export from src/index.ts">
              Add an explicit named export in <code>src/index.ts</code> so it cleanly shadows{' '}
              <code>export * from &apos;antd&apos;;</code>.
            </Card>
          </Space>
        </section>

        <section id="custom-components" style={{ marginBottom: 36, scrollMarginTop: 84 }}>
          <Typography.Title level={2} style={{ fontSize: 22 }}>
            Add Custom Components
          </Typography.Title>
          <Typography.Paragraph>
            Create brand-new Megnum-only components under <code>src/components/&lt;name&gt;/</code>.
            Use <code>theme.useToken()</code> so your component automatically supports light mode,
            dark mode, RTL, and custom <code>MegnumProvider</code> tokens.
          </Typography.Paragraph>
        </section>

        <section id="upgrade-antd" style={{ marginBottom: 36, scrollMarginTop: 84 }}>
          <Typography.Title level={2} style={{ fontSize: 22 }}>
            Upgrade Ant Design
          </Typography.Title>
          <Typography.Paragraph>
            When Ant Design publishes a new release, run:
          </Typography.Paragraph>
          <pre className="mg-code-block" style={{ borderRadius: 8, border: '1px solid var(--mg-border-color)' }}>
            <code>{`npm run upgrade:antd`}</code>
          </pre>
          <Typography.Paragraph style={{ marginTop: 12 }}>
            This updates <code>antd@latest</code> and immediately runs <code>typecheck</code>,{' '}
            <code>test</code>, and <code>build</code>.
          </Typography.Paragraph>
        </section>

        <Divider />

        <section id="project-structure" style={{ marginBottom: 36, scrollMarginTop: 84 }}>
          <Typography.Title level={2} style={{ fontSize: 22 }}>
            Project Structure
          </Typography.Title>
          <pre className="mg-code-block" style={{ borderRadius: 8, border: '1px solid var(--mg-border-color)' }}>
            <code>{`megnum-design-wrapper/
├── src/
│   ├── index.ts              # Public entry (antd + overrides + custom)
│   ├── theme/tokens.ts       # Megnum Design theme tokens
│   ├── provider/             # MegnumProvider (wraps ConfigProvider)
│   ├── overrides/            # Customized Ant Design components (e.g. Button)
│   └── components/           # Brand-new Megnum components (e.g. StatusTag)
├── site/                     # Overview & docs replica site (Vite)
└── package.json`}</code>
          </pre>
        </section>
      </article>

      <aside className="mg-doc-toc" aria-label="On this page">
        <Anchor affix={false} targetOffset={84} items={tocItems} />
      </aside>
    </div>
  );
};
