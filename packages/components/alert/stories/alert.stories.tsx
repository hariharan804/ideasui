import type { Meta, StoryObj } from '@storybook/react-vite';

import { Alert } from '../src';

const meta: Meta<typeof Alert> = {
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: {
    status: 'info',
    variant: 'soft',
    size: 'md',
    radius: 'lg',
    title: 'Heads up!',
    description: 'You can add components to your app using the CLI.',
    hideIcon: false,
    isDismissable: false,
  },
  argTypes: {
    status: {
      control: 'select',
      options: ['default', 'info', 'success', 'warning', 'danger'],
    },
    variant: {
      control: 'select',
      options: ['soft', 'solid', 'outline', 'bordered', 'subtle', 'accent'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    radius: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'full'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {};

export const Statuses: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert description="Neutral system message." status="default" title="Default" />
      <Alert description="New updates are available." status="info" title="Information" />
      <Alert description="Your profile was updated." status="success" title="Success" />
      <Alert description="Your trial expires in 3 days." status="warning" title="Warning" />
      <Alert description="Could not save your changes." status="danger" title="Error" />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert description="Soft tinted background." status="info" title="Soft" variant="soft" />
      <Alert description="High-emphasis solid fill." status="info" title="Solid" variant="solid" />
      <Alert
        description="Outlined border treatment."
        status="info"
        title="Outline"
        variant="outline"
      />
      <Alert
        description="Surface card with subtle border."
        status="info"
        title="Bordered"
        variant="bordered"
      />
      <Alert
        description="Neutral surface with colored icon."
        status="info"
        title="Subtle"
        variant="subtle"
      />
      <Alert
        description="Leading logical start border."
        status="info"
        title="Accent"
        variant="accent"
      />
    </div>
  ),
};

export const Dismissable: Story = {
  args: {
    status: 'success',
    title: 'Deployment complete',
    description: 'Version 2.4.0 is now live in production.',
    isDismissable: true,
  },
};

export const Compound: Story = {
  render: () => (
    <Alert status="warning" variant="accent">
      <Alert.Icon />
      <Alert.Content>
        <Alert.Title>API key expiring soon</Alert.Title>
        <Alert.Description>
          Rotate your production key before December 31 to avoid downtime.
        </Alert.Description>
      </Alert.Content>
      <Alert.CloseButton aria-label="Dismiss API key warning" />
    </Alert>
  ),
};
