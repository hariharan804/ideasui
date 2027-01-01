import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CalendarDate } from '@ideasui/date-core';
import { expectAccessible } from '@ideasui/utils/test';

import { DateRangePicker } from '../src';

describe('DateRangePicker', () => {
  it('exposes displayName', () => {
    expect(DateRangePicker.displayName).toBe('IdeasUI.DateRangePicker');
  });

  it('opens popover, picks a range, emits hidden inputs, and clears', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <form aria-label="Stay form">
        <DateRangePicker
          defaultFocusedDate="2026-12-01"
          label="Stay dates"
          name="stay"
          onChange={onChange}
        />
      </form>,
    );

    await user.click(screen.getByRole('button', { name: 'Stay dates' }));
    await user.click(screen.getByRole('button', { name: '2026-12-10' }));
    await user.click(screen.getByRole('button', { name: '2026-12-18' }));

    expect(onChange).toHaveBeenCalledWith({
      start: new CalendarDate(2026, 12, 10),
      end: new CalendarDate(2026, 12, 18),
    });

    const formData = new FormData(screen.getByRole<HTMLFormElement>('form', { name: 'Stay form' }));

    expect(formData.get('stay-start')).toBe('2026-12-10');
    expect(formData.get('stay-end')).toBe('2026-12-18');

    await user.click(screen.getByRole('button', { name: 'Clear date range' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('supports deferred commit with showApplyButton', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <DateRangePicker
        showApplyButton
        defaultFocusedDate="2026-12-01"
        label="Report period"
        visibleMonths={1}
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Report period' }));
    await user.click(screen.getByRole('button', { name: '2026-12-05' }));
    await user.click(screen.getByRole('button', { name: '2026-12-12' }));
    expect(onChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Apply' }));
    expect(onChange).toHaveBeenCalledWith({
      start: new CalendarDate(2026, 12, 5),
      end: new CalendarDate(2026, 12, 12),
    });
  });

  it('supports built-in presets', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <DateRangePicker
        showPresets
        defaultFocusedDate="2026-12-01"
        label="Analytics window"
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Analytics window' }));
    await user.click(screen.getByRole('button', { name: 'Last 7 days' }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('supports typing date ranges when allowInput is true', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<DateRangePicker allowInput label="Typed range" onChange={onChange} />);

    const input = screen.getByRole('textbox', { name: 'Typed range' });

    await user.type(input, '2026-12-10 - 2026-12-18{Enter}');
    expect(onChange).toHaveBeenCalledWith({
      start: new CalendarDate(2026, 12, 10),
      end: new CalendarDate(2026, 12, 18),
    });
  });

  it('has zero accessibility violations', async () => {
    const { container } = render(
      <DateRangePicker description="Choose check-in and check-out dates" label="Booking dates" />,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
