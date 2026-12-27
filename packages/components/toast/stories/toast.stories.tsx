import type { Meta, StoryObj } from '@storybook/react-vite';

import { Toaster, toast } from '../src';

const meta: Meta<typeof Toaster> = {
  title: 'Overlays/Toast',
  component: Toaster,
  tags: ['autodocs'],
  args: {
    position: 'bottom-right',
    expand: false,
    visibleToasts: 3,
    richColors: true,
    closeButton: true,
    invert: false,
    duration: 4000,
    containerAriaLabel: 'Notifications',
  },
  argTypes: {
    position: {
      control: 'select',
      options: [
        'top-left',
        'top-center',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toaster>;

export const Default: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      <Toaster {...args} />
      <button
        className="bg-primary text-on-primary cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        type="button"
        onClick={() =>
          toast('Event has been created', {
            description: 'Monday, January 3rd at 6:00 PM',
          })
        }
      >
        Default Toast
      </button>
      <button
        className="bg-success text-on-success cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        type="button"
        onClick={() => toast.success('Event has been created')}
      >
        Success
      </button>
      <button
        className="bg-danger text-on-danger cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        type="button"
        onClick={() => toast.error('Something went wrong')}
      >
        Error
      </button>
    </div>
  ),
};
