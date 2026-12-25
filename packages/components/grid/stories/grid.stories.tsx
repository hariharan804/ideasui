import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX, ReactNode } from 'react';

import { Box } from '@ideasui/box';

import { Grid, GridItem } from '../src';

const meta: Meta<typeof Grid> = {
  title: 'Primitives/Grid',
  component: Grid,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Grid>;

function Cell({
  children,
  span,
}: {
  readonly children: ReactNode;
  readonly span?: boolean;
}): JSX.Element {
  return (
    <Box
      align="center"
      className="text-content-primary min-h-16 text-sm font-medium"
      display="flex"
      justify="center"
      p="4"
      radius="md"
      shadow="sm"
      surface={span ? 'overlay' : 'raised'}
    >
      {children}
    </Box>
  );
}

export const EqualColumns: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="8">
      {([2, 3, 4, 6] as const).map((count) => (
        <Box key={count}>
          <p className="text-content-secondary mb-2 text-xs">cols={count}</p>
          <Grid cols={count} gap="4">
            {Array.from({ length: count }, (_, index) => (
              <Cell key={index}>{index + 1}</Cell>
            ))}
          </Grid>
        </Box>
      ))}
    </Box>
  ),
};

export const AsymmetricColumns: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="8">
      <Box>
        <p className="text-content-secondary mb-2 text-xs">cols=&quot;1fr 2fr&quot;</p>
        <Grid cols="1fr 2fr" gap="4">
          <Cell>1fr</Cell>
          <Cell>2fr</Cell>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">cols=&quot;1fr 2fr 1fr&quot;</p>
        <Grid cols="1fr 2fr 1fr" gap="4">
          <Cell>1fr</Cell>
          <Cell>2fr</Cell>
          <Cell>1fr</Cell>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">cols=&quot;200px 1fr&quot;</p>
        <Grid cols="200px 1fr" gap="4">
          <Cell>200px</Cell>
          <Cell>1fr</Cell>
        </Grid>
      </Box>
    </Box>
  ),
};

export const Spanning: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="8">
      <Box>
        <p className="text-content-secondary mb-2 text-xs">colSpan=2 in a 3-col grid</p>
        <Grid cols={3} gap="4">
          <GridItem colSpan={2}>
            <Cell span>Spans 2</Cell>
          </GridItem>
          <Cell>1</Cell>
          <Cell>2</Cell>
          <Cell>3</Cell>
          <Cell>4</Cell>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">colSpan=&quot;full&quot;</p>
        <Grid cols={3} gap="4">
          <Cell>1</Cell>
          <Cell>2</Cell>
          <Cell>3</Cell>
          <GridItem colSpan="full">
            <Cell span>Full width</Cell>
          </GridItem>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">rowSpan=2</p>
        <Grid cols={3} gap="4" rows={2}>
          <GridItem rowSpan={2}>
            <Cell span>Row span 2</Cell>
          </GridItem>
          <Cell>A</Cell>
          <Cell>B</Cell>
          <Cell>C</Cell>
          <Cell>D</Cell>
        </Grid>
      </Box>
    </Box>
  ),
};

export const AutoFillResponsive: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="8">
      <Box>
        <p className="text-content-secondary mb-2 text-xs">
          cols=&quot;repeat(auto-fill, minmax(160px, 1fr))&quot;
        </p>
        <Grid cols="repeat(auto-fill, minmax(160px, 1fr))" gap="4">
          {Array.from({ length: 8 }, (_, index) => (
            <Cell key={index}>Card {index + 1}</Cell>
          ))}
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">
          cols=&quot;repeat(auto-fit, minmax(160px, 1fr))&quot;
        </p>
        <Grid cols="repeat(auto-fit, minmax(160px, 1fr))" gap="4">
          {Array.from({ length: 3 }, (_, index) => (
            <Cell key={index}>Card {index + 1}</Cell>
          ))}
        </Grid>
      </Box>
    </Box>
  ),
};

export const NamedAreas: Story = {
  render: () => (
    <Grid
      border
      areas='"sidebar header" "sidebar main" "sidebar footer"'
      borderColor="default"
      cols="180px 1fr"
      gap="0"
      overflow="hidden"
      radius="xl"
      rows="56px 1fr 48px"
      style={{ height: 400 }}
    >
      <GridItem area="sidebar" p="4" surface="muted">
        <p className="text-content-secondary text-xs font-semibold tracking-wide uppercase">
          Sidebar
        </p>
      </GridItem>
      <GridItem area="header" className="flex items-center" px="6" shadow="sm" surface="raised">
        <p className="text-content-primary text-sm font-semibold">Header</p>
      </GridItem>
      <GridItem area="main" p="6">
        <p className="text-content-secondary text-sm">Main content area</p>
      </GridItem>
      <GridItem area="footer" className="flex items-center" px="6" surface="muted">
        <p className="text-content-tertiary text-xs">Footer</p>
      </GridItem>
    </Grid>
  ),
};

