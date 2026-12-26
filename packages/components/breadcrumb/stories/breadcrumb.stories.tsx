import type { Meta, StoryObj } from '@storybook/react-vite';

import { Breadcrumb } from '../src';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'solid', 'bordered'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {
  render: (args) => (
    <Breadcrumb {...args}>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="/components">Components</Breadcrumb.Item>
      <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
    </Breadcrumb>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(['default', 'solid', 'bordered'] as const).map((variant) => (
        <Breadcrumb key={variant} variant={variant}>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/components">Components</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>{variant}</Breadcrumb.Item>
        </Breadcrumb>
      ))}
    </div>
  ),
};

export const Collapsed: Story = {
  render: () => (
    <Breadcrumb itemsAfterCollapse={2} itemsBeforeCollapse={1} maxItems={4}>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="/docs">Docs</Breadcrumb.Item>
      <Breadcrumb.Item href="/components">Components</Breadcrumb.Item>
      <Breadcrumb.Item href="/navigation">Navigation</Breadcrumb.Item>
      <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
    </Breadcrumb>
  ),
};
