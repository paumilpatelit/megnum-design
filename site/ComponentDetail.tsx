import React, { useMemo, useState } from 'react';
import {
  Anchor,
  Breadcrumb,
  Button,
  Skeleton,
  Space,
  StatusTag,
  Table,
  Tag,
  Typography,
  message,
} from 'megnum-design';
import type { ApiRow, ComponentItem, ComponentOrigin } from './catalog';
import demosManifest from './generated/demos-manifest.json';

interface ManifestDemo {
  id: string;
  title: string;
  path: string;
  code: string;
}

const demoModules = import.meta.glob<{ default: React.ComponentType }>(
  './generated/demos/**/*.tsx',
);

const originMeta: Record<ComponentOrigin, { color: string; label: string }> = {
  'megnum-custom': { color: 'purple', label: 'Megnum Custom' },
  'megnum-override': { color: 'blue', label: 'Megnum Override' },
  antd: { color: 'default', label: 'Antd Pass-through' },
};

class DemoErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <Typography.Text type="secondary">
          Unable to render this demo preview in isolation. Click Show Code to inspect it.
        </Typography.Text>
      );
    }
    return this.props.children;
  }
}

interface LazyDemoProps {
  demo: ManifestDemo;
}

const LazyDemoBox: React.FC<LazyDemoProps> = ({ demo }) => {
  const [showCode, setShowCode] = useState(false);
  const [msgApi, contextHolder] = message.useMessage();

  const LazyComp = useMemo(() => {
    const loader = demoModules[demo.path];
    if (!loader) return null;
    return React.lazy(loader);
  }, [demo.path]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(demo.code);
      msgApi.success('Copied demo code');
    } catch {
      msgApi.info('Copy failed — please copy manually');
    }
  };

  return (
    <div id={`demo-${demo.id}`} className="mg-demo-box" style={{ scrollMarginTop: 84 }}>
      {contextHolder}
      <div className="mg-demo-preview">
        <DemoErrorBoundary>
          {LazyComp ? (
            <React.Suspense fallback={<Skeleton active paragraph={{ rows: 1 }} />}>
              <LazyComp />
            </React.Suspense>
          ) : (
            <Typography.Text type="secondary">Demo module not found.</Typography.Text>
          )}
        </DemoErrorBoundary>
      </div>
      <div className="mg-demo-meta">
        <span className="mg-demo-title">{demo.title}</span>
      </div>
      <div className="mg-demo-actions">
        <Button size="small" type="text" onClick={handleCopy}>
          Copy Code
        </Button>
        <Button size="small" type="text" onClick={() => setShowCode((v) => !v)}>
          {showCode ? 'Hide Code' : '</> Show Code'}
        </Button>
      </div>
      {showCode && (
        <pre className="mg-code-block">
          <code>{demo.code}</code>
        </pre>
      )}
    </div>
  );
};

interface InlineDemoBoxProps {
  id: string;
  title: string;
  description: string;
  code: string;
  children: React.ReactNode;
}

