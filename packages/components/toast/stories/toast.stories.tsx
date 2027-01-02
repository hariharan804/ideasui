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
        className="bg-surface-muted text-content-primary cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        data-testid="trigger-default"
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
        data-testid="trigger-success"
        type="button"
        onClick={() =>
          toast.success('Event has been created', {
            description: 'Saved to your calendar.',
          })
        }
      >
        Success
      </button>
      <button
        className="bg-info text-on-info cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        data-testid="trigger-info"
        type="button"
        onClick={() =>
          toast.info('New update available', {
            description: 'Refresh to apply the latest changes.',
          })
        }
      >
        Info
      </button>
      <button
        className="bg-warning text-on-warning cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        data-testid="trigger-warning"
        type="button"
        onClick={() =>
          toast.warning('Approaching storage limit', {
            description: '90% of your workspace quota is used.',
          })
        }
      >
        Warning
      </button>
      <button
        className="bg-danger text-on-danger cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        data-testid="trigger-error"
        type="button"
        onClick={() =>
          toast.error('Something went wrong', {
            description: 'Please try again in a moment.',
          })
        }
      >
        Error
      </button>
      <button
        className="bg-primary text-on-primary cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        data-testid="trigger-loading"
        type="button"
        onClick={() =>
          toast.loading('Uploading files...', {
            description: '3 of 5 files completed.',
          })
        }
      >
        Loading
      </button>
      <button
        className="bg-secondary text-on-secondary cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        data-testid="trigger-with-actions"
        type="button"
        onClick={() =>
          toast('File archived', {
            description: 'Moved to Trash.',
            action: {
              label: 'Undo',
              onClick: () => {},
            },
            cancel: {
              label: 'Dismiss',
              onClick: () => {},
            },
          })
        }
      >
        With Actions
      </button>
      <button
        className="bg-content-primary text-content-inverse cursor-pointer rounded-lg px-4 py-2 text-sm font-medium"
        data-testid="trigger-inverted"
        type="button"
        onClick={() =>
          toast('High-contrast toast', {
            description: 'Inverted foreground and background tokens.',
            invert: true,
          })
        }
      >
        Inverted
      </button>
    </div>
  ),
};
