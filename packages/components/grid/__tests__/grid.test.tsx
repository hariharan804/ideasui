import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expectAccessible } from '@ideasui/utils/test';

import { Grid, GridItem } from '../src';

describe('Grid Component Suite', () => {
  describe('Anatomy & Display Names', () => {
    it('sets correct displayNames for Grid and GridItem', () => {
      expect(Grid.displayName).toBe('IdeasUI.Grid');
      expect(GridItem.displayName).toBe('IdeasUI.GridItem');
      expect(Grid.Item).toBe(GridItem);
    });

    it('renders Grid with data-slot="grid" and default classes', () => {
      render(<Grid data-testid="grid">Content</Grid>);

      const element = screen.getByTestId('grid');

      expect(element.tagName).toBe('DIV');
      expect(element).toHaveAttribute('data-slot', 'grid');
      expect(element).toHaveClass(
        'ideasui-grid',
        'grid',
        'items-stretch',
        'justify-items-stretch',
        'grid-flow-row',
      );
    });

    it('renders GridItem with data-slot="grid-item"', () => {
      render(<GridItem data-testid="item">Cell</GridItem>);

      const element = screen.getByTestId('item');

      expect(element.tagName).toBe('DIV');
      expect(element).toHaveAttribute('data-slot', 'grid-item');
      expect(element).toHaveClass('ideasui-grid-item');
    });
  });

  describe('Template Columns, Rows & Areas', () => {
    it('applies numeric cols and rows classes', () => {
      render(
        <Grid cols={3} data-testid="grid" rows={2}>
          Items
        </Grid>,
      );

      expect(screen.getByTestId('grid')).toHaveClass('grid-cols-3', 'grid-rows-2');
    });

    it('applies none cols and rows classes', () => {
      render(
        <Grid cols="none" data-testid="grid" rows="none">
          Items
        </Grid>,
      );

      expect(screen.getByTestId('grid')).toHaveClass('grid-cols-none', 'grid-rows-none');
    });

    it('applies custom string templates and areas via inline style', () => {
      render(
        <Grid
          areas='"sidebar header" "sidebar main"'
          cols="200px 1fr"
          data-testid="grid"
          rows="auto 1fr"
        >
          <GridItem area="sidebar" data-testid="sidebar">
            Sidebar
          </GridItem>
        </Grid>,
      );

      expect(screen.getByTestId('grid')).toHaveStyle({
        gridTemplateColumns: '200px 1fr',
        gridTemplateRows: 'auto 1fr',
        gridTemplateAreas: '"sidebar header" "sidebar main"',
      });
      expect(screen.getByTestId('sidebar')).toHaveStyle({
        gridArea: 'sidebar',
      });
    });
  });

  describe('Flow, Alignment, Gap & Inline', () => {
    it('applies alignment, content distribution, autoFlow, auto tracks, and inline-grid', () => {
      render(
        <Grid
          isInline
          align="center"
          alignContent="between"
          autoCols="fr"
          autoFlow="dense"
          autoRows="min"
          data-testid="grid"
          gap="4"
          gapX="6"
          gapY="2"
          justify="center"
          justifyContent="evenly"
        >
          Cell
        </Grid>,
      );

      expect(screen.getByTestId('grid')).toHaveClass(
        'inline-grid',
        'items-center',
        'justify-items-center',
        'content-between',
        'justify-evenly',
        'grid-flow-dense',
        'auto-cols-fr',
        'auto-rows-min',
        'gap-4',
        'gap-x-6',
        'gap-y-2',
      );
    });
  });

  describe('GridItem Spanning, Placement & Self-Alignment', () => {
    it('applies colSpan, rowSpan, explicit lines, and self-alignment', () => {
      render(
        <GridItem
          alignSelf="end"
          colEnd={4}
          colSpan={2}
          colStart={2}
          data-testid="item"
          justifySelf="center"
          rowEnd={3}
          rowSpan="full"
          rowStart={1}
        >
          Item
        </GridItem>,
      );

      expect(screen.getByTestId('item')).toHaveClass(
        'col-span-2',
        'row-span-full',
        'col-start-2',
        'col-end-4',
        'row-start-1',
        'row-end-3',
        'self-end',
        'justify-self-center',
      );
    });
  });

  describe('Polymorphic Rendering, Refs & Box Passthrough', () => {
    it('renders semantic HTML list elements and forwards Box props', () => {
      render(
        <Grid as="ul" cols={3} data-testid="list" gap="4" p="6" radius="lg" surface="muted">
          <GridItem as="li" data-testid="list-item" p="4" surface="raised">
            Item 1
          </GridItem>
        </Grid>,
      );

      expect(screen.getByTestId('list').tagName).toBe('UL');
      expect(screen.getByTestId('list')).toHaveClass('p-6', 'rounded-lg', 'bg-surface-muted');
      expect(screen.getByTestId('list-item').tagName).toBe('LI');
      expect(screen.getByTestId('list-item')).toHaveClass('p-4', 'bg-surface');
    });

    it('forwards refs for Grid and GridItem', () => {
      const gridReference = createRef<HTMLDivElement>();
      const itemReference = createRef<HTMLDivElement>();

      render(
        <Grid ref={gridReference} cols={2}>
          <GridItem ref={itemReference}>Cell</GridItem>
        </Grid>,
      );

      expect(gridReference.current).toBeInstanceOf(HTMLDivElement);
      expect(itemReference.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe('Accessibility', () => {
    it('basic grid has zero a11y violations', async () => {
      const { container } = render(
        <Grid cols={3} gap="4">
          <div>A</div>
          <div>B</div>
          <div>C</div>
        </Grid>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('grid with GridItem spanning has zero a11y violations', async () => {
      const { container } = render(
        <Grid cols={3} gap="4">
          <GridItem colSpan={2}>Wide</GridItem>
          <div>Narrow</div>
        </Grid>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('grid as ul with li items has zero a11y violations', async () => {
      const { container } = render(
        <Grid as="ul" className="m-0 list-none p-0" cols={3} gap="4">
          <GridItem as="li">Item 1</GridItem>
          <GridItem as="li">Item 2</GridItem>
          <GridItem as="li">Item 3</GridItem>
        </Grid>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('named area grid has zero a11y violations', async () => {
      const { container } = render(
        <Grid
          areas='"sidebar header" "sidebar main"'
          cols="200px 1fr"
          rows="auto 1fr"
          style={{ height: 400 }}
        >
          <GridItem area="sidebar">
            <nav aria-label="Sidebar">Nav</nav>
          </GridItem>
          <GridItem area="header">
            <header>Header</header>
          </GridItem>
          <GridItem area="main">
            <main>Main</main>
          </GridItem>
        </Grid>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('auto-fill responsive grid has zero a11y violations', async () => {
      const { container } = render(
        <Grid cols="repeat(auto-fill, minmax(200px, 1fr))" gap="4">
          {[1, 2, 3].map((index) => (
            <div key={index}>Card {index}</div>
          ))}
        </Grid>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
