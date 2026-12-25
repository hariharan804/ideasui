import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX, ReactNode } from 'react';

import { Box } from '@ideasui/box';

import { HStack, Stack, VStack } from '../src';

const meta: Meta<typeof Stack> = {
  title: 'Primitives/Stack',
  component: Stack,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Stack>;

function Item({ children }: { readonly children: ReactNode }): JSX.Element {
  return (
    <Box
      align="center"
      className="text-content-primary min-w-12 text-sm font-medium"
      display="flex"
      justify="center"
      p="4"
      radius="md"
      shadow="sm"
      surface="raised"
    >
      {children}
    </Box>
  );
}

export const Vertical: Story = {
  render: () => (
    <VStack gap="4" w="48">
      <Item>Item 1</Item>
      <Item>Item 2</Item>
      <Item>Item 3</Item>
    </VStack>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <HStack gap="4">
      <Item>A</Item>
      <Item>B</Item>
      <Item>C</Item>
    </HStack>
  ),
};

export const GapScale: Story = {
  render: () => (
    <VStack gap="8">
      {(['1', '2', '4', '6', '8', '12'] as const).map((gap) => (
        <Box key={gap}>
          <p className="text-content-secondary mb-2 text-xs">gap=&quot;{gap}&quot;</p>
          <HStack gap={gap}>
            <Item>A</Item>
            <Item>B</Item>
            <Item>C</Item>
          </HStack>
        </Box>
      ))}
    </VStack>
  ),
};

export const Align: Story = {
  render: () => (
    <VStack gap="8">
      {(['start', 'center', 'end', 'stretch', 'baseline'] as const).map((align) => (
        <Box key={align}>
          <p className="text-content-secondary mb-2 text-xs">align=&quot;{align}&quot;</p>
          <HStack align={align} gap="4" h="20" p="3" radius="md" surface="muted">
            <Item>Short</Item>
            <Box
              className="text-content-primary text-sm"
              p="4"
              radius="md"
              shadow="sm"
              surface="raised"
            >
              Taller
              <br />
              item
            </Box>
            <Item>Short</Item>
          </HStack>
        </Box>
      ))}
    </VStack>
  ),
};

export const Justify: Story = {
  render: () => (
    <VStack gap="6">
      {(['start', 'center', 'end', 'between', 'around', 'evenly'] as const).map((justify) => (
        <Box key={justify}>
          <p className="text-content-secondary mb-2 text-xs">justify=&quot;{justify}&quot;</p>
          <HStack gap="4" justify={justify} p="3" radius="md" surface="muted">
            <Item>A</Item>
            <Item>B</Item>
            <Item>C</Item>
          </HStack>
        </Box>
      ))}
    </VStack>
  ),
};

export const Wrap: Story = {
  render: () => (
    <Box maxW="80">
      <p className="text-content-secondary mb-2 text-xs">
        wrap=&quot;wrap&quot; — wraps to next line
      </p>
      <HStack gap="3" wrap="wrap">
        {['React', 'TypeScript', 'Tailwind', 'Vitest', 'Storybook', 'OKLCH', 'IdeasUI'].map(
          (tag) => (
            <Box key={tag} px="3" py="1" radius="full" shadow="sm" surface="raised">
              <span className="text-content-primary text-xs">{tag}</span>
            </Box>
          ),
        )}
      </HStack>
    </Box>
  ),
};

export const WithDividerHorizontal: Story = {
  render: () => (
    <HStack align="center" divider={<Box className="bg-border-base" h="4" w="px" />} gap="4">
      <span className="text-content-primary text-sm">Home</span>
      <span className="text-content-primary text-sm">About</span>
      <span className="text-content-primary text-sm">Blog</span>
      <span className="text-content-primary text-sm">Contact</span>
    </HStack>
  ),
};

export const WithDividerVertical: Story = {
  render: () => (
    <VStack divider={<Box className="bg-border-base" h="px" w="full" />} gap="4" w="64">
      <Box px="2" py="1">
        <span className="text-content-primary text-sm">Section A</span>
      </Box>
      <Box px="2" py="1">
        <span className="text-content-primary text-sm">Section B</span>
      </Box>
      <Box px="2" py="1">
        <span className="text-content-primary text-sm">Section C</span>
      </Box>
    </VStack>
  ),
};

export const Inline: Story = {
  render: () => (
    <p className="text-content-primary text-sm">
      Status:{' '}
      <HStack isInline align="center" gap="1">
        <Box className="bg-success" h="2" radius="full" w="2" />
        <span>Active</span>
      </HStack>
    </p>
  ),
};

export const SemanticList: Story = {
  render: () => (
    <Stack as="ul" className="m-0 list-none p-0" gap="2">
      {['Dashboard', 'Settings', 'Billing', 'Team', 'Sign out'].map((item) => (
        <Box
          key={item}
          as="li"
          className="text-content-primary hover:bg-surface-subtle cursor-pointer text-sm"
          px="4"
          py="2.5"
          radius="md"
          surface="muted"
        >
          {item}
        </Box>
      ))}
    </Stack>
  ),
};

export const NavBar: Story = {
  render: () => (
    <HStack align="center" as="header" justify="between" px="6" py="4" shadow="sm" surface="raised">
      <span className="text-content-primary text-base font-bold">IdeasUI</span>
      <HStack aria-label="Main navigation" as="nav" gap="6">
        {['Docs', 'Components', 'Blog', 'GitHub'].map((item) => (
          <a
            key={item}
            className="text-content-secondary hover:text-content-primary text-sm"
            href={`#${item.toLowerCase()}`}
          >
            {item}
          </a>
        ))}
      </HStack>
      <HStack gap="3">
        <Box
          border
          as="button"
          borderColor="default"
          className="text-content-primary cursor-pointer text-sm"
          px="4"
          py="2"
          radius="md"
        >
          Sign in
        </Box>
        <Box
          as="button"
          className="text-primary cursor-pointer text-sm font-medium"
          px="4"
          py="2"
          radius="md"
          shadow="sm"
          surface="raised"
        >
          Get started
        </Box>
      </HStack>
    </HStack>
  ),
};

export const FormFields: Story = {
  render: () => (
    <VStack gap="5" maxW="96">
      <VStack gap="1.5">
        <label className="text-content-primary text-sm font-medium" htmlFor="stack-full-name">
          Full name
        </label>
        <Box
          border
          as="input"
          borderColor="default"
          className="text-content-primary focus:border-primary text-sm outline-none"
          id="stack-full-name"
          px="3"
          py="2"
          radius="md"
          surface="default"
          w="full"
        />
      </VStack>
      <VStack gap="1.5">
        <label className="text-content-primary text-sm font-medium" htmlFor="stack-email">
          Email
        </label>
        <Box
          border
          as="input"
          borderColor="default"
          className="text-content-primary focus:border-primary text-sm outline-none"
          id="stack-email"
          px="3"
          py="2"
          radius="md"
          surface="default"
          w="full"
        />
      </VStack>
      <HStack gap="3" justify="end">
        <Box
          border
          as="button"
          borderColor="default"
          className="text-content-primary cursor-pointer text-sm"
          px="4"
          py="2"
          radius="md"
        >
          Cancel
        </Box>
        <Box
          as="button"
          className="bg-primary text-on-primary cursor-pointer text-sm font-medium"
          px="4"
          py="2"
          radius="md"
        >
          Save
        </Box>
      </HStack>
    </VStack>
  ),
};

export const CenteredHero: Story = {
  render: () => (
    <VStack align="center" gap="6" justify="center" minH="64" p="8" radius="2xl" surface="muted">
      <Box
        align="center"
        display="flex"
        h="12"
        justify="center"
        radius="xl"
        shadow="md"
        surface="raised"
        w="12"
      >
        <span className="text-xl">✦</span>
      </Box>
      <VStack align="center" gap="2">
        <h2 className="text-content-primary text-xl font-bold">Welcome to IdeasUI</h2>
        <p className="text-content-secondary max-w-xs text-center text-sm">
          A fully accessible, theme-aware component library built on OKLCH tokens.
        </p>
      </VStack>
      <HStack gap="3">
        <Box
          as="button"
          className="bg-primary text-on-primary cursor-pointer text-sm font-medium"
          px="5"
          py="2.5"
          radius="lg"
        >
          Get started
        </Box>
        <Box
          border
          as="button"
          borderColor="default"
          className="text-content-primary cursor-pointer text-sm font-medium"
          px="5"
          py="2.5"
          radius="lg"
        >
          Learn more
        </Box>
      </HStack>
    </VStack>
  ),
};

export const Playground: Story = {
  args: {
    direction: 'column',
    gap: '4',
    align: 'stretch',
    justify: 'start',
    wrap: 'nowrap',
    isInline: false,
  },
  render: (args) => (
    <Stack {...args}>
      <Item>Item 1</Item>
      <Item>Item 2</Item>
      <Item>Item 3</Item>
    </Stack>
  ),
};
