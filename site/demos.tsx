import React, { useState } from 'react';
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  ColorPicker,
  DatePicker,
  Drawer,
  Form,
  Input,
  Modal,
  Popconfirm,
  Progress,
  QRCode,
  Radio,
  Rate,
  Result,
  Segmented,
  Select,
  Slider,
  Space,
  Spin,
  Statistic,
  StatusTag,
  Steps,
  Switch,
  Table,
  Tabs,
  Tag,
  Timeline,
  Tooltip,
  Typography,
  message,
} from 'megnum-design';

export interface DemoExample {
  title: string;
  description: string;
  code: string;
  render: React.ReactNode;
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Open Modal
      </Button>
      <Modal
        title="Megnum Modal"
        open={open}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <p>Some contents from megnum-design Modal...</p>
      </Modal>
    </>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Open Drawer
      </Button>
      <Drawer title="Megnum Drawer" open={open} onClose={() => setOpen(false)}>
        <p>Drawer content rendered via megnum-design.</p>
      </Drawer>
    </>
  );
}

function MessageDemo() {
  const [api, contextHolder] = message.useMessage();
  return (
    <>
      {contextHolder}
      <Space wrap>
        <Button type="primary" onClick={() => api.success('Success message!')}>
          Success
        </Button>
        <Button onClick={() => api.warning('Warning message!')}>Warning</Button>
        <Button danger onClick={() => api.error('Error message!')}>
          Error
        </Button>
      </Space>
    </>
  );
}

