import '@testing-library/jest-dom/vitest';

import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectAccessible } from '@ideasui/utils/test';

import { Toaster, resetToastStore, toast } from '../src';

describe('Toast', () => {
  afterEach(() => {
    act(() => {
      resetToastStore();
    });
    vi.useRealTimers();
  });

  it('exposes Toaster displayName and imperative methods', () => {
    expect(Toaster.displayName).toBe('IdeasUI.Toaster');
    expect(typeof toast).toBe('function');
    expect(typeof toast.success).toBe('function');
    expect(typeof toast.info).toBe('function');
    expect(typeof toast.warning).toBe('function');
    expect(typeof toast.error).toBe('function');
    expect(typeof toast.loading).toBe('function');
    expect(typeof toast.promise).toBe('function');
    expect(typeof toast.custom).toBe('function');
    expect(typeof toast.dismiss).toBe('function');
  });

  it('renders toast message, description, and updates in place by id', () => {
    render(<Toaster richColors containerAriaLabel="App notifications" />);

    act(() => {
      toast('Event has been created', {
        id: 'evt-1',
        description: 'Monday at 6:00 PM',
        testId: 'event-toast',
      });
    });

    expect(screen.getByRole('region', { name: 'App notifications' })).toBeInTheDocument();
    expect(screen.getByTestId('event-toast')).toBeInTheDocument();
    expect(screen.getByText('Event has been created')).toBeInTheDocument();
    expect(screen.getByText('Monday at 6:00 PM')).toBeInTheDocument();

    act(() => {
      toast.success('Event updated', { id: 'evt-1' });
    });

    expect(screen.getByText('Event updated')).toBeInTheDocument();
    expect(screen.getByTestId('event-toast')).toHaveAttribute('data-type', 'success');
  });

  it('supports close button, action, cancel, and onDismiss callback', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    const onAction = vi.fn();

    render(<Toaster closeButton />);

    act(() => {
      toast.error('Upload failed', {
        action: { label: 'Retry', onClick: onAction },
        actionButtonStyle: { fontWeight: 700 },
        onDismiss,
      });
    });

    const retryBtn = screen.getByRole('button', { name: 'Retry' });

    expect(retryBtn).toHaveStyle({ fontWeight: '700' });
    await user.click(retryBtn);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Upload failed')).not.toBeInTheDocument();
  });

  it('targets a specific toaster instance via toasterId', () => {
    render(
      <>
        <Toaster containerAriaLabel="Primary" id="primary" />
        <Toaster containerAriaLabel="Secondary" id="secondary" />
      </>,
    );

    act(() => {
      toast('Only secondary', { toasterId: 'secondary' });
    });

    const primaryRegion = screen.getByRole('region', { name: 'Primary' });
    const secondaryRegion = screen.getByRole('region', { name: 'Secondary' });

    expect(primaryRegion).not.toHaveTextContent('Only secondary');
    expect(secondaryRegion).toHaveTextContent('Only secondary');
  });

  it('auto-closes after duration and invokes onAutoClose', () => {
    vi.useFakeTimers();
    const onAutoClose = vi.fn();

    render(<Toaster duration={2000} />);

    act(() => {
      toast('Auto close test', { onAutoClose });
    });

    expect(screen.getByText('Auto close test')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2100);
    });

    expect(onAutoClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Auto close test')).not.toBeInTheDocument();
  });

  it('caps stored toasts to prevent unbounded growth', () => {
    render(<Toaster visibleToasts={100} />);

    act(() => {
      for (let i = 1; i <= 60; i += 1) {
        toast(`Toast ${i}`, { id: `cap-${i}` });
      }
    });

    expect(screen.getAllByRole('status').length).toBeLessThanOrEqual(50);
    expect(screen.getByText('Toast 60')).toBeInTheDocument();
  });

  it('does not resurrect a dismissed loading toast when toast.promise settles', async () => {
    render(<Toaster />);

    let resolvePromise!: (value: string) => void;
    const pending = new Promise<string>((resolve) => {
      resolvePromise = resolve;
    });

    act(() => {
      void toast.promise(pending, {
        loading: 'Saving...',
        success: (value) => `Saved ${value}`,
        error: 'Failed',
      });
    });

    expect(screen.getByText('Saving...')).toBeInTheDocument();

    act(() => {
      toast.dismiss();
    });

    await act(async () => {
      resolvePromise('doc');
      await pending;
    });

    expect(screen.queryByText('Saved doc')).not.toBeInTheDocument();
  });

  it('has zero accessibility violations with active toasts', async () => {
    const { baseElement } = render(<Toaster closeButton expand richColors />);

    act(() => {
      toast.success('Changes saved', { description: 'All settings updated.' });
      toast.error('Sync failed', { description: 'Please try again.' });
    });

    await expect(expectAccessible(baseElement)).resolves.toBeUndefined();
  });
});