const InlineDemoBox: React.FC<InlineDemoBoxProps> = ({
  id,
  title,
  description,
  code,
  children,
}) => {
  const [showCode, setShowCode] = useState(false);
  const [msgApi, contextHolder] = message.useMessage();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      msgApi.success('Copied demo code');
    } catch {
      msgApi.info('Copy failed — please copy manually');
    }
  };

  return (
    <div id={id} className="mg-demo-box" style={{ scrollMarginTop: 84 }}>
      {contextHolder}
      <div className="mg-demo-preview">{children}</div>
      <div className="mg-demo-meta">
        <span className="mg-demo-title">{title}</span>
        <Typography.Paragraph type="secondary" style={{ margin: 0, fontSize: 13 }}>
          {description}
        </Typography.Paragraph>
      </div>
      <div className="mg-demo-actions">
        <Button size="small" type="text" onClick={handleCopy}>
          Copy Code
        </Button>
        <Button size="small" type="text" onClick={() => setShowCode((v) => !v)}>
          {showCode ? 'Hide Code' : '</> Show Code'}
        </Button>
      </div>
      {showCode && (
        <pre className="mg-code-block">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
};

interface ComponentDetailProps {
  item: ComponentItem;
  darkMode: boolean;
  onBack: () => void;
}

export const ComponentDetail: React.FC<ComponentDetailProps> = ({
  item,
  darkMode,
  onBack,
}) => {
  const [msgApi, contextHolder] = message.useMessage();
  const meta = originMeta[item.origin];
  const manifestDemos: ManifestDemo[] =
    (demosManifest as Record<string, ManifestDemo[]>)[item.key] ?? [];
  const coverSrc = darkMode && item.coverDark ? item.coverDark : item.cover;

  const extraDemos = useMemo(() => {
    if (item.key === 'status-tag') {
      return [
        {
          id: 'demo-megnum-status-variants',
          title: 'All Status Variants',
          description: 'StatusTag automatically pulls semantic colors from MegnumProvider tokens.',
          code: `import { Space, StatusTag } from 'megnum-design';

<Space wrap>
  <StatusTag status="success">Active</StatusTag>
  <StatusTag status="info">In Review</StatusTag>
  <StatusTag status="warning">Pending</StatusTag>
  <StatusTag status="error">Failed</StatusTag>
  <StatusTag status="neutral">Draft</StatusTag>
</Space>`,
          node: (
            <Space wrap>
              <StatusTag status="success">Active</StatusTag>
              <StatusTag status="info">In Review</StatusTag>
              <StatusTag status="warning">Pending</StatusTag>
              <StatusTag status="error">Failed</StatusTag>
              <StatusTag status="neutral">Draft</StatusTag>
            </Space>
          ),
        },
      ];
    }
    if (item.key === 'button') {
      return [
        {
          id: 'demo-megnum-tone',
          title: 'Megnum Tone Prop (Override)',
          description: 'Custom tone="brand" and tone="subtle" prop added by megnum-design.',
          code: `import { Button, Space } from 'megnum-design';

<Space wrap>
  <Button type="primary" tone="brand">Brand Primary</Button>
  <Button tone="subtle">Subtle Default</Button>
</Space>`,
          node: (
            <Space wrap>
              <Button type="primary" tone="brand">
                Brand Primary
              </Button>
              <Button tone="subtle">Subtle Default</Button>
            </Space>
          ),
        },
      ];
    }
    return [];
  }, [item.key]);

  const tocItems = useMemo(() => {
    const items: { key: string; href: string; title: string; children?: { key: string; href: string; title: string }[] }[] = [];

    if (item.whenToUse.length > 0) {
      items.push({ key: 'when-to-use', href: '#when-to-use', title: 'When To Use' });
    }

    const exampleChildren = [
      ...extraDemos.map((d) => ({ key: d.id, href: `#${d.id}`, title: d.title })),
      ...manifestDemos.map((d) => ({ key: `demo-${d.id}`, href: `#demo-${d.id}`, title: d.title })),
    ];

    items.push({
      key: 'examples',
      href: '#examples',
      title: 'Examples',
      children: exampleChildren.length > 0 ? exampleChildren : undefined,
    });

    if (item.apiRows.length > 0) {
      items.push({ key: 'api', href: '#api', title: 'API' });
    }

    return items;
  }, [item.whenToUse, item.apiRows, extraDemos, manifestDemos]);

  const handleCopyImport = async () => {
    try {
      await navigator.clipboard.writeText(item.importLine);
      msgApi.success('Copied import statement');
    } catch {
      msgApi.info('Copy failed — please copy manually');
    }
  };

  const apiColumns = [
    {
      title: 'Property',
      dataIndex: 'property',
      key: 'property',
      render: (text: string) => <code>{text}</code>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (text: string) => <code style={{ color: '#c41d7f' }}>{text}</code>,
    },
    {
      title: 'Default',
      dataIndex: 'default',
      key: 'default',
      render: (text: string) => <code>{text}</code>,
    },
    {
      title: 'Version',
      dataIndex: 'version',
      key: 'version',
    },
  ];

  return (
    <div className="mg-doc-layout">
      {contextHolder}
      <article className="mg-doc-main">
        <Breadcrumb
          style={{ marginBottom: 16 }}
          items={[
            { title: <a onClick={onBack}>Components Overview</a> },
            { title: item.group },
            { title: item.title },
          ]}
        />

        <Space align="center" size={12} wrap style={{ marginBottom: 8 }}>
          <Typography.Title level={1} style={{ margin: 0, fontSize: 32 }}>
            {item.title}
          </Typography.Title>
          <Tag color={meta.color}>{meta.label}</Tag>
          {item.tag && (
            <Tag color={item.tag.toUpperCase() === 'DEPRECATED' ? 'orange' : 'green'}>
              {item.tag}
            </Tag>
          )}
        </Space>

        {item.description && (
          <Typography.Paragraph style={{ fontSize: 15, marginBottom: 20 }}>
            {item.description}
          </Typography.Paragraph>
        )}

        <div className="mg-import-box" style={{ marginBottom: 28 }}>
          <code>{item.importLine}</code>
          <Button size="small" onClick={handleCopyImport}>
            Copy
          </Button>
        </div>

        {item.whenToUse.length > 0 && (
          <section id="when-to-use" style={{ marginBottom: 32, scrollMarginTop: 84 }}>
            <Typography.Title level={2} style={{ fontSize: 22 }}>
              When To Use
            </Typography.Title>
            {item.whenToUse.map((line, idx) => (
              <Typography.Paragraph key={idx} style={{ marginBottom: 8 }}>
                {line}
              </Typography.Paragraph>
            ))}
          </section>
        )}

        <section id="examples" style={{ marginBottom: 36, scrollMarginTop: 84 }}>
          <Typography.Title level={2} style={{ fontSize: 22, marginBottom: 16 }}>
            Examples
          </Typography.Title>

          {extraDemos.length > 0 || manifestDemos.length > 0 ? (
            <div className="mg-demo-grid">
              {extraDemos.map((d) => (
                <InlineDemoBox
                  key={d.id}
                  id={d.id}
                  title={d.title}
                  description={d.description}
                  code={d.code}
                >
                  {d.node}
                </InlineDemoBox>
              ))}
              {manifestDemos.map((d) => (
                <LazyDemoBox key={d.id} demo={d} />
              ))}
            </div>
          ) : (
            <div className="mg-demo-box">
              <div
                className="mg-demo-preview"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}
              >
                {coverSrc && (
                  <img
                    src={coverSrc}
                    alt={item.title}
                    style={{ maxHeight: 160, objectFit: 'contain' }}
                    className={darkMode && !item.coverDark ? 'mg-cover-dark-fallback' : undefined}
                  />
                )}
                <Typography.Text type="secondary">
                  Re-exported directly from <code>antd</code> via <code>megnum-design</code>.
                </Typography.Text>
              </div>
            </div>
          )}
        </section>

        {item.apiRows.length > 0 && (
          <section id="api" style={{ marginBottom: 36, scrollMarginTop: 84 }}>
            <Typography.Title level={2} style={{ fontSize: 22, marginBottom: 16 }}>
              API
            </Typography.Title>
            <Table<ApiRow>
              size="middle"
              pagination={false}
              scroll={{ x: 640 }}
              rowKey={(row, idx) => `${row.property}-${idx}`}
              columns={apiColumns}
              dataSource={item.apiRows}
            />
          </section>
        )}

        <Button onClick={onBack}>← Back to Components Overview</Button>
      </article>

      <aside className="mg-doc-toc" aria-label="On this page">
        <Anchor affix={false} targetOffset={84} items={tocItems} />
      </aside>
    </div>
  );
};