export const ExplicitPlacement: Story = {
  render: () => (
    <Grid cols={4} gap="4" rows={3} style={{ height: 280 }}>
      <GridItem colEnd={3} colStart={1} rowEnd={2} rowStart={1}>
        <Cell span>col 1–2, row 1</Cell>
      </GridItem>
      <GridItem colEnd={5} colStart={3} rowEnd={3} rowStart={1}>
        <Cell span>col 3–4, row 1–2</Cell>
      </GridItem>
      <GridItem colEnd={2} colStart={1} rowEnd={4} rowStart={2}>
        <Cell span>col 1, row 2–3</Cell>
      </GridItem>
      <GridItem colEnd={3} colStart={2} rowEnd={3} rowStart={2}>
        <Cell>col 2, row 2</Cell>
      </GridItem>
      <GridItem colEnd={4} colStart={2} rowEnd={4} rowStart={3}>
        <Cell span>col 2–3, row 3</Cell>
      </GridItem>
      <GridItem colEnd={5} colStart={4} rowEnd={4} rowStart={3}>
        <Cell>col 4, row 3</Cell>
      </GridItem>
    </Grid>
  ),
};

export const AutoFlowDense: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="8">
      <Box>
        <p className="text-content-secondary mb-2 text-xs">
          autoFlow=&quot;row&quot; (gap visible)
        </p>
        <Grid autoFlow="row" cols={3} gap="4">
          <GridItem colSpan={2}>
            <Cell span>Span 2</Cell>
          </GridItem>
          <Cell>1</Cell>
          <Cell>2</Cell>
          <Cell>3</Cell>
          <Cell>4</Cell>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">
          autoFlow=&quot;dense&quot; (gap filled)
        </p>
        <Grid autoFlow="dense" cols={3} gap="4">
          <GridItem colSpan={2}>
            <Cell span>Span 2</Cell>
          </GridItem>
          <Cell>1</Cell>
          <Cell>2</Cell>
          <Cell>3</Cell>
          <Cell>4</Cell>
        </Grid>
      </Box>
    </Box>
  ),
};

export const Alignment: Story = {
  render: () => (
    <Box direction="column" display="flex" gap="8">
      {(['start', 'center', 'end', 'stretch'] as const).map((align) => (
        <Box key={align}>
          <p className="text-content-secondary mb-2 text-xs">align=&quot;{align}&quot;</p>
          <Grid
            align={align}
            cols={3}
            gap="4"
            p="3"
            radius="md"
            style={{ height: 80 }}
            surface="muted"
          >
            <Cell>A</Cell>
            <Cell>B</Cell>
            <Cell>C</Cell>
          </Grid>
        </Box>
      ))}
    </Box>
  ),
};

export const CardGrid: Story = {
  render: () => (
    <Grid cols="repeat(auto-fill, minmax(200px, 1fr))" gap="6" p="6" radius="2xl" surface="muted">
      {['Design', 'Build', 'Ship', 'Scale', 'Theme', 'Test'].map((title, index) => (
        <Box key={title} overflow="hidden" radius="xl" shadow="md" surface="raised">
          <Box align="center" display="flex" h="32" justify="center" surface="subtle">
            <span className="text-content-secondary text-sm font-semibold">0{index + 1}</span>
          </Box>
          <Box direction="column" display="flex" gap="1" p="4">
            <p className="text-content-primary text-sm font-semibold">{title}</p>
            <p className="text-content-secondary text-xs">Description text goes here.</p>
          </Box>
        </Box>
      ))}
    </Grid>
  ),
};

export const MasonryStyle: Story = {
  render: () => {
    const blocks = [
      { id: 'm1', height: 80 },
      { id: 'm2', height: 140 },
      { id: 'm3', height: 100 },
      { id: 'm4', height: 160 },
      { id: 'm5', height: 80 },
      { id: 'm6', height: 120 },
      { id: 'm7', height: 100 },
      { id: 'm8', height: 80 },
      { id: 'm9', height: 140 },
    ];

    return (
      <Grid autoFlow="dense" cols={3} gap="4">
        {blocks.map(({ id, height }) => (
          <GridItem key={id} rowSpan={height > 120 ? 2 : 1}>
            <Box
              align="center"
              display="flex"
              justify="center"
              p="4"
              radius="lg"
              shadow="sm"
              style={{ height }}
              surface="raised"
            >
              <span className="text-content-secondary text-xs">{height}px</span>
            </Box>
          </GridItem>
        ))}
      </Grid>
    );
  },
};

export const SemanticListGrid: Story = {
  render: () => (
    <Grid as="ul" className="m-0 list-none p-0" cols={3} gap="4">
      {['React', 'TypeScript', 'Tailwind', 'Vitest', 'Storybook', 'OKLCH'].map((tech) => (
        <GridItem key={tech} as="li" p="4" radius="lg" shadow="sm" surface="raised">
          <p className="text-content-primary text-sm font-medium">{tech}</p>
        </GridItem>
      ))}
    </Grid>
  ),
};

export const Playground: Story = {
  args: {
    cols: 3,
    gap: '4',
    align: 'stretch',
    justify: 'stretch',
    autoFlow: 'row',
    isInline: false,
  },
  render: (args) => (
    <Grid {...args}>
      {Array.from({ length: 6 }, (_, index) => (
        <Cell key={index}>{index + 1}</Cell>
      ))}
    </Grid>
  ),
};
