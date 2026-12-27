import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { describe, expect, it } from 'vitest';

import { Tooltip } from '../src';

describe('Tooltip Component Suite', () => {
  it('renders shorthand tooltip on focus and dismisses with Escape', async () => {
    const user = userEvent.setup();

    render(
      <Tooltip content="Copy link" delay={0}>
        <button type="button">Copy</button>
      </Tooltip>,
    );

    await user.tab();

    expect(await screen.findByRole('tooltip')).toHaveTextContent('Copy link');

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });

  it('supports Compound API with Tooltip.Trigger, Content, and Arrow', async () => {
    const user = userEvent.setup();

    render(
      <Tooltip closeDelay={0} delay={0}>
        <Tooltip.Trigger>
          <button type="button">Info</button>
        </Tooltip.Trigger>
        <Tooltip.Content color="primary" placement="bottom" size="lg">
          <Tooltip.Arrow />
          <span>Helpful context</span>
        </Tooltip.Content>
      </Tooltip>,
    );

    await user.hover(screen.getByRole('button', { name: 'Info' }));

    const tip = await screen.findByRole('tooltip');

    expect(tip).toHaveTextContent('Helpful context');

    await user.unhover(screen.getByRole('button', { name: 'Info' }));
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });

  it('does not open when isDisabled is true', async () => {
    const user = userEvent.setup();

    render(
      <Tooltip isDisabled content="Hidden tip" delay={0}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );

    await user.hover(screen.getByRole('button', { name: 'Trigger' }));

    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('passes vitest-axe with zero violations when open', async () => {
    const { container } = render(
      <Tooltip defaultOpen content="Accessible tooltip">
        <button type="button">Action</button>
      </Tooltip>,
    );

    expect(await screen.findByRole('tooltip')).toBeInTheDocument();
    const results = await axe(container);

    expect(results.violations).toEqual([]);
  });
});
