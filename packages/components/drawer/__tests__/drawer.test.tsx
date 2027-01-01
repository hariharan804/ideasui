import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from 'react-aria-components';
import { expectAccessible } from '@ideasui/utils/test';

import {
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../src';

describe('Drawer', () => {
  it('exposes displayName and compound dot-notation references', () => {
    expect(Drawer.displayName).toBe('IdeasUI.Drawer');
    expect(DrawerTrigger.displayName).toBe('IdeasUI.DrawerTrigger');
    expect(DrawerContent.displayName).toBe('IdeasUI.DrawerContent');
    expect(DrawerHeader.displayName).toBe('IdeasUI.DrawerHeader');
    expect(DrawerTitle.displayName).toBe('IdeasUI.DrawerTitle');
    expect(DrawerDescription.displayName).toBe('IdeasUI.DrawerDescription');
    expect(DrawerBody.displayName).toBe('IdeasUI.DrawerBody');
    expect(DrawerFooter.displayName).toBe('IdeasUI.DrawerFooter');
    expect(DrawerCloseButton.displayName).toBe('IdeasUI.DrawerCloseButton');

    expect(Drawer.Trigger).toBe(DrawerTrigger);
    expect(Drawer.Content).toBe(DrawerContent);
    expect(Drawer.Header).toBe(DrawerHeader);
    expect(Drawer.Title).toBe(DrawerTitle);
    expect(Drawer.Description).toBe(DrawerDescription);
    expect(Drawer.Body).toBe(DrawerBody);
    expect(Drawer.Footer).toBe(DrawerFooter);
    expect(Drawer.CloseButton).toBe(DrawerCloseButton);
  });

  it('throws when sub-components are rendered outside Drawer', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<DrawerHeader>Orphan</DrawerHeader>)).toThrow(
      '<DrawerHeader> must be rendered inside <Drawer>.',
    );
    spy.mockRestore();
  });

  it('opens from trigger and closes via close button', async () => {
    const user = userEvent.setup();

    render(
      <Drawer placement="end" size="md">
        <Drawer.Trigger>
          <Button>Open Drawer</Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Filter Results</Drawer.Title>
            <Drawer.Description>Refine items by status.</Drawer.Description>
          </Drawer.Header>
          <Drawer.Body>
            <p>Filter form content</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Drawer.CloseButton aria-label="Cancel filters">Cancel</Drawer.CloseButton>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open Drawer' }));
    const dialog = await screen.findByRole('dialog', { name: 'Filter Results' });

    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('Filter form content')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close drawer' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('supports controlled open state and Escape dismissal', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    render(
      <Drawer isOpen placement="start" onOpenChange={onOpenChange}>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Navigation</Drawer.Title>
          </Drawer.Header>
          <Drawer.Body>Links</Drawer.Body>
        </Drawer.Content>
      </Drawer>,
    );

    expect(screen.getByRole('dialog', { name: 'Navigation' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('applies floating variant attributes and classes', () => {
    render(
      <Drawer isOpen placement="end" size="sm" variant="floating">
        <Drawer.Content data-testid="floating-panel">
          <Drawer.Header>
            <Drawer.Title>Floating Drawer</Drawer.Title>
          </Drawer.Header>
          <Drawer.Body>Detached card layout</Drawer.Body>
        </Drawer.Content>
      </Drawer>,
    );

    const modal = screen.getByTestId('floating-panel');

    expect(modal).toHaveAttribute('data-variant', 'floating');
    expect(modal).toHaveClass('ideasui-drawer__content--floating');
  });

  it('prevents Escape dismissal when isKeyboardDismissDisabled is true', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    render(
      <Drawer isKeyboardDismissDisabled isOpen isDismissable={false} onOpenChange={onOpenChange}>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Locked Drawer</Drawer.Title>
          </Drawer.Header>
          <Drawer.Body>Must use explicit button.</Drawer.Body>
        </Drawer.Content>
      </Drawer>,
    );

    await user.keyboard('{Escape}');
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('has zero accessibility violations when open', async () => {
    const { baseElement } = render(
      <Drawer isOpen placement="end" size="sm">
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Workspace Details</Drawer.Title>
            <Drawer.Description>Review active members and billing.</Drawer.Description>
          </Drawer.Header>
          <Drawer.Body>
            <p>Details body content.</p>
          </Drawer.Body>
        </Drawer.Content>
      </Drawer>,
    );

    await expect(expectAccessible(baseElement)).resolves.toBeUndefined();
  });
});