export const componentDemos: Record<string, DemoExample[]> = {
  'status-tag': [
    {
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
      render: (
        <Space wrap>
          <StatusTag status="success">Active</StatusTag>
          <StatusTag status="info">In Review</StatusTag>
          <StatusTag status="warning">Pending</StatusTag>
          <StatusTag status="error">Failed</StatusTag>
          <StatusTag status="neutral">Draft</StatusTag>
        </Space>
      ),
    },
  ],
  button: [
    {
      title: 'Type & Megnum Tone',
      description: 'Megnum overrides Ant Design Button and adds the optional tone prop.',
      code: `import { Button, Space } from 'megnum-design';

<Space wrap>
  <Button type="primary" tone="brand">Brand</Button>
  <Button type="primary">Primary</Button>
  <Button tone="subtle">Subtle</Button>
  <Button type="dashed">Dashed</Button>
  <Button type="text">Text</Button>
  <Button type="link">Link</Button>
</Space>`,
      render: (
        <Space wrap>
          <Button type="primary" tone="brand">
            Brand
          </Button>
          <Button type="primary">Primary</Button>
          <Button tone="subtle">Subtle</Button>
          <Button type="dashed">Dashed</Button>
          <Button type="text">Text</Button>
          <Button type="link">Link</Button>
        </Space>
      ),
    },
    {
      title: 'States & Danger',
      description: 'Supports loading, disabled, and danger variants directly from antd.',
      code: `import { Button, Space } from 'megnum-design';

<Space wrap>
  <Button type="primary" loading>Loading</Button>
  <Button type="primary" danger>Danger</Button>
  <Button disabled>Disabled</Button>
</Space>`,
      render: (
        <Space wrap>
          <Button type="primary" loading>
            Loading
          </Button>
          <Button type="primary" danger>
            Danger
          </Button>
          <Button disabled>Disabled</Button>
        </Space>
      ),
    },
  ],
  alert: [
    {
      title: 'Types',
      description: 'There are 4 types of Alert: success, info, warning, error.',
      code: `import { Alert, Space } from 'megnum-design';

<Space direction="vertical" style={{ width: '100%' }}>
  <Alert title="Success Tips" type="success" showIcon />
  <Alert title="Informational Notes" type="info" showIcon />
  <Alert title="Warning" type="warning" showIcon />
  <Alert title="Error" type="error" showIcon />
</Space>`,
      render: (
        <Space direction="vertical" style={{ width: '100%' }}>
          <Alert title="Success Tips" type="success" showIcon />
          <Alert title="Informational Notes" type="info" showIcon />
          <Alert title="Warning" type="warning" showIcon />
          <Alert title="Error" type="error" showIcon />
        </Space>
      ),
    },
  ],
  avatar: [
    {
      title: 'Avatar Group',
      description: 'Display avatars individually or stacked as a group.',
      code: `import { Avatar } from 'megnum-design';

<Avatar.Group>
  <Avatar style={{ backgroundColor: '#1677ff' }}>M</Avatar>
  <Avatar style={{ backgroundColor: '#5b21b6' }}>D</Avatar>
  <Avatar style={{ backgroundColor: '#00b96b' }}>A</Avatar>
</Avatar.Group>`,
      render: (
        <Avatar.Group>
          <Avatar style={{ backgroundColor: '#1677ff' }}>M</Avatar>
          <Avatar style={{ backgroundColor: '#5b21b6' }}>D</Avatar>
          <Avatar style={{ backgroundColor: '#00b96b' }}>A</Avatar>
        </Avatar.Group>
      ),
    },
  ],
  badge: [
    {
      title: 'Basic & Dot',
      description: 'Simplest usage with numerical count or status dot.',
      code: `import { Avatar, Badge, Space } from 'megnum-design';

<Space size={24}>
  <Badge count={5}><Avatar shape="square" /></Badge>
  <Badge dot><Avatar shape="square" /></Badge>
</Space>`,
      render: (
        <Space size={24}>
          <Badge count={5}>
            <Avatar shape="square" />
          </Badge>
          <Badge dot>
            <Avatar shape="square" />
          </Badge>
        </Space>
      ),
    },
  ],
  breadcrumb: [
    {
      title: 'Basic Breadcrumb',
      description: 'Show navigation hierarchy clearly.',
      code: `import { Breadcrumb } from 'megnum-design';

<Breadcrumb items={[{ title: 'Home' }, { title: 'Components' }, { title: 'Breadcrumb' }]} />`,
      render: (
        <Breadcrumb
          items={[{ title: 'Home' }, { title: 'Components' }, { title: 'Breadcrumb' }]}
        />
      ),
    },
  ],
  card: [
    {
      title: 'Basic Card',
      description: 'A basic card containing a title, content, and an extra corner link.',
      code: `import { Card } from 'megnum-design';

<Card title="Default size card" extra={<a href="#">More</a>} style={{ width: 300 }}>
  <p>Card content</p>
  <p>Card content</p>
</Card>`,
      render: (
        <Card title="Default size card" extra={<a href="#card">More</a>} style={{ width: 280 }}>
          <p style={{ margin: 0 }}>Card content</p>
        </Card>
      ),
    },
  ],
  checkbox: [
    {
      title: 'Basic Checkbox',
      description: 'Simple usage for toggling options.',
      code: `import { Checkbox, Space } from 'megnum-design';

<Space>
  <Checkbox defaultChecked>Checked</Checkbox>
  <Checkbox>Unchecked</Checkbox>
  <Checkbox disabled>Disabled</Checkbox>
</Space>`,
      render: (
        <Space>
          <Checkbox defaultChecked>Checked</Checkbox>
          <Checkbox>Unchecked</Checkbox>
          <Checkbox disabled>Disabled</Checkbox>
        </Space>
      ),
    },
  ],
  'color-picker': [
    {
      title: 'Basic ColorPicker',
      description: 'Pick brand or theme colors interactively.',
      code: `import { ColorPicker } from 'megnum-design';

<ColorPicker defaultValue="#1677ff" showText />`,
      render: <ColorPicker defaultValue="#1677ff" showText />,
    },
  ],
  'date-picker': [
    {
      title: 'Basic DatePicker',
      description: 'Select a date from the popup calendar.',
      code: `import { DatePicker } from 'megnum-design';

<DatePicker />`,
      render: <DatePicker />,
    },
  ],
  drawer: [
    {
      title: 'Interactive Drawer',
      description: 'Click the button to open a slide-out Drawer panel.',
      code: `import { Button, Drawer } from 'megnum-design';

<Button type="primary" onClick={() => setOpen(true)}>Open Drawer</Button>`,
      render: <DrawerDemo />,
    },
  ],
  form: [
    {
      title: 'Basic Form',
      description: 'Form layout with label, validation, and submit button.',
      code: `import { Button, Form, Input } from 'megnum-design';

<Form layout="vertical">
  <Form.Item label="Username" name="username" rules={[{ required: true }]}>
    <Input placeholder="Enter username" />
  </Form.Item>
  <Button type="primary" htmlType="submit">Submit</Button>
</Form>`,
      render: (
        <Form layout="vertical" style={{ maxWidth: 280 }}>
          <Form.Item label="Username" name="username" rules={[{ required: true }]}>
            <Input placeholder="Enter username" />
          </Form.Item>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form>
      ),
    },
  ],
  input: [
    {
      title: 'Basic & Search Input',
      description: 'Standard text input and search input box.',
      code: `import { Input, Space } from 'megnum-design';

<Space direction="vertical" style={{ width: '100%' }}>
  <Input placeholder="Basic usage" />
  <Input.Search placeholder="Search..." enterButton />
</Space>`,
      render: (
        <Space direction="vertical" style={{ width: '100%', maxWidth: 280 }}>
          <Input placeholder="Basic usage" />
          <Input.Search placeholder="Search..." enterButton />
        </Space>
      ),
    },
  ],
  message: [
    {
      title: 'Hook-based Messages',
      description: 'Uses message.useMessage() so messages inherit MegnumProvider context.',
      code: `import { Button, message } from 'megnum-design';

const [api, contextHolder] = message.useMessage();`,
      render: <MessageDemo />,
    },
  ],
  modal: [
    {
      title: 'Interactive Modal',
      description: 'Open a dialog inheriting Megnum theme tokens.',
      code: `import { Button, Modal } from 'megnum-design';

<Button type="primary" onClick={() => setOpen(true)}>Open Modal</Button>`,
      render: <ModalDemo />,
    },
  ],
  popconfirm: [
    {
      title: 'Confirmation Dialog',
      description: 'Confirm destructive actions before execution.',
      code: `import { Button, Popconfirm } from 'megnum-design';

<Popconfirm title="Delete this item?">
  <Button danger>Delete</Button>
</Popconfirm>`,
      render: (
        <Popconfirm title="Delete this item?">
          <Button danger>Delete</Button>
        </Popconfirm>
      ),
    },
  ],
  progress: [
    {
      title: 'Bar & Circle Progress',
      description: 'Display completion percentage clearly.',
      code: `import { Progress, Space } from 'megnum-design';

<Space size={24}>
  <Progress percent={65} style={{ width: 160 }} />
  <Progress type="circle" percent={80} size={72} />
</Space>`,
      render: (
        <Space size={24} wrap>
          <Progress percent={65} style={{ width: 160 }} />
          <Progress type="circle" percent={80} size={72} />
        </Space>
      ),
    },
  ],
  'qr-code': [
    {
      title: 'Basic QRCode',
      description: 'Generate a scannable QR code.',
      code: `import { QRCode } from 'megnum-design';

<QRCode value="https://ant.design" />`,
      render: <QRCode value="https://ant.design" size={120} />,
    },
  ],
  radio: [
    {
      title: 'Radio Group',
      description: 'Select one option from a mutually exclusive group.',
      code: `import { Radio } from 'megnum-design';

<Radio.Group defaultValue="a">
  <Radio value="a">A</Radio>
  <Radio value="b">B</Radio>
  <Radio value="c">C</Radio>
</Radio.Group>`,
      render: (
        <Radio.Group defaultValue="a">
          <Radio value="a">A</Radio>
          <Radio value="b">B</Radio>
          <Radio value="c">C</Radio>
        </Radio.Group>
      ),
    },
  ],
  rate: [
    {
      title: 'Star Rating',
      description: 'Interactive rating input.',
      code: `import { Rate } from 'megnum-design';

<Rate defaultValue={4} />`,
      render: <Rate defaultValue={4} />,
    },
  ],
  result: [
    {
      title: 'Success Result',
      description: 'Communicate outcome of a completed action.',
      code: `import { Result } from 'megnum-design';

<Result status="success" title="Successfully built megnum-design!" />`,
      render: <Result status="success" title="Successfully built megnum-design!" />,
    },
  ],
  segmented: [
    {
      title: 'Basic Segmented',
      description: 'Switch cleanly between views.',
      code: `import { Segmented } from 'megnum-design';

<Segmented options={['Daily', 'Weekly', 'Monthly', 'Yearly']} />`,
      render: <Segmented options={['Daily', 'Weekly', 'Monthly', 'Yearly']} />,
    },
  ],
  select: [
    {
      title: 'Basic Select',
      description: 'Choose from a dropdown list.',
      code: `import { Select } from 'megnum-design';

<Select defaultValue="megnum" style={{ width: 180 }} options={[...]} />`,
      render: (
        <Select
          defaultValue="megnum"
          style={{ width: 180 }}
          options={[
            { value: 'megnum', label: 'Megnum Design' },
            { value: 'antd', label: 'Ant Design' },
          ]}
        />
      ),
    },
  ],
  slider: [
    {
      title: 'Basic Slider',
      description: 'Drag to select a numeric value.',
      code: `import { Slider } from 'megnum-design';

<Slider defaultValue={45} />`,
      render: <Slider defaultValue={45} style={{ maxWidth: 260 }} />,
    },
  ],
  spin: [
    {
      title: 'Loading Spinner',
      description: 'Small, default, and large loading indicators.',
      code: `import { Space, Spin } from 'megnum-design';

<Space size={24}>
  <Spin size="small" />
  <Spin />
  <Spin size="large" />
</Space>`,
      render: (
        <Space size={24}>
          <Spin size="small" />
          <Spin />
          <Spin size="large" />
        </Space>
      ),
    },
  ],
  statistic: [
    {
      title: 'Basic Statistic',
      description: 'Highlight key metrics clearly.',
      code: `import { Space, Statistic } from 'megnum-design';

<Space size={32}>
  <Statistic title="Components" value={73} />
  <Statistic title="Upgrades" value={1} suffix="cmd" />
</Space>`,
      render: (
        <Space size={32}>
          <Statistic title="Components" value={73} />
          <Statistic title="Upgrades" value={1} suffix="cmd" />
        </Space>
      ),
    },
  ],
  steps: [
    {
      title: 'Basic Steps',
      description: 'Guide users through sequential steps.',
      code: `import { Steps } from 'megnum-design';

<Steps current={1} items={[{ title: 'Install' }, { title: 'Wrap' }, { title: 'Ship' }]} />`,
      render: (
        <Steps
          size="small"
          current={1}
          items={[{ title: 'Install' }, { title: 'Wrap' }, { title: 'Ship' }]}
        />
      ),
    },
  ],
  switch: [
    {
      title: 'Basic Switch',
      description: 'Toggle boolean state on or off.',
      code: `import { Space, Switch } from 'megnum-design';

<Space>
  <Switch defaultChecked />
  <Switch />
</Space>`,
      render: (
        <Space>
          <Switch defaultChecked />
          <Switch />
        </Space>
      ),
    },
  ],
  table: [
    {
      title: 'Basic Table',
      description: 'Structured rows and columns with sorting and pagination.',
      code: `import { Table } from 'megnum-design';

<Table columns={columns} dataSource={data} pagination={false} size="small" />`,
      render: (
        <Table
          size="small"
          pagination={false}
          columns={[
            { title: 'Component', dataIndex: 'name' },
            { title: 'Origin', dataIndex: 'origin' },
          ]}
          dataSource={[
            { key: '1', name: 'StatusTag', origin: 'Megnum Custom' },
            { key: '2', name: 'Button', origin: 'Megnum Override' },
            { key: '3', name: 'Table', origin: 'Antd Pass-through' },
          ]}
        />
      ),
    },
  ],
  tabs: [
    {
      title: 'Basic Tabs',
      description: 'Organize content into tabbed views.',
      code: `import { Tabs } from 'megnum-design';

<Tabs defaultActiveKey="1" items={[...]} />`,
      render: (
        <Tabs
          defaultActiveKey="1"
          items={[
            { key: '1', label: 'Tab 1', children: 'Content of Tab 1' },
            { key: '2', label: 'Tab 2', children: 'Content of Tab 2' },
            { key: '3', label: 'Tab 3', children: 'Content of Tab 3' },
          ]}
        />
      ),
    },
  ],
  tag: [
    {
      title: 'Colorful Tags',
      description: 'Categorize items using preset semantic colors.',
      code: `import { Space, Tag } from 'megnum-design';

<Space wrap>
  <Tag color="blue">Megnum</Tag>
  <Tag color="green">Ready</Tag>
  <Tag color="purple">Custom</Tag>
  <Tag color="orange">Deprecated</Tag>
</Space>`,
      render: (
        <Space wrap>
          <Tag color="blue">Megnum</Tag>
          <Tag color="green">Ready</Tag>
          <Tag color="purple">Custom</Tag>
          <Tag color="orange">Deprecated</Tag>
        </Space>
      ),
    },
  ],
  timeline: [
    {
      title: 'Basic Timeline',
      description: 'Display chronological milestones.',
      code: `import { Timeline } from 'megnum-design';

<Timeline items={[{ children: 'Scaffolded wrapper' }, { children: 'Added StatusTag' }, { children: 'Built Overview Site' }]} />`,
      render: (
        <Timeline
          items={[
            { children: 'Scaffolded wrapper' },
            { children: 'Added StatusTag' },
            { children: 'Built Overview Site' },
          ]}
        />
      ),
    },
  ],
  tooltip: [
    {
      title: 'Basic Tooltip',
      description: 'Contextual tip shown on hover.',
      code: `import { Button, Tooltip } from 'megnum-design';

<Tooltip title="Prompt text">
  <Button>Hover me</Button>
</Tooltip>`,
      render: (
        <Tooltip title="Prompt text from megnum-design">
          <Button>Hover me</Button>
        </Tooltip>
      ),
    },
  ],
  typography: [
    {
      title: 'Headings & Text',
      description: 'Consistent typography hierarchy.',
      code: `import { Typography } from 'megnum-design';

<Typography.Title level={4}>Megnum Design</Typography.Title>
<Typography.Paragraph type="secondary">Wrapper over Ant Design.</Typography.Paragraph>`,
      render: (
        <div>
          <Typography.Title level={4} style={{ marginTop: 0 }}>
            Megnum Design
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            Easily updatable wrapper over Ant Design.
          </Typography.Paragraph>
        </div>
      ),
    },
  ],
};
