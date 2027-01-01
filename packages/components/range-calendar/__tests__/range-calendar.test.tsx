import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CalendarDate } from '@ideasui/date-core';
import { expectAccessible } from '@ideasui/utils/test';

import { RangeCalendar } from '../src';

describe('RangeCalendar', () => {
  it('exposes displayName', () => {
    expect(RangeCalendar.displayName).toBe('IdeasUI.RangeCalendar');
  });

  it('selects and normalizes a reversed date range', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<RangeCalendar defaultFocusedDate="2026-12-01" onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: '2026-12-18' }));
    await user.click(screen.getByRole('button', { name: '2026-12-10' }));

    expect(onChange).toHaveBeenCalledWith({
      start: new CalendarDate(2026, 12, 10),
      end: new CalendarDate(2026, 12, 18),
    });
  });

  it('enforces minSpanDays and blocks ranges spanning unavailable dates', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <RangeCalendar
        defaultFocusedDate="2026-12-01"
        minSpanDays={4}
        unavailableRanges={[
          { start: new CalendarDate(2026, 12, 15), end: new CalendarDate(2026, 12, 15) },
        ]}
        visibleMonths={1}
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole('button', { name: '2026-12-10' }));
    await user.click(screen.getByRole('button', { name: '2026-12-11' }));
    expect(onChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: '2026-12-18' }));
    expect(onChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: '2026-12-22' }));
    expect(onChange).toHaveBeenCalledWith({
      start: new CalendarDate(2026, 12, 18),
      end: new CalendarDate(2026, 12, 22),
    });
  });

  it('supports Escape to cancel an in-progress anchor selection', async () => {
    const user = userEvent.setup();

    render(<RangeCalendar defaultFocusedDate="2026-12-01" visibleMonths={1} />);

    const startCell = screen.getByRole('button', { name: '2026-12-10' });

    await user.click(startCell);
    expect(screen.getByRole('status')).toHaveTextContent(/select end date/i);

    await user.keyboard('{Escape}');
    expect(screen.getByRole('status')).toHaveTextContent(/select start and end dates/i);
  });

  it('pages by visibleMonths when pageBehavior="visible"', async () => {
    const user = userEvent.setup();

    render(
      <RangeCalendar defaultFocusedDate="2026-12-01" pageBehavior="visible" visibleMonths={2} />,
    );

    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
    expect(screen.getByRole('grid', { name: 'January 2027' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.getByRole('grid', { name: 'February 2027' })).toBeInTheDocument();
    expect(screen.getByRole('grid', { name: 'March 2027' })).toBeInTheDocument();
  });

  it('supports roving tabIndex arrow-key traversal without shifting visible months prematurely', async () => {
    const user = userEvent.setup();

    render(<RangeCalendar defaultFocusedDate="2026-12-15" visibleMonths={2} />);

    const dec15 = screen.getByRole('button', { name: '2026-12-15' });

    expect(dec15).toHaveAttribute('tabindex', '0');
    dec15.focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: '2026-12-16' })).toHaveFocus();
    expect(screen.getByRole('grid', { name: 'December 2026' })).toBeInTheDocument();
    expect(screen.getByRole('grid', { name: 'January 2027' })).toBeInTheDocument();
  });

  it('has zero accessibility violations', async () => {
    const { container } = render(
      <RangeCalendar
        defaultFocusedDate="2026-12-01"
        defaultValue={{
          start: new CalendarDate(2026, 12, 10),
          end: new CalendarDate(2026, 12, 18),
        }}
      />,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
