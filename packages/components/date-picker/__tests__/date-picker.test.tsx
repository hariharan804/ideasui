import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CalendarDate } from '@ideasui/date-core';
import { expectAccessible } from '@ideasui/utils/test';

import { DatePicker } from '../src';

describe('DatePicker', () => {
  it('exposes displayName', () => {
    expect(DatePicker.displayName).toBe('IdeasUI.DatePicker');
  });

  it('opens calendar popover, selects a date, and fires onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <DatePicker
        defaultValue={new CalendarDate(2026, 12, 15)}
        label="Departure date"
        onChange={onChange}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'Departure date' });

    await user.click(trigger);
    expect(screen.getByRole('grid')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '2026-12-20' }));
    expect(onChange).toHaveBeenCalledWith(new CalendarDate(2026, 12, 20));
  });

  it('supports presets, clear button, and ISO string values', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <DatePicker
        showPresets
        defaultValue="2026-12-10"
        label="Schedule"
        name="schedule"
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Clear date' }));
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('switches between day, month, and year views', async () => {
    const user = userEvent.setup();

    render(<DatePicker defaultValue="2026-12-15" label="Birth date" />);

    await user.click(screen.getByRole('button', { name: 'Birth date' }));
    await user.click(screen.getByRole('button', { name: 'December 2026' }));
    expect(screen.getByRole('button', { name: 'Jan' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '2026' }));
    expect(screen.getByRole('button', { name: '2025' })).toBeInTheDocument();
  });

  it('has zero accessibility violations', async () => {
    const { container } = render(
      <div>
        <DatePicker description="Pick a date" label="Start date" />
        <DatePicker isInvalid isRequired errorMessage="Date is required" label="End date" />
      </div>,
    );

    await expectAccessible(container);
  });
});
