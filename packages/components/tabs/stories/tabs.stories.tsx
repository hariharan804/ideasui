import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tabs } from '../src';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <Tabs defaultSelectedKey="overview">
      <Tabs.List aria-label="Project sections">
        <Tabs.Tab id="overview">Overview</Tabs.Tab>
        <Tabs.Tab id="analytics">Analytics</Tabs.Tab>
        <Tabs.Tab id="settings">Settings</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="overview">Overview panel content.</Tabs.Panel>
      <Tabs.Panel id="analytics">Analytics metrics content.</Tabs.Panel>
      <Tabs.Panel id="settings">Workspace settings content.</Tabs.Panel>
    </Tabs>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {(['solid', 'underline', 'bordered', 'light'] as const).map((variant) => (
        <Tabs key={variant} defaultSelectedKey="a" variant={variant}>
          <Tabs.List aria-label={`${variant} tabs`}>
            <Tabs.Tab id="a">Overview</Tabs.Tab>
            <Tabs.Tab id="b">Members</Tabs.Tab>
            <Tabs.Tab id="c">Billing</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="a">Variant: {variant}</Tabs.Panel>
          <Tabs.Panel id="b">Members list</Tabs.Panel>
          <Tabs.Panel id="c">Billing history</Tabs.Panel>
        </Tabs>
      ))}
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultSelectedKey="general" orientation="vertical" variant="light">
      <Tabs.List aria-label="Settings">
        <Tabs.Tab id="general">General</Tabs.Tab>
        <Tabs.Tab id="security">Security</Tabs.Tab>
        <Tabs.Tab id="billing">Billing</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="general">General settings panel.</Tabs.Panel>
      <Tabs.Panel id="security">Security preferences panel.</Tabs.Panel>
      <Tabs.Panel id="billing">Billing information panel.</Tabs.Panel>
    </Tabs>
  ),
};
