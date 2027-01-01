import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CalendarDate } from '@ideasui/date-core';
import { expectAccessible } from '@ideasui/utils/test';

import { Calendar } from '../src';

describe('Calendar', () => {
  it('exposes displayName', () => {
    expect(Calendar.displayName).toBe('IdeasUI.Calendar');
  });

  it('selects a date and supports allowDeselect', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Calendar allowDeselect defaultValue={new CalendarDate(2026, 12, 15)} onChange={onChange} />,
    );

    await user.click(screen.getByRole('button', { name: '2026-12-20' }));
    expect(onChange).toHaveBeenCalledWith(new CalendarDate(2026, 12, 20));

    await user.click(screen.getByRole('button', { name: '2026-12-20' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('switches between month, week, year, and decade views', async () => {
    const user = userEvent.setup();

    render(<Calendar showViewSwitcher defaultFocusedDate="2026-12-15" />);

    await user.click(screen.getByRole('button', { name: 'Week' }));
    expect(screen.getAllByRole('cell')).toHaveLength(7);

    await user.click(screen.getByRole('button', { name: 'Month' }));
    await user.click(screen.getByRole('button', { name: 'December 2026' }));
    expect(screen.getByRole('button', { name: 'Jan' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '2026' }));
    expect(screen.getByRole('button', { name: '2025' })).toBeInTheDocument();
  });

  it('displays event details and fires onEventClick', async () => {
    const user = userEvent.setup();
    const onEventClick = vi.fn();

    render(
      <Calendar
        defaultFocusedDate="2026-12-12"
        events={[
          { id: 'e1', date: '2026-12-12', title: 'Release cut', color: 'success', meta: '2:00 PM' },
        ]}
        onEventClick={onEventClick}
      />,
    );

    await user.click(screen.getByRole('button', { name: '2026-12-12' }));
    const eventBtn = screen.getByRole('button', { name: /release cut/i });

    expect(eventBtn).toBeInTheDocument();
    await user.click(eventBtn);
    expect(onEventClick).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'e1', title: 'Release cut' }),
    );
  });

  it('renders ISO week numbers and respects disabled constraints', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Calendar
        showWeekNumbers
        defaultFocusedDate="2026-12-15"
        minValue={new CalendarDate(2026, 12, 10)}
        onChange={onChange}
      />,
    );

    expect(screen.getAllByRole('rowheader')).toHaveLength(6);
    const disabledCell = screen.getByRole('button', { name: '2026-12-05' });

    expect(disabledCell).toBeDisabled();
    await user.click(disabledCell);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('supports roving tabIndex and arrow-key navigation across month boundaries', async () => {
    const user = userEvent.setup();

    render(<Calendar defaultFocusedDate="2026-12-31" />);

    const dec31 = screen.getByRole('button', { name: '2026-12-31' });

    expect(dec31).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('button', { name: '2026-12-15' })).toHaveAttribute('tabindex', '-1');

    dec31.focus();
    await user.keyboard('{ArrowRight}');
    const jan1 = screen.getByRole('button', { name: '2027-01-01' });

    expect(jan1).toHaveFocus();
    expect(jan1).toHaveAttribute('tabindex', '0');
  });

  it('has zero accessibility violations', async () => {
    const { container } = render(
      <Calendar
        showViewSwitcher
        showWeekNumbers
        defaultValue="2026-12-12"
        events={[{ id: 'e1', date: '2026-12-12', title: 'Demo day' }]}
      />,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
