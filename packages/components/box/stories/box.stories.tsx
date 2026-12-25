import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../src';

const meta: Meta<typeof Box> = {
  title: 'Primitives/Box',
  component: Box,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Box>;

export const Default: Story = {
  render: () => (
    <Box p="6" radius="lg" shadow="md" surface="raised">
      <p className="text-content-primary text-sm">Default Box</p>
    </Box>
  ),
};

export const Surfaces: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="4">
      {(['default', 'muted', 'subtle', 'raised', 'overlay'] as const).map((surface) => (
        <Box key={surface} border p="4" radius="md" surface={surface}>
          <p className="text-content-primary text-sm font-medium">surface=&quot;{surface}&quot;</p>
        </Box>
      ))}
    </Box>
  ),
};

export const Radius: Story = {
  render: () => (
    <Box display="flex" gap="4" wrap="wrap">
      {(['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const).map((radius) => (
        <Box
          key={radius}
          align="center"
          display="flex"
          h="16"
          justify="center"
          p="4"
          radius={radius}
          shadow="sm"
          surface="raised"
          w="32"
        >
          <p className="text-content-secondary text-xs">{radius}</p>
        </Box>
      ))}
    </Box>
  ),
};

export const Shadow: Story = {
  render: () => (
    <Box display="flex" gap="8" p="8" wrap="wrap">
      {(['none', 'sm', 'md', 'lg', 'xl'] as const).map((shadow) => (
        <Box
          key={shadow}
          align="center"
          display="flex"
          h="20"
          justify="center"
          p="6"
          radius="lg"
          shadow={shadow}
          surface="raised"
          w="32"
        >
          <p className="text-content-secondary text-xs">{shadow}</p>
        </Box>
      ))}
    </Box>
  ),
};

export const Spacing: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="4">
      {(['2', '4', '6', '8', '12'] as const).map((size) => (
        <Box key={size} border p={size} radius="md" surface="muted">
          <p className="text-content-secondary text-xs">p=&quot;{size}&quot;</p>
        </Box>
      ))}
    </Box>
  ),
};

export const Border: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="4">
      {(['default', 'primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Box key={color} border borderColor={color} p="4" radius="md">
          <p className="text-content-secondary text-xs">borderColor=&quot;{color}&quot;</p>
        </Box>
      ))}
      <Box border borderColor="primary" borderStyle="dashed" p="4" radius="md">
        <p className="text-content-secondary text-xs">borderStyle=&quot;dashed&quot;</p>
      </Box>
      <Box border borderColor="neutral" borderStyle="dotted" p="4" radius="md">
        <p className="text-content-secondary text-xs">borderStyle=&quot;dotted&quot;</p>
      </Box>
    </Box>
  ),
};

export const FlexLayout: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="6">
      <Box align="center" display="flex" gap="4" p="4" radius="md" surface="muted">
        {['A', 'B', 'C'].map((letter) => (
          <Box
            key={letter}
            align="center"
            display="flex"
            h="12"
            justify="center"
            p="4"
            radius="md"
            shadow="sm"
            surface="raised"
            w="12"
          >
            <span className="text-content-primary text-sm font-semibold">{letter}</span>
          </Box>
        ))}
      </Box>
      <Box align="center" display="flex" justify="between" p="4" radius="md" surface="muted">
        <span className="text-content-primary text-sm">Left</span>
        <span className="text-content-primary text-sm">Right</span>
      </Box>
      <Box display="flex" gap="3" p="4" radius="md" surface="muted" wrap="wrap">
        {Array.from({ length: 8 }, (_, index) => (
          <Box key={index} p="3" radius="md" shadow="sm" surface="raised">
            <span className="text-content-secondary text-xs">Item {index + 1}</span>
          </Box>
        ))}
      </Box>
    </Box>
  ),
};

export const GridLayout: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="6">
      <Box cols={3} display="grid" gap="4">
        {Array.from({ length: 6 }, (_, index) => (
          <Box key={index} p="4" radius="md" shadow="sm" surface="raised">
            <p className="text-content-secondary text-xs">Col {index + 1}</p>
          </Box>
        ))}
      </Box>
      <Box cols={2} display="grid" gap="4">
        {Array.from({ length: 4 }, (_, index) => (
          <Box key={index} p="4" radius="md" surface="muted">
            <p className="text-content-secondary text-xs">Item {index + 1}</p>
          </Box>
        ))}
      </Box>
    </Box>
  ),
};

export const SemanticHTML: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="4">
      <Box
        align="center"
        as="header"
        display="flex"
        justify="between"
        px="6"
        py="4"
        shadow="sm"
        surface="raised"
      >
        <span className="text-content-primary text-sm font-semibold">Header</span>
        <span className="text-content-secondary text-xs">nav items</span>
      </Box>
      <Box display="flex" gap="4">
        <Box as="aside" p="4" radius="md" surface="muted" w="48">
          <p className="text-content-secondary text-xs">Sidebar (aside)</p>
        </Box>
        <Box as="main" className="flex-1" p="4" radius="md" surface="default">
          <p className="text-content-secondary text-xs">Main content</p>
        </Box>
      </Box>
      <Box as="footer" px="6" py="4" surface="muted">
        <p className="text-content-secondary text-xs">Footer</p>
      </Box>
    </Box>
  ),
};

export const CardComposition: Story = {
  render: () => (
    <Box maxW="96" overflow="hidden" radius="xl" shadow="md" surface="raised">
      <Box align="center" as="figure" display="flex" h="40" justify="center" surface="muted">
        <span className="text-content-tertiary text-sm">Image placeholder</span>
      </Box>
      <Box direction="column" display="flex" gap="3" p="6">
        <Box align="center" display="flex" justify="between">
          <h3 className="text-content-primary text-base font-semibold">Card Title</h3>
          <span className="text-content-secondary text-xs">Tag</span>
        </Box>
        <p className="text-content-secondary text-sm leading-relaxed">
          Card description text goes here. This is a composed layout using Box primitives.
        </p>
      </Box>
    </Box>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="4">
      <Box isDisabled p="6" radius="lg" shadow="sm" surface="raised">
        <p className="text-content-primary text-sm">This region is disabled</p>
      </Box>
      <Box p="6" radius="lg" shadow="sm" surface="raised">
        <p className="text-content-primary text-sm">This region is enabled</p>
      </Box>
    </Box>
  ),
};

export const ScreenReaderOnly: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="4">
      <Box srOnly>This text is only visible to screen readers — not rendered visually.</Box>
      <Box p="4" radius="md" surface="muted">
        <p className="text-content-primary text-sm">
          The sr-only Box above this is invisible but remains accessible in the DOM.
        </p>
      </Box>
    </Box>
  ),
};

export const OverflowScroll: Story = {
  render: () => (
    <Box border h="48" overflowY="auto" p="4" radius="lg" surface="muted">
      {Array.from({ length: 20 }, (_, index) => (
        <Box
          key={index}
          border
          borderColor="default"
          borderStyle="dashed"
          mb="2"
          px="3"
          py="2"
          radius="sm"
        >
          <p className="text-content-secondary text-xs">Row {index + 1}</p>
        </Box>
      ))}
    </Box>
  ),
};

export const Playground: Story = {
  args: {
    p: '6',
    surface: 'raised',
    radius: 'lg',
    shadow: 'md',
    border: false,
    isDisabled: false,
    srOnly: false,
    children: 'Box content',
  },
  render: (args) => <Box {...args} />,
};
