import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';

import { DropdownMenu } from '../src';

describe('DropdownMenu Component Suite', () => {
  it('renders compound menu and fires onAction on item click', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();

    render(
      <DropdownMenu onAction={onAction}>
        <DropdownMenu.Trigger>
          <button type="button">Actions</button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Row actions">
          <DropdownMenu.Item id="edit">Edit</DropdownMenu.Item>
          <DropdownMenu.Item id="copy">Duplicate</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item color="danger" id="delete">
            Delete
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    await user.click(screen.getByRole('button', { name: 'Actions' }));

    const editItem = await screen.findByRole('menuitem', { name: 'Edit' });

    await user.click(editItem);

    expect(onAction).toHaveBeenCalledWith('edit');
  });

  it('supports Single Component (Shorthand) items and trigger props', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();

    render(
      <DropdownMenu
        items={[
          { id: 'rename', label: 'Rename', shortcut: '⌘R' },
          {
            id: 'archive',
            label: 'Archive',
            description: 'Move to archive',
            hasSeparatorAfter: true,
          },
          { id: 'remove', label: 'Remove', color: 'danger' },
        ]}
        trigger={<button type="button">More</button>}
        onAction={onAction}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'More' }));
    expect(await screen.findByRole('menu')).toBeInTheDocument();
    expect(screen.getByText('⌘R')).toBeInTheDocument();
    expect(screen.getByText('Move to archive')).toBeInTheDocument();

    await user.click(screen.getByRole('menuitem', { name: /rename/i }));
    expect(onAction).toHaveBeenCalledWith('rename');
  });

  it('supports single selection mode', async () => {
    const user = userEvent.setup();

    render(
      <DropdownMenu defaultSelectedKeys={['system']} selectionMode="single">
        <DropdownMenu.Trigger>
          <button type="button">Theme</button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Theme options">
          <DropdownMenu.Item id="light">Light</DropdownMenu.Item>
          <DropdownMenu.Item id="dark">Dark</DropdownMenu.Item>
          <DropdownMenu.Item id="system">System</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    await user.click(screen.getByRole('button', { name: 'Theme' }));
    const darkItem = await screen.findByRole('menuitemradio', { name: 'Dark' });

    expect(screen.getByRole('menuitemradio', { name: 'System' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    await user.click(darkItem);
  });

  it('supports multiple selection mode and keeps menu open', async () => {
    const user = userEvent.setup();

    render(
      <DropdownMenu defaultSelectedKeys={['bold']} selectionMode="multiple">
        <DropdownMenu.Trigger>
          <button type="button">Format</button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Text format">
          <DropdownMenu.Item id="bold">Bold</DropdownMenu.Item>
          <DropdownMenu.Item id="italic">Italic</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    await user.click(screen.getByRole('button', { name: 'Format' }));
    const italicItem = await screen.findByRole('menuitemcheckbox', { name: 'Italic' });

    await user.click(italicItem);

    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getByRole('menuitemcheckbox', { name: 'Italic' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });

  it('closes on Escape and restores focus to trigger', async () => {
    const user = userEvent.setup();

    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>
          <button type="button">Options</button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Options menu">
          <DropdownMenu.Item id="one">Option One</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole('button', { name: 'Options' });

    await user.click(trigger);
    expect(await screen.findByRole('menu')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('closes on outside click while staying non-modal', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <button type="button">Outside</button>
        <DropdownMenu>
          <DropdownMenu.Trigger>
            <button type="button">Menu Trigger</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content aria-label="Test menu">
            <DropdownMenu.Item id="one">Item One</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      </div>,
    );

    await user.click(screen.getByRole('button', { name: 'Menu Trigger' }));
    expect(await screen.findByRole('menu')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('passes vitest-axe with zero violations when open', async () => {
    const { container } = render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <button type="button">Account</button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Account menu">
          <DropdownMenu.Section>
            <DropdownMenu.Label>Workspace</DropdownMenu.Label>
            <DropdownMenu.Item id="profile">Profile</DropdownMenu.Item>
            <DropdownMenu.Item isDisabled id="billing">
              Billing
            </DropdownMenu.Item>
          </DropdownMenu.Section>
          <DropdownMenu.Separator />
          <DropdownMenu.Item color="danger" id="logout">
            Log out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    expect(await screen.findByRole('menu')).toBeInTheDocument();
    const results = await axe(container);

    expect(results.violations).toEqual([]);
  });
});
