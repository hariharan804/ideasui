import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectAccessible } from '@ideasui/utils/test';
import { describe, expect, it, vi } from 'vitest';

import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '../src';

describe('Modal Component Suite', () => {
  describe('Anatomy, Display Names & Compound API', () => {
    it('sets correct displayNames and compound dot-notation references', () => {
      expect(Modal.displayName).toBe('IdeasUI.Modal');
      expect(Modal.Header).toBe(ModalHeader);
      expect(Modal.Title).toBe(ModalTitle);
      expect(Modal.Description).toBe(ModalDescription);
      expect(Modal.Body).toBe(ModalBody);
      expect(Modal.Footer).toBe(ModalFooter);
      expect(Modal.CloseButton).toBe(ModalCloseButton);
    });

    it('throws when sub-components are rendered outside Modal', () => {
      expect(() => render(<ModalHeader>Header</ModalHeader>)).toThrow(
        '<ModalHeader> must be rendered inside a <Modal> component.',
      );
      expect(() => render(<ModalCloseButton />)).toThrow(
        '<ModalCloseButton> must be rendered inside a <Modal> component.',
      );
    });

    it('renders shorthand modal when isOpen is true and forwards ref', () => {
      const ref = createRef<HTMLDivElement>();

      render(
        <Modal
          ref={ref}
          isOpen
          description="This action cannot be undone."
          footer={<button type="button">Confirm</button>}
          title="Delete project?"
        >
          All data will be removed.
        </Modal>,
      );

      expect(ref.current).toHaveAttribute('data-slot', 'modal-content');
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Delete project?')).toBeInTheDocument();
      expect(screen.getByText('This action cannot be undone.')).toBeInTheDocument();
      expect(screen.getByText('All data will be removed.')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument();
    });
  });

  describe('Behavior & Dismiss Controls', () => {
    it('calls onOpenChange(false) when close button is clicked', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();

      render(
        <Modal isOpen title="Welcome" onOpenChange={onOpenChange}>
          Body text
        </Modal>,
      );

      await user.click(screen.getByRole('button', { name: 'Close' }));

      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('supports Escape key dismissal and respects isKeyboardDismissDisabled', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      const { rerender } = render(
        <Modal isOpen title="Dismissable" onOpenChange={onOpenChange}>
          Press Escape
        </Modal>,
      );

      await user.keyboard('{Escape}');
      expect(onOpenChange).toHaveBeenCalledWith(false);

      onOpenChange.mockClear();
      rerender(
        <Modal isKeyboardDismissDisabled isOpen title="Locked" onOpenChange={onOpenChange}>
          Cannot escape
        </Modal>,
      );

      await user.keyboard('{Escape}');
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('supports role="alertdialog" and hideCloseButton', () => {
      render(
        <Modal hideCloseButton isOpen role="alertdialog" title="Confirm delete">
          Are you sure?
        </Modal>,
      );

      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('open shorthand modal has zero a11y violations', async () => {
      const { baseElement } = render(
        <Modal
          isOpen
          description="Manage your workspace settings."
          footer={<button type="button">Save</button>}
          title="Settings"
        >
          Workspace configuration options.
        </Modal>,
      );

      await expectAccessible(baseElement);
    });

    it('alertdialog modal has zero a11y violations', async () => {
      const { baseElement } = render(
        <Modal
          isOpen
          description="Permanent deletion warning."
          role="alertdialog"
          title="Delete item?"
        >
          This action is irreversible.
        </Modal>,
      );

      await expectAccessible(baseElement);
    });
  });
});
