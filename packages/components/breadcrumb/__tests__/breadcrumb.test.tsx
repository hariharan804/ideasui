import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import { expectAccessible } from '@ideasui/utils/test';
import { describe, expect, it } from 'vitest';

import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbSeparator } from '../src';

describe('Breadcrumb Component Suite', () => {
  describe('Anatomy, Display Names & Compound API', () => {
    it('sets correct displayNames and compound dot-notation references', () => {
      expect(Breadcrumb.displayName).toBe('IdeasUI.Breadcrumb');
      expect(BreadcrumbItem.displayName).toBe('IdeasUI.BreadcrumbItem');
      expect(BreadcrumbSeparator.displayName).toBe('IdeasUI.BreadcrumbSeparator');
      expect(BreadcrumbEllipsis.displayName).toBe('IdeasUI.BreadcrumbEllipsis');

      expect(Breadcrumb.Item).toBe(BreadcrumbItem);
      expect(Breadcrumb.Separator).toBe(BreadcrumbSeparator);
      expect(Breadcrumb.Ellipsis).toBe(BreadcrumbEllipsis);
    });

    it('throws when sub-components are rendered outside Breadcrumb', () => {
      expect(() => render(<BreadcrumbItem href="/">Home</BreadcrumbItem>)).toThrow(
        '<BreadcrumbItem> must be rendered inside a <Breadcrumb> component.',
      );
      expect(() => render(<BreadcrumbSeparator />)).toThrow(
        '<BreadcrumbSeparator> must be rendered inside a <Breadcrumb> component.',
      );
      expect(() => render(<BreadcrumbEllipsis />)).toThrow(
        '<BreadcrumbEllipsis> must be rendered inside a <Breadcrumb> component.',
      );
    });

    it('renders semantic nav/ol/li structure with aria-current="page" and aria-hidden separators', () => {
      render(
        <Breadcrumb>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/docs">Docs</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
        </Breadcrumb>,
      );

      expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toHaveAttribute(
        'data-slot',
        'breadcrumb',
      );
      expect(screen.getByRole('list')).toHaveAttribute('data-slot', 'breadcrumb-list');
      expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
      expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs');
      expect(screen.getByText('Breadcrumb')).toHaveAttribute('aria-current', 'page');

      const list = screen.getByRole('list');
      const separators = within(list)
        .getAllByRole('listitem', { hidden: true })
        .filter((item) => item.dataset.slot === 'breadcrumb-separator');

      expect(separators).toHaveLength(2);
      for (const sep of separators) {
        expect(sep).toHaveAttribute('data-slot', 'breadcrumb-separator');
        expect(sep).toHaveAttribute('aria-hidden', 'true');
      }
    });

    it('forwards refs cleanly', () => {
      const navRef = createRef<HTMLElement>();
      const itemRef = createRef<HTMLLIElement>();

      render(
        <Breadcrumb ref={navRef}>
          <Breadcrumb.Item ref={itemRef} isCurrent>
            Home
          </Breadcrumb.Item>
        </Breadcrumb>,
      );

      expect(navRef.current?.tagName).toBe('NAV');
      expect(itemRef.current?.tagName).toBe('LI');
    });
  });

  describe('Variants, Separators, Collapse & Router Integration', () => {
    it.each(['default', 'solid', 'bordered'] as const)('applies variant="%s"', (variant) => {
      render(
        <Breadcrumb variant={variant}>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Current</Breadcrumb.Item>
        </Breadcrumb>,
      );

      expect(screen.getByRole('navigation')).toHaveClass(`ideasui-breadcrumb--${variant}`);
    });

    it('supports custom separator content', () => {
      render(
        <Breadcrumb separator=">">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Docs</Breadcrumb.Item>
        </Breadcrumb>,
      );

      const list = screen.getByRole('list');
      const separator = within(list)
        .getAllByRole('listitem', { hidden: true })
        .find((item) => item.dataset.slot === 'breadcrumb-separator');

      expect(separator).toHaveTextContent('>');
    });

    it('collapses middle items when exceeding maxItems', () => {
      render(
        <Breadcrumb itemsAfterCollapse={2} itemsBeforeCollapse={1} maxItems={4}>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/a">Category</Breadcrumb.Item>
          <Breadcrumb.Item href="/b">Subcategory</Breadcrumb.Item>
          <Breadcrumb.Item href="/c">Group</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Leaf</Breadcrumb.Item>
        </Breadcrumb>,
      );

      expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
      expect(screen.queryByRole('link', { name: 'Category' })).not.toBeInTheDocument();
      expect(screen.queryByRole('link', { name: 'Subcategory' })).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Group' })).toBeInTheDocument();
      expect(screen.getByText('Leaf')).toHaveAttribute('aria-current', 'page');
      expect(screen.getByText('More')).toHaveClass('sr-only');
    });

    it('propagates isDisabled to child links', () => {
      render(
        <Breadcrumb isDisabled>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Current</Breadcrumb.Item>
        </Breadcrumb>,
      );

      expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-disabled', 'true');
    });

    it('supports startContent and endContent slots', () => {
      render(
        <Breadcrumb>
          <Breadcrumb.Item
            endContent={<span data-testid="end">E</span>}
            href="/"
            startContent={<span data-testid="start">S</span>}
          >
            Home
          </Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Page</Breadcrumb.Item>
        </Breadcrumb>,
      );

      expect(screen.getByTestId('start')).toBeInTheDocument();
      expect(screen.getByTestId('end')).toBeInTheDocument();
    });

    it('supports custom router render prop via as', () => {
      render(
        <Breadcrumb>
          <Breadcrumb.Item
            as={({ children, ...rest }) => (
              <a {...rest} data-router="custom">
                {children}
              </a>
            )}
            href="/docs"
          >
            Docs
          </Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
        </Breadcrumb>,
      );

      expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('data-router', 'custom');
    });
  });

  describe('Accessibility', () => {
    it('default breadcrumb has zero a11y violations', async () => {
      const { container } = render(
        <Breadcrumb>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/docs">Docs</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
        </Breadcrumb>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('collapsed breadcrumb has zero a11y violations', async () => {
      const { container } = render(
        <Breadcrumb itemsAfterCollapse={2} itemsBeforeCollapse={1} maxItems={4} variant="bordered">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/a">Category</Breadcrumb.Item>
          <Breadcrumb.Item href="/b">Subcategory</Breadcrumb.Item>
          <Breadcrumb.Item href="/c">Group</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Leaf</Breadcrumb.Item>
        </Breadcrumb>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
