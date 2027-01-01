import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectAccessible } from '@ideasui/utils/test';
import { describe, expect, it, vi } from 'vitest';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../src';

describe('Accordion Component Suite', () => {
  describe('Anatomy, Display Names & Compound API', () => {
    it('sets correct displayNames and compound dot-notation references', () => {
      expect(Accordion.displayName).toBe('IdeasUI.Accordion');
      expect(AccordionItem.displayName).toBe('IdeasUI.AccordionItem');
      expect(AccordionTrigger.displayName).toBe('IdeasUI.AccordionTrigger');
      expect(AccordionContent.displayName).toBe('IdeasUI.AccordionContent');

      expect(Accordion.Item).toBe(AccordionItem);
      expect(Accordion.Trigger).toBe(AccordionTrigger);
      expect(Accordion.Content).toBe(AccordionContent);
    });

    it('throws when sub-components are rendered outside Accordion', () => {
      expect(() =>
        render(
          <AccordionItem id="a">
            <AccordionTrigger>Trigger</AccordionTrigger>
          </AccordionItem>,
        ),
      ).toThrow('<AccordionItem> must be rendered inside an <Accordion> component.');

      expect(() => render(<AccordionTrigger>Trigger</AccordionTrigger>)).toThrow(
        '<AccordionTrigger> must be rendered inside an <Accordion> component.',
      );

      expect(() => render(<AccordionContent>Content</AccordionContent>)).toThrow(
        '<AccordionContent> must be rendered inside an <Accordion> component.',
      );
    });

    it('forwards refs cleanly', () => {
      const rootRef = createRef<HTMLDivElement>();
      const triggerRef = createRef<HTMLButtonElement>();

      render(
        <Accordion ref={rootRef}>
          <Accordion.Item id="a">
            <Accordion.Trigger ref={triggerRef}>Item A</Accordion.Trigger>
            <Accordion.Content>Content A</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      expect(rootRef.current).toHaveAttribute('data-slot', 'accordion');
      expect(triggerRef.current).toHaveAttribute('data-slot', 'accordion-trigger');
    });
  });

  describe('Variants, Selection Mode, Controlled & Keyboard', () => {
    it.each(['default', 'bordered', 'splitted', 'shadow'] as const)(
      'applies variant="%s"',
      (variant) => {
        render(
          <Accordion data-testid="acc" variant={variant}>
            <Accordion.Item id="a">
              <Accordion.Trigger>Item A</Accordion.Trigger>
              <Accordion.Content>Content A</Accordion.Content>
            </Accordion.Item>
          </Accordion>,
        );

        expect(screen.getByTestId('acc')).toHaveClass(`ideasui-accordion--${variant}`);
      },
    );

    it('enforces single expansion by default and supports multiple mode', async () => {
      const user = userEvent.setup();
      const { rerender } = render(
        <Accordion defaultExpandedKeys={['a']}>
          <Accordion.Item id="a">
            <Accordion.Trigger>Trigger A</Accordion.Trigger>
            <Accordion.Content>Content A</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item id="b">
            <Accordion.Trigger>Trigger B</Accordion.Trigger>
            <Accordion.Content>Content B</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      const triggerA = screen.getByRole('button', { name: 'Trigger A' });
      const triggerB = screen.getByRole('button', { name: 'Trigger B' });

      expect(triggerA).toHaveAttribute('aria-expanded', 'true');
      expect(triggerB).toHaveAttribute('aria-expanded', 'false');

      await user.click(triggerB);

      expect(triggerA).toHaveAttribute('aria-expanded', 'false');
      expect(triggerB).toHaveAttribute('aria-expanded', 'true');

      rerender(
        <Accordion defaultExpandedKeys={['a']} selectionMode="multiple">
          <Accordion.Item id="a">
            <Accordion.Trigger>Trigger A</Accordion.Trigger>
            <Accordion.Content>Content A</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item id="b">
            <Accordion.Trigger>Trigger B</Accordion.Trigger>
            <Accordion.Content>Content B</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      await user.click(screen.getByRole('button', { name: 'Trigger A' }));

      expect(screen.getByRole('button', { name: 'Trigger A' })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
      expect(screen.getByRole('button', { name: 'Trigger B' })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
    });

    it('supports controlled expandedKeys and onExpandedChange', async () => {
      const user = userEvent.setup();
      const onExpandedChange = vi.fn();

      render(
        <Accordion expandedKeys={['a']} onExpandedChange={onExpandedChange}>
          <Accordion.Item id="a">
            <Accordion.Trigger>Trigger A</Accordion.Trigger>
            <Accordion.Content>Content A</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item id="b">
            <Accordion.Trigger>Trigger B</Accordion.Trigger>
            <Accordion.Content>Content B</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      await user.click(screen.getByRole('button', { name: 'Trigger B' }));

      expect(onExpandedChange).toHaveBeenCalledTimes(1);
    });

    it('supports startContent, custom indicator, and hideIndicator', () => {
      const { rerender } = render(
        <Accordion>
          <Accordion.Item id="a">
            <Accordion.Trigger
              indicator={<span data-testid="custom-ind">+</span>}
              startContent={<span data-testid="start-icon">★</span>}
            >
              Trigger A
            </Accordion.Trigger>
            <Accordion.Content>Content A</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      expect(screen.getByTestId('start-icon')).toBeInTheDocument();
      expect(screen.getByTestId('custom-ind')).toBeInTheDocument();

      rerender(
        <Accordion>
          <Accordion.Item id="a">
            <Accordion.Trigger hideIndicator>Trigger A</Accordion.Trigger>
            <Accordion.Content>Content A</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      expect(screen.queryByTestId('custom-ind')).not.toBeInTheDocument();
    });

    it('supports disabled items and Enter/Space keyboard toggling', async () => {
      const user = userEvent.setup();

      render(
        <Accordion>
          <Accordion.Item id="a">
            <Accordion.Trigger>Enabled</Accordion.Trigger>
            <Accordion.Content>Content A</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item isDisabled id="b">
            <Accordion.Trigger>Disabled</Accordion.Trigger>
            <Accordion.Content>Content B</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      const enabled = screen.getByRole('button', { name: 'Enabled' });
      const disabled = screen.getByRole('button', { name: 'Disabled' });

      expect(disabled).toBeDisabled();

      enabled.focus();
      await user.keyboard('{Enter}');
      expect(enabled).toHaveAttribute('aria-expanded', 'true');

      await user.keyboard(' ');
      expect(enabled).toHaveAttribute('aria-expanded', 'false');
    });
  });

  describe('Accessibility', () => {
    it('default accordion has zero a11y violations', async () => {
      const { container } = render(
        <Accordion defaultExpandedKeys={['a']} variant="bordered">
          <Accordion.Item id="a">
            <Accordion.Trigger>What is IdeasUI?</Accordion.Trigger>
            <Accordion.Content>An accessible React component library.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item id="b">
            <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
            <Accordion.Content>Yes, WCAG 2.1 AA compliant.</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('splitted multiple accordion has zero a11y violations', async () => {
      const { container } = render(
        <Accordion defaultExpandedKeys={['a', 'b']} selectionMode="multiple" variant="splitted">
          <Accordion.Item id="a">
            <Accordion.Trigger as="h2">Section A</Accordion.Trigger>
            <Accordion.Content>Content A</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item isDisabled id="b">
            <Accordion.Trigger as="h2">Section B</Accordion.Trigger>
            <Accordion.Content>Content B</Accordion.Content>
          </Accordion.Item>
        </Accordion>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
