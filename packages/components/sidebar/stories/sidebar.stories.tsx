import type { Meta, StoryObj } from '@storybook/react-vite';

import { Sidebar } from '../src';

const meta: Meta<typeof Sidebar> = {
  title: 'Components/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  render: () => (
    <div className="border-border-base h-96 overflow-hidden rounded-xl border">
      <Sidebar.Provider className="h-full">
        <Sidebar
          activeKey="home"
          header={<span className="font-semibold">IdeasUI</span>}
          items={[
            { id: 'home', label: 'Home' },
            { id: 'inbox', label: 'Inbox', badge: '12' },
            { id: 'settings', label: 'Settings' },
          ]}
        />
        <Sidebar.Inset className="p-4">
          <Sidebar.Trigger />
          <p className="text-content-secondary mt-4 text-sm">Main content area</p>
        </Sidebar.Inset>
      </Sidebar.Provider>
    </div>
  ),
};
