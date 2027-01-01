import '@testing-library/jest-dom';

import type { ComponentPropsWithoutRef, JSX } from 'react';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expectAccessible } from '@ideasui/utils/test';

import { Box } from '../src';

function CustomLink({
  href,
  children,
  ...props
}: Readonly<ComponentPropsWithoutRef<'a'>>): JSX.Element {
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

describe('Box Component Suite', () => {
  describe('Anatomy & Display Name', () => {
    it('sets correct displayName', () => {
      expect(Box.displayName).toBe('IdeasUI.Box');
    });

    it('renders as a div with data-slot="box" by default', () => {
      render(<Box>Hello Box</Box>);

      const element = screen.getByText('Hello Box');

      expect(element.tagName).toBe('DIV');
      expect(element).toHaveAttribute('data-slot', 'box');
      expect(element).toHaveClass('ideasui-box', 'box-border');
    });
  });

  describe('Polymorphic Rendering', () => {
    it('renders semantic HTML elements via the as prop', () => {
      render(
        <Box aria-label="Intro" as="section">
          Section content
        </Box>,
      );

      const element = screen.getByRole('region', { name: 'Intro' });

      expect(element.tagName).toBe('SECTION');
      expect(element).toHaveAttribute('data-slot', 'box');
    });

    it('renders custom React components via the as prop', () => {
      render(
        <Box as={CustomLink} href="/dashboard" p="4" radius="md">
          Dashboard
        </Box>,
      );

      const link = screen.getByRole('link', { name: 'Dashboard' });

      expect(link).toHaveAttribute('href', '/dashboard');
      expect(link).toHaveClass('p-4', 'rounded-md');
    });

    it('forwards ref to the underlying DOM element', () => {
      const reference = createRef<HTMLElement>();

      render(
        <Box ref={reference} as="article">
          Article
        </Box>,
      );

      expect(reference.current).toBeInstanceOf(HTMLElement);
      expect(reference.current?.tagName).toBe('ARTICLE');
    });
  });

  describe('Surface, Radius & Shadow Variants', () => {
    it.each([
      ['default', 'bg-surface'],
      ['muted', 'bg-surface-muted'],
      ['subtle', 'bg-surface-subtle'],
      ['raised', 'bg-surface'],
      ['overlay', 'bg-surface-overlay'],
    ] as const)('applies surface="%s" token class', (surface, expectedClass) => {
      render(<Box surface={surface}>Surface-{surface}</Box>);

      expect(screen.getByText(`Surface-${surface}`)).toHaveClass(
        `ideasui-box--surface-${surface}`,
        expectedClass,
      );
    });

    it.each(['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const)(
      'applies radius="%s"',
      (radius) => {
        render(<Box radius={radius}>Radius-{radius}</Box>);

        expect(screen.getByText(`Radius-${radius}`)).toHaveClass(`rounded-${radius}`);
      },
    );

    it.each(['none', 'sm', 'md', 'lg', 'xl'] as const)('applies shadow="%s"', (shadow) => {
      render(<Box shadow={shadow}>Shadow-{shadow}</Box>);

      expect(screen.getByText(`Shadow-${shadow}`)).toHaveClass(`shadow-${shadow}`);
    });
  });

  describe('Border Props', () => {
    it('ignores borderColor and borderStyle when border is false', () => {
      render(
        <Box borderColor="danger" borderStyle="dashed">
          No border
        </Box>,
      );

      const element = screen.getByText('No border');

      expect(element).not.toHaveClass('ideasui-box--border');
      expect(element).not.toHaveClass('border-danger');
      expect(element).not.toHaveClass('border-dashed');
    });

    it('applies border, borderColor, and borderStyle when border is true', () => {
      render(
        <Box border borderColor="primary" borderStyle="dashed">
          Dashed border
        </Box>,
      );

      const element = screen.getByText('Dashed border');

      expect(element).toHaveClass(
        'ideasui-box--border',
        'border',
        'border-primary',
        'border-dashed',
      );
    });
  });

  describe('Spacing, Sizing & Layout Props', () => {
    it('resolves spacing and sizing utility classes', () => {
      render(
        <Box gap="4" h="32" maxW="prose" mt="2" mx="auto" p="6" px="4" py="2" w="full">
          Spaced
        </Box>,
      );

      expect(screen.getByText('Spaced')).toHaveClass(
        'p-6',
        'px-4',
        'py-2',
        'mt-2',
        'mx-auto',
        'gap-4',
        'w-full',
        'h-32',
        'max-w-prose',
      );
    });

    it('applies flex and grid layout classes', () => {
      const { rerender } = render(
        <Box align="center" direction="column" display="flex" justify="between" wrap="wrap">
          Layout
        </Box>,
      );

      expect(screen.getByText('Layout')).toHaveClass(
        'flex',
        'flex-col',
        'items-center',
        'justify-between',
        'flex-wrap',
      );

      rerender(
        <Box cols={3} display="grid" rows={2}>
          Layout
        </Box>,
      );

      expect(screen.getByText('Layout')).toHaveClass('grid', 'grid-cols-3', 'grid-rows-2');
    });

    it('supports arbitrary string grid template tracks via style', () => {
      render(
        <Box cols="200px 1fr" display="grid" rows="auto 1fr">
          Custom grid
        </Box>,
      );

      expect(screen.getByText('Custom grid')).toHaveStyle({
        gridTemplateColumns: '200px 1fr',
        gridTemplateRows: 'auto 1fr',
      });
    });

    it('applies overflow and position classes', () => {
      render(
        <Box overflow="hidden" overflowX="auto" overflowY="scroll" position="sticky">
          Overflow
        </Box>,
      );

      expect(screen.getByText('Overflow')).toHaveClass(
        'overflow-hidden',
        'overflow-x-auto',
        'overflow-y-scroll',
        'sticky',
      );
    });
  });

  describe('State & Overrides', () => {
    it('sets aria-disabled and data-disabled when isDisabled is true', () => {
      render(<Box isDisabled>Disabled box</Box>);

      const element = screen.getByText('Disabled box');

      expect(element).toHaveAttribute('aria-disabled', 'true');
      expect(element).toHaveAttribute('data-disabled', 'true');
      expect(element).toHaveClass('ideasui-box--disabled', 'opacity-50', 'pointer-events-none');
    });

    it('applies sr-only class when srOnly is true', () => {
      render(<Box srOnly>Hidden label</Box>);

      expect(screen.getByText('Hidden label')).toHaveClass('ideasui-box--sr-only', 'sr-only');
    });

    it('merges className, classNames, slotProps, and style overrides', () => {
      render(
        <Box
          className="consumer-class"
          classNames={{ base: 'slot-override' }}
          slotProps={{ base: { 'data-slot-prop': 'yes' } as Record<string, string> }}
          style={{ marginTop: 12 }}
        >
          Overrides
        </Box>,
      );

      const element = screen.getByText('Overrides');

      expect(element).toHaveClass('consumer-class', 'slot-override');
      expect(element).toHaveAttribute('data-slot-prop', 'yes');
      expect(element).toHaveStyle({ marginTop: '12px' });
    });
  });

  describe('Accessibility', () => {
    it('has zero a11y violations for default Box', async () => {
      const { container } = render(<Box p="4">Content</Box>);

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('has zero a11y violations for semantic section landmark', async () => {
      const { container } = render(
        <Box aria-labelledby="section-heading" as="section">
          <h2 id="section-heading">Section Heading</h2>
          <p>Content</p>
        </Box>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('has zero a11y violations for disabled Box', async () => {
      const { container } = render(
        <Box isDisabled p="4">
          Disabled region
        </Box>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('has zero a11y violations for sr-only Box', async () => {
      const { container } = render(<Box srOnly>Screen reader only text</Box>);

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('has zero a11y violations for nav landmark with aria-label', async () => {
      const { container } = render(
        <Box aria-label="Main navigation" as="nav">
          <a href="/">Home</a>
        </Box>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
