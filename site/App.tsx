import React, { useMemo, useRef, useState } from 'react';
import {
  Affix,
  Badge,
  Card,
  Col,
  Divider,
  Empty,
  Flex,
  Input,
  Layout,
  MegnumProvider,
  Menu,
  Row,
  Space,
  StatusTag,
  Switch,
  Tag,
  Typography,
  theme,
} from 'megnum-design';
import { ComponentDetail } from './ComponentDetail';
import { DevelopmentGuide } from './DevelopmentGuide';
import {
  allComponents,
  componentCategories,
  type ComponentItem,
} from './catalog';

interface OverviewShellProps {
  darkMode: boolean;
  rtl: boolean;
  onToggleDark: (checked: boolean) => void;
  onToggleRtl: (checked: boolean) => void;
}

const OverviewShell: React.FC<OverviewShellProps> = ({
  darkMode,
  rtl,
  onToggleDark,
  onToggleRtl,
}) => {
  const { token } = theme.useToken();
  const [search, setSearch] = useState('');
  const [searchAffixed, setSearchAffixed] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string>('overview');
  const [section, setSection] = useState<'components' | 'development'>('components');
  const sectionRef = useRef<HTMLElement>(null);

  const keyword = search.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!keyword) return componentCategories;
    return componentCategories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.title.toLowerCase().includes(keyword) ||
            item.description.toLowerCase().includes(keyword) ||
            cat.title.toLowerCase().includes(keyword),
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [keyword]);

  const selectedItem: ComponentItem | undefined = useMemo(
    () => (selectedKey === 'overview' ? undefined : allComponents.find((c) => c.key === selectedKey)),
    [selectedKey],
  );

  const menuItems = useMemo(
    () => [
      { key: 'overview', label: `Components Overview (${allComponents.length})` },
      ...componentCategories.map((cat) => ({
        type: 'group' as const,
        label: cat.title,
        children: cat.items.map((item) => ({
          key: item.key,
          label: item.title,
        })),
      })),
    ],
    [],
  );

  const cssVars = {
    '--mg-border-color': token.colorBorderSecondary,
    '--mg-preview-bg': token.colorFillAlter,
    '--mg-bg-container': token.colorBgContainer,
  } as React.CSSProperties;

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter' && keyword && filteredCategories.length > 0) {
      setSelectedKey(filteredCategories[0].items[0].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderCard = (item: ComponentItem) => {
    const isDeprecated = item.tag?.toUpperCase() === 'DEPRECATED';
    const isCustom = item.origin === 'megnum-custom';
    const isOverride = item.origin === 'megnum-override';
    const isNewV6 = item.tag && /^6\./.test(item.tag);
    const src = darkMode && item.coverDark ? item.coverDark : item.cover;

    let card = (
      <Card
        size="small"
        className="mg-overview-card"
        title={<div className="mg-overview-card-title">{item.title}</div>}
        onClick={() => {
          setSelectedKey(item.key);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <div className="mg-overview-img">
          {src ? (
            <img
              src={src}
              alt={item.title}
              title={item.title}
              draggable={false}
              className={darkMode && !item.coverDark ? 'mg-cover-dark-fallback' : undefined}
            />
          ) : (
            <Space size={6} wrap style={{ justifyContent: 'center' }}>
              <StatusTag status="success">Active</StatusTag>
              <StatusTag status="warning">Pending</StatusTag>
              <StatusTag status="error">Failed</StatusTag>
            </Space>
          )}
        </div>
      </Card>
    );

    if (isDeprecated) {
      card = (
        <Badge.Ribbon color="orange" text="Deprecated">
          {card}
        </Badge.Ribbon>
      );
    } else if (isCustom) {
      card = (
        <Badge.Ribbon color="purple" text="Megnum Custom">
          {card}
        </Badge.Ribbon>
      );
    } else if (isOverride) {
      card = (
        <Badge.Ribbon color="blue" text="Megnum Override">
          {card}
        </Badge.Ribbon>
      );
    } else if (isNewV6) {
      card = (
        <Badge.Ribbon color="green" text={item.tag}>
          {card}
        </Badge.Ribbon>
      );
    }

    return (
      <Col xs={24} sm={12} lg={8} xl={6} key={item.key}>
        {card}
      </Col>
    );
  };

  return (
    <Layout style={{ minHeight: '100vh', ...cssVars }}>
      <header
        className="mg-site-header"
        style={{
          background: token.colorBgElevated,
        }}
      >
        <div
          className="mg-site-brand"
          onClick={() => {
            setSelectedKey('overview');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="mg-site-logo">M</span>
          <Typography.Title level={5} style={{ margin: 0 }}>
            Megnum Design
          </Typography.Title>
          <Tag color="blue" style={{ marginInlineStart: 4 }}>
            v0.1.0 · antd v6.7.3
          </Tag>
        </div>

        <Space size={16} wrap>
          <span
            className={`mg-nav-link ${section === 'development' ? 'mg-nav-link-active' : ''}`}
            onClick={() => {
              setSection('development');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Development
          </span>
          <span
            className={`mg-nav-link ${section === 'components' ? 'mg-nav-link-active' : ''}`}
            onClick={() => {
              setSection('components');
              setSelectedKey('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Components
          </span>
          <Space size={6}>
            <Typography.Text type="secondary">RTL</Typography.Text>
            <Switch size="small" checked={rtl} onChange={onToggleRtl} />
          </Space>
          <Space size={6}>
            <Typography.Text type="secondary">Dark</Typography.Text>
            <Switch size="small" checked={darkMode} onChange={onToggleDark} />
          </Space>
        </Space>
      </header>

      <Layout>
        {section === 'components' && (
          <Layout.Sider
            width={260}
            theme={darkMode ? 'dark' : 'light'}
            breakpoint="lg"
            collapsedWidth={0}
            className="mg-site-sider"
            style={{ background: token.colorBgContainer }}
          >
            <Menu
              mode="inline"
              selectedKeys={[selectedKey]}
              items={menuItems}
              onClick={({ key }) => {
                setSelectedKey(key);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{ borderInlineEnd: 'none', paddingTop: 12, paddingBottom: 32 }}
            />
          </Layout.Sider>
        )}

        <Layout.Content
          style={{
            padding: '32px 48px 64px',
            background: token.colorBgContainer,
            minWidth: 0,
          }}
        >
          {section === 'development' ? (
            <DevelopmentGuide />
          ) : selectedItem ? (
            <ComponentDetail
              item={selectedItem}
              darkMode={darkMode}
              onBack={() => {
                setSelectedKey('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            <section ref={sectionRef}>
              <Typography.Title level={1} style={{ marginTop: 0, marginBottom: 12, fontSize: 32 }}>
                Components Overview
              </Typography.Title>
              <Typography.Paragraph style={{ fontSize: 15, marginBottom: 0 }}>
                <code>megnum-design</code> wraps Ant Design and re-exports all{' '}
                {allComponents.length} components from a single package, with custom Megnum
                components and overrides clearly badged below.
              </Typography.Paragraph>

              <Divider />
              <Affix offsetTop={64} onChange={(affixed) => setSearchAffixed(!!affixed)}>
                <div
                  className="mg-overview-affix"
                  style={
                    searchAffixed
                      ? {
                          boxShadow:
                            'rgba(50, 50, 93, 0.25) 0 6px 12px -2px, rgba(0, 0, 0, 0.3) 0 3px 7px -3px',
                          padding: 8,
                          margin: -8,
                          borderRadius: token.borderRadius,
                          backgroundColor: token.colorBgContainer,
                        }
                      : undefined
                  }
                >
                  <Input
                    value={search}
                    placeholder="Search in components"
                    variant="borderless"
                    allowClear
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{
                      padding: 0,
                      fontSize: searchAffixed ? token.fontSizeXL - 2 : token.fontSizeXL,
                    }}
                  />
                </div>
              </Affix>
              <Divider />

              {filteredCategories.length === 0 ? (
                <Empty description={`No components found for "${search}"`} />
              ) : (
                filteredCategories.map((cat) => (
                  <div key={cat.key} style={{ marginBottom: 40 }}>
                    <Typography.Title level={2} style={{ marginBottom: 24 }}>
                      <Flex gap="small" align="center">
                        <span style={{ fontSize: 24 }}>{cat.title}</span>
                        <Tag style={{ display: 'block' }}>{cat.items.length}</Tag>
                      </Flex>
                    </Typography.Title>
                    <Row gutter={[24, 24]}>{cat.items.map(renderCard)}</Row>
                  </div>
                ))
              )}
            </section>
          )}
        </Layout.Content>
      </Layout>
    </Layout>
  );
};

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [rtl, setRtl] = useState(false);

  return (
    <MegnumProvider
      direction={rtl ? 'rtl' : 'ltr'}
      theme={{
        algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <div dir={rtl ? 'rtl' : 'ltr'}>
        <OverviewShell
          darkMode={darkMode}
          rtl={rtl}
          onToggleDark={setDarkMode}
          onToggleRtl={setRtl}
        />
      </div>
    </MegnumProvider>
  );
};
