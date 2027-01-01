import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectAccessible } from '@ideasui/utils/test';

import { TimeClock } from '../src';

describe('TimeClock', () => {
  it('exposes displayName', () => {
    expect(TimeClock.displayName).toBe('IdeasUI.TimeClock');
  });

  it('switches between hour and minute segments and toggles AM/PM', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<TimeClock defaultValue="09:30" onChange={onChange} />);

    expect(screen.getByRole('button', { name: 'Select hour' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await user.click(screen.getByRole('button', { name: 'Select minute' }));
    expect(screen.getByRole('button', { name: 'Select minute' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.click(screen.getByRole('button', { name: 'AM' }));
    expect(onChange).toHaveBeenLastCalledWith({ hour: 21, minute: 30, second: 0 });

    await user.click(screen.getByRole('button', { name: 'PM' }));
    expect(onChange).toHaveBeenLastCalledWith({ hour: 9, minute: 30, second: 0 });
  });

  it('supports keyboard stepping and Enter advance/complete', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onComplete = vi.fn();

    render(
      <TimeClock
        defaultValue="09:00"
        hourCycle={24}
        minuteStep={15}
        onChange={onChange}
        onComplete={onComplete}
      />,
    );

    const dial = screen.getByRole('slider');

    dial.focus();
    await user.keyboard('{ArrowUp}');
    expect(onChange).toHaveBeenCalledWith({ hour: 10, minute: 0, second: 0 });

    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Select minute' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenLastCalledWith({ hour: 10, minute: 15, second: 0 });

    await user.keyboard('{Enter}');
    expect(onComplete).toHaveBeenCalledWith({ hour: 10, minute: 15, second: 0 });
  });

  it('respects minTime and maxTime bounds', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <TimeClock
        defaultValue="09:00"
        hourCycle={24}
        maxTime="17:00"
        minTime="09:00"
        onChange={onChange}
      />,
    );

    const dial = screen.getByRole('slider');

    dial.focus();
    await user.keyboard('{ArrowDown}');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('has zero accessibility violations', async () => {
    const { container } = render(<TimeClock showNowButton defaultValue="09:30" />);

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
