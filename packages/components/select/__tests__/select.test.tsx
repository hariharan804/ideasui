import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectAccessible } from '@ideasui/utils/test';
import { describe, expect, it, vi } from 'vitest';

import {
  Select,
  SelectDescription,
  SelectError,
  SelectLabel,
  SelectListBox,
  SelectOption,
  SelectPopover,
  SelectSection,
  SelectTrigger,
  SelectValue,
} from '../src';

const FRAMEWORKS = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'Svelte', isDisabled: true },
];

describe('Select Component Suite', () => {
  describe('Anatomy, Display Names & Compound API', () => {
    it('sets correct displayNames and compound dot-notation references', () => {
      expect(Select.displayName).toBe('IdeasUI.Select');
      expect(Select.Label).toBe(SelectLabel);
      expect(Select.Trigger).toBe(SelectTrigger);
      expect(Select.Value).toBe(SelectValue);
      expect(Select.Popover).toBe(SelectPopover);
      expect(Select.ListBox).toBe(SelectListBox);
      expect(Select.Option).toBe(SelectOption);
      expect(Select.Section).toBe(SelectSection);
      expect(Select.Description).toBe(SelectDescription);
      expect(Select.Error).toBe(SelectError);
    });

    it('throws when sub-components are rendered outside Select', () => {
      expect(() => render(<SelectLabel>Label</SelectLabel>)).toThrow(
        '<SelectLabel> must be rendered inside a <Select> component.',
      );
      expect(() => render(<SelectPopover />)).toThrow(
        '<SelectPopover> must be rendered inside a <Select> component.',
      );
    });

    it('forwards ref cleanly', () => {
      const ref = createRef<HTMLDivElement>();

      render(<Select ref={ref} items={FRAMEWORKS} label="Framework" />);

      expect(ref.current).toHaveAttribute('data-slot', 'select');
    });
  });

  describe('Single, Multiple, Scopes, Open State & Validation', () => {
    it('selects a single option and closes popover', async () => {
      const user = userEvent.setup();
      const onSelectionChange = vi.fn();

      render(
        <Select
          items={FRAMEWORKS}
          label="Framework"
          placeholder="Choose one"
          onSelectionChange={onSelectionChange}
        />,
      );

      const trigger = screen.getByRole('button', { name: /Framework/ });

      expect(trigger).toHaveTextContent('Choose one');

      await user.click(trigger);

      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await user.click(screen.getByRole('option', { name: 'React' }));

      expect(onSelectionChange).toHaveBeenCalledWith('react');
      expect(trigger).toHaveTextContent('React');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('supports multiple selection with Chip tags and keeps popover open', async () => {
      const user = userEvent.setup();
      const onSelectedKeysChange = vi.fn();

      render(
        <Select
          defaultOpen
          items={FRAMEWORKS}
          label="Skills"
          selectionMode="multiple"
          onSelectedKeysChange={onSelectedKeysChange}
        />,
      );

      await user.click(screen.getByRole('option', { name: 'React' }));
      await user.click(screen.getByRole('option', { name: 'Vue' }));

      expect(onSelectedKeysChange).toHaveBeenCalledTimes(2);
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Skills/ })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
    });

    it('supports keyboard ArrowDown/ArrowUp, Enter to select, and Escape to close', async () => {
      const user = userEvent.setup();
      const onSelectionChange = vi.fn();

      render(<Select items={FRAMEWORKS} label="Framework" onSelectionChange={onSelectionChange} />);

      const trigger = screen.getByRole('button', { name: /Framework/ });

      await user.tab();
      expect(trigger).toHaveFocus();

      await user.keyboard('{ArrowDown}');
      expect(trigger).toHaveAttribute('aria-expanded', 'true');

      await user.keyboard('{ArrowDown}{Enter}');
      expect(onSelectionChange).toHaveBeenCalledTimes(1);
      expect(trigger).toHaveAttribute('aria-expanded', 'false');

      await user.keyboard('{ArrowDown}');
      expect(trigger).toHaveAttribute('aria-expanded', 'true');

      await user.keyboard('{Escape}');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('supports labelScope and valueScope for raw API objects', async () => {
      const user = userEvent.setup();
      const onSelectionChange = vi.fn();
      const users = [
        { userId: 'u_1', fullName: 'Ada Lovelace' },
        { userId: 'u_2', fullName: 'Grace Hopper' },
      ];

      render(
        <Select
          defaultOpen
          items={users}
          label="Assignee"
          labelScope="fullName"
          valueScope="userId"
          onSelectionChange={onSelectionChange}
        />,
      );

      await user.click(screen.getByRole('option', { name: 'Grace Hopper' }));

      expect(onSelectionChange).toHaveBeenCalledWith('u_2');
      expect(screen.getByRole('button', { name: /Assignee/ })).toHaveTextContent('Grace Hopper');
    });

    it('shows errorMessage and hides description when isInvalid is true', () => {
      render(
        <Select
          isInvalid
          description="Helper text"
          errorMessage="Selection is required"
          items={FRAMEWORKS}
          label="Framework"
        />,
      );

      expect(screen.getByRole('alert')).toHaveTextContent('Selection is required');
      expect(screen.queryByText('Helper text')).not.toBeInTheDocument();
    });

    it('supports disabled state', () => {
      render(<Select isDisabled items={FRAMEWORKS} label="Framework" />);

      expect(screen.getByRole('button', { name: /Framework/ })).toBeDisabled();
    });
  });

  describe('Accessibility', () => {
    it('closed shorthand select has zero a11y violations', async () => {
      const { container } = render(
        <Select
          defaultSelectedKey="react"
          description="Pick your primary framework."
          items={FRAMEWORKS}
          label="Framework"
        />,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('invalid select has zero a11y violations', async () => {
      const { container } = render(
        <Select
          isInvalid
          isRequired
          errorMessage="Please choose a framework"
          items={FRAMEWORKS}
          label="Framework"
        />,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
