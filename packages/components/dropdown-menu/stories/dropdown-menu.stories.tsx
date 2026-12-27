import type { Meta, StoryObj } from '@storybook/react-vite';

import { DropdownMenu } from '../src';

const meta: Meta<typeof DropdownMenu> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DropdownMenu>;

export const Default: Story = {
  render: () => (
    <DropdownMenu
      items={[
        { id: 'edit', label: 'Edit', shortcut: '⌘E' },
        { id: 'copy', label: 'Duplicate', shortcut: '⌘D', hasSeparatorAfter: true },
        { id: 'delete', label: 'Delete', color: 'danger', shortcut: '⌫' },
      ]}
      trigger={
        <button
          className="border-border-base bg-surface text-content-primary rounded-lg border px-3 py-2 text-sm font-medium"
          type="button"
        >
          Actions
        </button>
      }
    />
  ),
};

export const WithSections: Story = {
  render: () => (
    <DropdownMenu defaultSelectedKeys={['system']} selectionMode="single">
      <DropdownMenu.Trigger>
        <button
          className="border-border-base bg-surface text-content-primary rounded-lg border px-3 py-2 text-sm font-medium"
          type="button"
        >
          Appearance
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content aria-label="Appearance options">
        <DropdownMenu.Section>
          <DropdownMenu.Label>Theme</DropdownMenu.Label>
          <DropdownMenu.Item id="light">Light</DropdownMenu.Item>
          <DropdownMenu.Item id="dark">Dark</DropdownMenu.Item>
          <DropdownMenu.Item id="system">System</DropdownMenu.Item>
        </DropdownMenu.Section>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};
