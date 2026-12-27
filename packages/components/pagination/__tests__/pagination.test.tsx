import { act, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';

import { getPaginationRange, Pagination, usePagination } from '../src';

describe('Pagination Component Suite', () => {
  it('computes truncated ranges correctly', () => {
    expect(getPaginationRange(5, 1)).toEqual([1, 2, 3, 4, 5]);
    expect(getPaginationRange(20, 1)).toEqual([1, 2, 3, 4, 5, 'ellipsis-end', 20]);
    expect(getPaginationRange(20, 10)).toEqual([
      1,
      'ellipsis-start',
      9,
      10,
      11,
      'ellipsis-end',
      20,
    ]);
    expect(getPaginationRange(20, 20)).toEqual([1, 'ellipsis-start', 16, 17, 18, 19, 20]);
  });

  it('navigates pages with controls and fires onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<Pagination defaultPage={2} total={10} onChange={onChange} />);

    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent('2');

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onChange).toHaveBeenCalledWith(3);
    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent('3');

    await user.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('supports loop wrapping and edge jump buttons', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<Pagination loop showEdges defaultPage={1} total={5} onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(onChange).toHaveBeenCalledWith(5);

    await user.click(screen.getByRole('button', { name: 'First page' }));
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('renders anchor links when getHref is provided', () => {
    render(<Pagination defaultPage={2} getHref={(p) => `/items?page=${p}`} total={5} />);

    const activeLink = screen.getByRole('link', { current: 'page' });

    expect(activeLink).toHaveAttribute('href', '/items?page=2');
  });

  it('passes vitest-axe with zero violations', async () => {
    const { container } = render(
      <div>
        <Pagination showEdges defaultPage={5} total={20} />
        <Pagination isCompact isDisabled aria-label="Disabled pagination" total={5} />
      </div>,
    );

    const results = await axe(container);

    expect(results.violations).toEqual([]);
  });

  it('supports headless navigation and stable slot keys via usePagination', () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      usePagination({ total: 15, initialPage: 5, loop: true, onChange }),
    );

    expect(result.current.activePage).toBe(5);
    expect(result.current.canPrevious).toBe(true);
    expect(result.current.canNext).toBe(true);
    expect(result.current.items.find((item) => item.isActive)?.key).toBe('page-slot-4');

    act(() => {
      result.current.next();
    });
    expect(result.current.activePage).toBe(6);
    expect(result.current.items.find((item) => item.isActive)?.key).toBe('page-slot-4');
    expect(onChange).toHaveBeenCalledWith(6);

    act(() => {
      result.current.last();
    });
    expect(result.current.activePage).toBe(15);
    expect(result.current.isLast).toBe(true);

    act(() => {
      result.current.next();
    });
    expect(result.current.activePage).toBe(1);
    expect(result.current.isFirst).toBe(true);

    act(() => {
      result.current.previous();
    });
    expect(result.current.activePage).toBe(15);
  });

  it('derives total pages and summary from totalRecords and pageSize', async () => {
    const user = userEvent.setup();
    const onPageSizeChange = vi.fn();

    render(
      <Pagination
        showLabels
        showPageSize
        showSummary
        defaultPage={2}
        defaultPageSize={10}
        pageSizeOptions={[10, 20, 50]}
        totalRecords={120}
        variant="minimal"
        onPageSizeChange={onPageSizeChange}
      />,
    );

    expect(screen.getByText('Showing 11-20 of 120 results')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous page' })).toHaveTextContent('Previous');
    expect(screen.getByRole('button', { name: 'Next page' })).toHaveTextContent('Next');

    const select = screen.getByRole('combobox', { name: 'Rows per page' });

    await user.selectOptions(select, '20');
    expect(onPageSizeChange).toHaveBeenCalledWith(20);
    expect(screen.getByText('Showing 1-20 of 120 results')).toBeInTheDocument();
    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent('1');
  });

  it('passes vitest-axe for enterprise summary and page-size controls', async () => {
    const { container } = render(
      <Pagination showLabels showPageSize showSummary totalRecords={248} variant="bordered" />,
    );

    const results = await axe(container);

    expect(results.violations).toEqual([]);
  });
});
