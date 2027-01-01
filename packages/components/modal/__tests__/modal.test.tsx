import '@testing-library/jest-dom';

import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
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

    it('supports bottom-sheet placement, mobilePlacement, mobileBreakpoint, and showHandle', () => {
      const originalMatchMedia = globalThis.matchMedia;

      globalThis.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('767.98px'),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));

      try {
        const { rerender } = render(
          <Modal isOpen showHandle placement="bottom-sheet" title="Filters">
            Filter options
          </Modal>,
        );

        const dialog = screen.getByRole('dialog');
        // eslint-disable-next-line testing-library/no-node-access
        const overlay = dialog.closest('[data-slot="modal"]');
        // eslint-disable-next-line testing-library/no-node-access
        const handle = dialog.querySelector('[data-slot="modal-handle"]');

        expect(overlay).toHaveAttribute('data-placement', 'bottom-sheet');
        expect(overlay).toHaveAttribute('data-mobile-placement', 'auto');
        expect(overlay).toHaveAttribute('data-mobile-breakpoint', '640');
        expect(overlay).toHaveClass('items-end', 'p-0');
        expect(handle).toBeInTheDocument();
        expect(handle).toHaveAttribute('aria-hidden', 'true');

        rerender(
          <Modal
            isOpen
            showHandle
            mobileBreakpoint="md"
            mobilePlacement="bottom"
            placement="center"
            title="Responsive"
          >
            Responsive options
          </Modal>,
        );

        // eslint-disable-next-line testing-library/no-node-access
        const responsiveOverlay = screen.getByRole('dialog').closest('[data-slot="modal"]');

        expect(responsiveOverlay).toHaveAttribute('data-mobile-placement', 'bottom');
        expect(responsiveOverlay).toHaveAttribute('data-mobile-breakpoint', '768');
        expect(responsiveOverlay).toHaveAttribute('data-placement', 'bottom-sheet');
        expect(responsiveOverlay).toHaveClass('items-end', 'p-0');
      } finally {
        globalThis.matchMedia = originalMatchMedia;
      }
    });
    it('drags bottom-sheet handle to resize height and auto-closes below dismissHeightThreshold', () => {
      const onOpenChange = vi.fn();

      render(
        <Modal
          isOpen
          showHandle
          dismissHeightThreshold={100}
          placement="bottom-sheet"
          title="Draggable Sheet"
          onOpenChange={onOpenChange}
        >
          Drag handle content
        </Modal>,
      );

      const dialog = screen.getByRole('dialog');
      // eslint-disable-next-line testing-library/no-node-access
      const modal = dialog.closest('[data-slot="modal-content"]') as HTMLDivElement;
      // eslint-disable-next-line testing-library/no-node-access
      const handle = dialog.querySelector('[data-slot="modal-handle"]') as HTMLDivElement;

      Object.defineProperty(modal, 'getBoundingClientRect', {
        value: () => ({ height: 300, width: 400, top: 200, bottom: 500, left: 0, right: 400 }),
      });

      expect(handle).toHaveAttribute('data-draggable', 'true');

      /* eslint-disable testing-library/prefer-user-event -- userEvent does not support coordinate-based pointer dragging */
      fireEvent.pointerDown(handle, { pointerId: 1, clientY: 200 });
      fireEvent.pointerMove(handle, { pointerId: 1, clientY: 120 });
      expect(modal.style.height).toBe('380px');

      fireEvent.pointerUp(handle, { pointerId: 1, clientY: 120 });
      expect(onOpenChange).not.toHaveBeenCalled();

      fireEvent.pointerDown(handle, { pointerId: 2, clientY: 120 });
      fireEvent.pointerMove(handle, { pointerId: 2, clientY: 420 });
      fireEvent.pointerUp(handle, { pointerId: 2, clientY: 420 });
      /* eslint-enable testing-library/prefer-user-event */
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });

  describe('Accessibility', () => {
    it('open bottom-sheet modal has zero a11y violations', async () => {
      const { baseElement } = render(
        <Modal
          isOpen
          showHandle
          description="Refine search results."
          footer={<button type="button">Apply</button>}
          placement="bottom-sheet"
          title="Filters"
        >
          Choose one or more categories.
        </Modal>,
      );

      await expect(expectAccessible(baseElement)).resolves.toBeUndefined();
    });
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

      await expect(expectAccessible(baseElement)).resolves.toBeUndefined();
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

      await expect(expectAccessible(baseElement)).resolves.toBeUndefined();
    });
  });
});
