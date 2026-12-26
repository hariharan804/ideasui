import type { Meta, StoryObj } from '@storybook/react-vite';

import { Accordion } from '../src';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'bordered', 'splitted', 'shadow'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    selectionMode: {
      control: 'select',
      options: ['single', 'multiple'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: (args) => (
    <Accordion {...args} defaultExpandedKeys={['faq-1']}>
      <Accordion.Item id="faq-1">
        <Accordion.Trigger>What is IdeasUI?</Accordion.Trigger>
        <Accordion.Content>
          A modern React component library built with Tailwind CSS v4, React Aria, and OKLCH tokens.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item id="faq-2">
        <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
        <Accordion.Content>
          Yes — every component targets WCAG 2.1 AA and passes vitest-axe with zero violations.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};

export const Splitted: Story = {
  render: () => (
    <Accordion defaultExpandedKeys={['a']} selectionMode="multiple" variant="splitted">
      <Accordion.Item id="a">
        <Accordion.Trigger>Design Tokens</Accordion.Trigger>
        <Accordion.Content>Unified OKLCH semantic color system.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item id="b">
        <Accordion.Trigger>Standalone CSS</Accordion.Trigger>
        <Accordion.Content>Use components without Tailwind via @ideasui/styles.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
};
