import type { Meta, StoryObj } from '@storybook/react-vite';

import { Table } from '../src';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  args: {
    variant: 'default',
    size: 'md',
    radius: 'lg',
    isHoverable: true,
    isStickyHeader: false,
    isFullWidth: true,
    caption: 'Team members',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role' },
      { key: 'status', label: 'Status' },
      { key: 'location', label: 'Location', align: 'end' },
    ],
    rows: [
      {
        id: '1',
        name: 'Ava Patel',
        role: 'Design Lead',
        status: 'Active',
        location: 'San Francisco',
      },
      { id: '2', name: 'Liam Chen', role: 'Staff Engineer', status: 'Active', location: 'Toronto' },
      {
        id: '3',
        name: 'Maya Brooks',
        role: 'Product Manager',
        status: 'Invited',
        location: 'London',
      },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof Table>;

export const Default: Story = {};

export const Bordered: Story = {
  args: { variant: 'bordered' },
};

export const Striped: Story = {
  args: { variant: 'striped' },
};

export const Minimal: Story = {
  args: { variant: 'minimal' },
};

export const Elevated: Story = {
  args: { variant: 'elevated' },
};

export const Compact: Story = {
  args: { variant: 'compact', size: 'sm' },
};

export const Empty: Story = {
  args: { rows: [], emptyContent: 'No team members found.' },
};
