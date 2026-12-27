import type { Meta, StoryObj } from '@storybook/react-vite';

import { EmptyState } from '../src';

const meta: Meta<typeof EmptyState> = {
  title: 'Data Display/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  args: {
    variant: 'bordered',
    size: 'md',
    align: 'center',
    mediaVariant: 'icon',
    title: 'No projects yet',
    description: 'Create your first project to organize components and documentation.',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'bordered', 'surface', 'minimal'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    align: {
      control: 'select',
      options: ['center', 'start'],
    },
    mediaVariant: {
      control: 'select',
      options: ['default', 'icon', 'outline'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <EmptyState description="Clean borderless layout." title="Default" variant="default" />
      <EmptyState
        description="Dashed subtle container border."
        title="Bordered"
        variant="bordered"
      />
      <EmptyState description="Elevated subtle surface card." title="Surface" variant="surface" />
      <EmptyState description="Compact inline message." title="Minimal" variant="minimal" />
    </div>
  ),
};
