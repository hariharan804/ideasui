import type { Meta, StoryObj } from '@storybook/react-vite';

import { FileUpload } from '../src';

const meta: Meta<typeof FileUpload> = {
  title: 'Forms/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
  args: {
    label: 'Attachments',
    description: 'PNG, JPG, or PDF up to 5 MB each.',
    variant: 'dropzone',
    size: 'md',
    multiple: true,
    isRequired: false,
    isDisabled: false,
    isReadOnly: false,
    isInvalid: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['dropzone', 'button', 'card', 'compact'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {};

export const ButtonVariant: Story = {
  args: {
    label: 'Resume',
    description: 'PDF or DOCX up to 2 MB.',
    variant: 'button',
    multiple: false,
  },
};

export const Invalid: Story = {
  args: {
    label: 'Verification ID',
    isRequired: true,
    isInvalid: true,
    errorMessage: 'Please upload a valid government ID document.',
  },
};
