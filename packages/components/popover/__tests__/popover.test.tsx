import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';

import { Popover } from '../src';

describe('Popover Component Suite', () => {
  it('opens shorthand popover and closes on Escape', async () => {
    const user = userEvent.setup();

    render(
      <Popover
        showArrow
        description="Update layer width and height."
        title="Dimensions"
        trigger={<button type="button">Edit</button>}
      >
        <p>Body content</p>
      </Popover>,
    );

    await user.click(screen.getByRole('button', { name: 'Edit' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Dimensions')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes on outside click when isDismissable is true', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <button type="button">Outside</button>
        <Popover isDismissable title="Info" trigger={<button type="button">Open</button>}>
          <p>Details</p>
        </Popover>
      </div>,
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('stays open on outside click when isDismissable is false', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <button type="button">Outside</button>
        <Popover isDismissable={false} title="Pinned" trigger={<button type="button">Open</button>}>
          <p>Details</p>
        </Popover>
      </div>,
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('supports Compound API and CloseButton', async () => {
    const user = userEvent.setup();

    render(
      <Popover>
        <Popover.Trigger>
          <button type="button">Settings</button>
        </Popover.Trigger>
        <Popover.Content>
          <Popover.Arrow />
          <Popover.CloseButton />
          <Popover.Header hasDivider>
            <Popover.Title>Quick Settings</Popover.Title>
            <Popover.Description>Toggle preferences</Popover.Description>
          </Popover.Header>
          <Popover.Body>Options go here</Popover.Body>
        </Popover.Content>
      </Popover>,
    );

    await user.click(screen.getByRole('button', { name: 'Settings' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('passes vitest-axe with zero violations when open', async () => {
    const { container } = render(
      <Popover
        defaultOpen
        description="Accessible popover description."
        title="Accessible Popover"
        trigger={<button type="button">Trigger</button>}
      >
        <p>Helpful content</p>
      </Popover>,
    );

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    const results = await axe(container);

    expect(results.violations).toEqual([]);
  });
});
