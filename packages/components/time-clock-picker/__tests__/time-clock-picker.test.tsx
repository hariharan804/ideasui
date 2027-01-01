import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectAccessible } from '@ideasui/utils/test';

import { TimeClockPicker } from '../src';

describe('TimeClockPicker', () => {
  it('exposes displayName', () => {
    expect(TimeClockPicker.displayName).toBe('IdeasUI.TimeClockPicker');
  });

  it('opens popover, updates time via clock controls, emits hidden input, and clears', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <form aria-label="Alarm form">
        <TimeClockPicker defaultValue="09:30" label="Alarm time" name="alarm" onChange={onChange} />
      </form>,
    );

    const formDataBefore = new FormData(
      screen.getByRole<HTMLFormElement>('form', { name: 'Alarm form' }),
    );

    expect(formDataBefore.get('alarm')).toBe('09:30');

    await user.click(screen.getByRole('button', { name: 'Alarm time' }));
    await user.click(screen.getByRole('button', { name: 'PM' }));
    expect(onChange).toHaveBeenCalledWith({ hour: 21, minute: 30, second: 0 });

    await user.keyboard('{Escape}');
    await user.click(screen.getByRole('button', { name: 'Clear time' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('supports deferred commit with showApplyButton', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <TimeClockPicker
        showApplyButton
        defaultValue="09:00"
        hourCycle={24}
        label="Start time"
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Start time' }));
    const dial = screen.getByRole('slider');

    dial.focus();
    await user.keyboard('{ArrowUp}');
    expect(onChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'OK' }));
    expect(onChange).toHaveBeenCalledWith({ hour: 10, minute: 0, second: 0 });
  });

  it('supports typing times when allowInput is true and enforces min/max bounds', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <TimeClockPicker
        allowInput
        label="Typed time"
        maxTime="18:00"
        minTime="09:00"
        onChange={onChange}
      />,
    );

    const input = screen.getByRole('textbox', { name: 'Typed time' });

    await user.type(input, '14:30{Enter}');
    expect(onChange).toHaveBeenCalledWith({ hour: 14, minute: 30, second: 0 });

    await user.clear(input);
    await user.type(input, '07:00{Enter}');
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('has zero accessibility violations', async () => {
    const { container } = render(
      <TimeClockPicker description="Pick your wake-up time" label="Reminder time" />,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
