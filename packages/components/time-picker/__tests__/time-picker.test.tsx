import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectAccessible } from '@ideasui/utils/test';

import { TimePicker, formatTimeDisplay, formatTimeISO, parseTimeInput } from '../src';

describe('time-picker-utils', () => {
  it('parses and formats 12h and 24h times', () => {
    const t = parseTimeInput('14:30');

    expect(t).toEqual({ hour: 14, minute: 30, second: 0 });
    expect(formatTimeISO(t)).toBe('14:30');
    expect(formatTimeDisplay(t, 12, false)).toBe('02:30 PM');
    expect(formatTimeDisplay(t, 24, false)).toBe('14:30');
    expect(formatTimeDisplay({ hour: 0, minute: 5, second: 9 }, 12, true)).toBe('12:05:09 AM');
    expect(parseTimeInput('99:00')).toBeNull();
    expect(parseTimeInput(':')).toBeNull();
    expect(parseTimeInput('09:')).toBeNull();
    expect(parseTimeInput('12:30:')).toBeNull();
    expect(parseTimeInput('1e1:00')).toBeNull();
    expect(parseTimeInput({ hour: Number.NaN, minute: 15 })).toBeNull();
    expect(parseTimeInput({ hour: 9.7, minute: 30.9 })).toEqual({
      hour: 9,
      minute: 30,
      second: 0,
    });
  });
});

describe('TimePicker', () => {
  it('exposes displayName', () => {
    expect(TimePicker.displayName).toBe('IdeasUI.TimePicker');
  });

  it('opens popover, updates hour/minute/period, and clears', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<TimePicker defaultValue="09:00" label="Meeting time" onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: 'Meeting time' }));
    await user.click(screen.getByRole('option', { name: '15' }));
    expect(onChange).toHaveBeenCalledWith({ hour: 9, minute: 15, second: 0 });

    await user.click(screen.getByRole('option', { name: 'PM' }));
    expect(onChange).toHaveBeenLastCalledWith({ hour: 21, minute: 15, second: 0 });

    await user.click(screen.getByRole('button', { name: 'Done' }));
    await user.click(screen.getByRole('button', { name: 'Clear time' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('supports 24h mode, seconds column, and presets', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <TimePicker showPresets showSeconds hourCycle={24} label="Log time" onChange={onChange} />,
    );

    await user.click(screen.getByRole('button', { name: 'Log time' }));
    expect(screen.getByRole('listbox', { name: 'Seconds' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '14:30' }));
    expect(onChange).toHaveBeenCalledWith({ hour: 14, minute: 30, second: 0 });
  });

  it('supports hour-only mode, iconPosition, and hides clear icon when isClearable is false', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <TimePicker
        defaultValue="09:00"
        fullWidth={false}
        hourCycle={24}
        iconPosition="start"
        isClearable={false}
        label="Shift hour"
        pickerMode="hour"
        onChange={onChange}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'Shift hour' });

    expect(trigger).toHaveAttribute('data-icon-position', 'start');
    expect(screen.queryByRole('button', { name: 'Clear time' })).not.toBeInTheDocument();

    await user.click(trigger);
    expect(screen.queryByRole('listbox', { name: 'Minutes' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('option', { name: '15' }));
    expect(onChange).toHaveBeenCalledWith({ hour: 15, minute: 0, second: 0 });
  });

  it('has zero accessibility violations', async () => {
    const { container } = render(
      <div>
        <TimePicker description="Select meeting time" label="Start time" />
        <TimePicker isInvalid isRequired errorMessage="Time is required" label="End time" />
      </div>,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
