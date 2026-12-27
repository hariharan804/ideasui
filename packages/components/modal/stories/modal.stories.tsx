import type { Meta, StoryObj } from '@storybook/react-vite';

import { Modal } from '../src';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'],
    },
    placement: {
      control: 'select',
      options: ['center', 'top', 'bottom'],
    },
    backdrop: {
      control: 'select',
      options: ['opaque', 'blur', 'transparent'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  args: {
    isOpen: true,
    title: 'IdeasUI Modal',
    description: 'Accessible dialog built on @ideasui/overlay and React Aria.',
    children: 'Press Escape or click the close button to dismiss.',
  },
};
