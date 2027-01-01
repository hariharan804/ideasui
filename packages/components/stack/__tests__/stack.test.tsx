/* eslint-disable testing-library/no-node-access */
import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expectAccessible } from '@ideasui/utils/test';

import { HStack, Stack, VStack } from '../src';

describe('Stack Component Suite', () => {
  describe('Anatomy & Display Names', () => {
    it('sets correct displayNames for Stack, HStack, and VStack', () => {
      expect(Stack.displayName).toBe('IdeasUI.Stack');
      expect(HStack.displayName).toBe('IdeasUI.HStack');
      expect(VStack.displayName).toBe('IdeasUI.VStack');
      expect(Stack.H).toBe(HStack);
      expect(Stack.V).toBe(VStack);
    });

    it('renders Stack as a vertical flex div with data-slot="stack" by default', () => {
      render(<Stack data-testid="stack">Content</Stack>);

      const element = screen.getByTestId('stack');

      expect(element.tagName).toBe('DIV');
      expect(element).toHaveAttribute('data-slot', 'stack');
      expect(element).toHaveClass(
        'ideasui-stack',
        'flex',
        'flex-col',
        'items-stretch',
        'justify-start',
        'flex-nowrap',
      );
    });

    it('configures HStack and VStack defaults properly', () => {
      render(
        <>
          <HStack data-testid="hstack">H</HStack>
          <VStack data-testid="vstack">V</VStack>
        </>,
      );

      expect(screen.getByTestId('hstack')).toHaveClass(
        'ideasui-stack--row',
        'flex-row',
        'items-center',
      );
      expect(screen.getByTestId('vstack')).toHaveClass(
        'ideasui-stack--column',
        'flex-col',
        'items-stretch',
      );
    });
  });

  describe('Layout Variants', () => {
    it.each([
      ['row', 'ideasui-stack--row', 'flex-row'],
      ['row-reverse', 'ideasui-stack--row-reverse', 'flex-row-reverse'],
      ['column', 'ideasui-stack--column', 'flex-col'],
      ['column-reverse', 'ideasui-stack--column-reverse', 'flex-col-reverse'],
    ] as const)('applies direction="%s"', (direction, bemClass, twClass) => {
      render(
        <Stack data-testid="stack" direction={direction}>
          Item
        </Stack>,
      );

      expect(screen.getByTestId('stack')).toHaveClass(bemClass, twClass);
    });

    it.each([
      ['start', 'items-start'],
      ['center', 'items-center'],
      ['end', 'items-end'],
      ['stretch', 'items-stretch'],
      ['baseline', 'items-baseline'],
    ] as const)('applies align="%s"', (align, twClass) => {
      render(
        <Stack align={align} data-testid="stack">
          Item
        </Stack>,
      );

      expect(screen.getByTestId('stack')).toHaveClass(`ideasui-stack--align-${align}`, twClass);
    });

    it.each([
      ['start', 'justify-start'],
      ['center', 'justify-center'],
      ['end', 'justify-end'],
      ['between', 'justify-between'],
      ['around', 'justify-around'],
      ['evenly', 'justify-evenly'],
    ] as const)('applies justify="%s"', (justify, twClass) => {
      render(
        <Stack data-testid="stack" justify={justify}>
          Item
        </Stack>,
      );

      expect(screen.getByTestId('stack')).toHaveClass(`ideasui-stack--justify-${justify}`, twClass);
    });

    it.each([
      ['wrap', 'flex-wrap'],
      ['nowrap', 'flex-nowrap'],
      ['wrap-reverse', 'flex-wrap-reverse'],
    ] as const)('applies wrap="%s"', (wrap, twClass) => {
      render(
        <Stack data-testid="stack" wrap={wrap}>
          Item
        </Stack>,
      );

      expect(screen.getByTestId('stack')).toHaveClass(`ideasui-stack--${wrap}`, twClass);
    });

    it('switches to inline-flex when isInline is true', () => {
      render(
        <HStack isInline data-testid="stack">
          Inline
        </HStack>,
      );

      expect(screen.getByTestId('stack')).toHaveClass('ideasui-stack--inline', 'inline-flex');
    });

    it('forwards gap and Box layout props cleanly', () => {
      render(
        <VStack data-testid="stack" gap="4" p="6" radius="xl" shadow="md" surface="raised" w="full">
          Card
        </VStack>,
      );

      expect(screen.getByTestId('stack')).toHaveClass(
        'gap-4',
        'p-6',
        'rounded-xl',
        'shadow-md',
        'bg-surface',
        'w-full',
      );
    });
  });

  describe('Divider Injection', () => {
    it('injects dividers only between valid React element children', () => {
      render(
        <HStack data-testid="stack" divider={<span data-testid="sep">|</span>}>
          <span>First</span>
          {null}
          {false}
          <span>Second</span>
          {undefined}
          <span>Third</span>
        </HStack>,
      );

      const separators = screen.getAllByTestId('sep');
      const wrappers = screen.getByTestId('stack').querySelectorAll('[data-slot="stack-divider"]');

      expect(separators).toHaveLength(2);
      expect(wrappers).toHaveLength(2);

      for (let index = 0; index < wrappers.length; index += 1) {
        expect(wrappers.item(index)).toHaveAttribute('aria-hidden', 'true');
        expect(wrappers.item(index)).toHaveClass('ideasui-stack__divider', 'flex', 'shrink-0');
      }
    });

    it('does not inject dividers for a single child', () => {
      render(
        <HStack data-testid="stack" divider={<span data-testid="sep">|</span>}>
          <span>Only</span>
        </HStack>,
      );

      expect(screen.queryByTestId('sep')).not.toBeInTheDocument();
    });

    it('applies classNames and slotProps overrides to base and divider slots', () => {
      render(
        <HStack
          className="consumer-class"
          classNames={{ base: 'base-slot', divider: 'divider-slot' }}
          data-testid="stack"
          divider={<span data-testid="sep">|</span>}
          slotProps={{
            base: { id: 'custom-stack' },
            divider: { className: 'divider-prop-class' },
          }}
        >
          <span>A</span>
          <span>B</span>
        </HStack>,
      );

      const root = screen.getByTestId('stack');
      const wrapper = root.querySelector('[data-slot="stack-divider"]');

      expect(root).toHaveAttribute('id', 'custom-stack');
      expect(root).toHaveClass('consumer-class', 'base-slot');
      expect(wrapper).toHaveClass('divider-slot', 'divider-prop-class');
    });
  });

  describe('Polymorphic Rendering & Refs', () => {
    it('renders semantic HTML elements via the as prop', () => {
      render(
        <HStack aria-label="Primary nav" as="nav">
          <a href="/">Home</a>
        </HStack>,
      );

      const nav = screen.getByRole('navigation', { name: 'Primary nav' });

      expect(nav.tagName).toBe('NAV');
      expect(nav).toHaveAttribute('data-slot', 'stack');
    });

    it('forwards refs for Stack, HStack, and VStack', () => {
      const stackReference = createRef<HTMLDivElement>();
      const hStackReference = createRef<HTMLDivElement>();
      const vStackReference = createRef<HTMLDivElement>();

      render(
        <>
          <Stack ref={stackReference}>S</Stack>
          <HStack ref={hStackReference}>H</HStack>
          <VStack ref={vStackReference}>V</VStack>
        </>,
      );

      expect(stackReference.current).toBeInstanceOf(HTMLDivElement);
      expect(hStackReference.current).toBeInstanceOf(HTMLDivElement);
      expect(vStackReference.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe('Accessibility', () => {
    it('VStack has zero a11y violations', async () => {
      const { container } = render(
        <VStack gap="4">
          <p>Item 1</p>
          <p>Item 2</p>
        </VStack>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('HStack has zero a11y violations', async () => {
      const { container } = render(
        <HStack gap="3">
          <span>A</span>
          <span>B</span>
        </HStack>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('Stack as nav with aria-label has zero a11y violations', async () => {
      const { container } = render(
        <HStack aria-label="Main navigation" as="nav" gap="6">
          <a href="/">Home</a>
          <a href="/about">About</a>
        </HStack>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('Stack as ul with li children has zero a11y violations', async () => {
      const { container } = render(
        <Stack as="ul" gap="2">
          <li>Item 1</li>
          <li>Item 2</li>
        </Stack>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('Stack with divider has zero a11y violations', async () => {
      const { container } = render(
        <HStack divider={<span aria-orientation="vertical" role="separator" />} gap="4">
          <span>A</span>
          <span>B</span>
          <span>C</span>
        </HStack>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
