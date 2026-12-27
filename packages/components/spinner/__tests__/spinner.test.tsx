import { act, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Spinner } from '../src';

describe('Spinner Component Suite', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders with role="status" and default sr-only label', () => {
    render(<Spinner />);

    const status = screen.getByRole('status');

    expect(status).toBeInTheDocument();
    expect(status).toHaveTextContent('Loading');
  });

  it('renders visible label, description, and custom aria-label', () => {
    const { rerender } = render(
      <Spinner description="Please wait a moment" label="Saving changes..." labelPlacement="end" />,
    );

    const status = screen.getByRole('status');

    expect(status).toHaveTextContent('Saving changes...');
    expect(status).toHaveTextContent('Please wait a moment');

    rerender(<Spinner aria-label="Fetching data" />);
    expect(screen.getByRole('status')).toHaveTextContent('Fetching data');
  });

  it('renders all visual variants', () => {
    const variants = [
      'circular',
      'ring',
      'dual-ring',
      'dashed',
      'gradient',
      'orbit',
      'pulse',
      'fade',
      'clock',
      'hourglass',
      'heartbeat',
      'cradle',
      'bar',
      'climbing-box',
      'hash',
      'dots',
      'bounce',
      'bars',
      'wave',
      'grid',
      'square',
      'sparkle',
      'aurora',
      'neural',
      'typing',
      'dash-arc',
      'chase-dots',
      'text-circle',
      'loading-text',
      'shimmer-text',
      'comet',
      'infinity',
      'triad-orbit',
      'sound-wave',
      'accordion-wave',
      'swirl',
      'diamond-pixel',
      'material',
      'download',
      'cloud',
      'logo-ring',
      'logo',
    ] as const;

    for (const variant of variants) {
      const { unmount } = render(<Spinner variant={variant} />);

      expect(screen.getByRole('status')).toHaveAttribute('data-variant', variant);
      unmount();
    }
  });

  it('supports delay anti-flicker visibility', () => {
    vi.useFakeTimers();

    render(<Spinner delay={300} label="Loading slowly..." />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByRole('status')).toHaveTextContent('Loading slowly...');
  });

  it('wraps children with aria-busy overlay when isSpinning toggles', () => {
    const { rerender } = render(
      <Spinner isSpinning label="Syncing table">
        <p>Table content</p>
      </Spinner>,
    );

    // eslint-disable-next-line testing-library/no-node-access
    const wrapper = screen.getByText('Table content').closest('[data-slot="spinner-wrapper"]');

    expect(wrapper).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Syncing table');

    rerender(
      <Spinner isSpinning={false} label="Syncing table">
        <p>Table content</p>
      </Spinner>,
    );
    expect(wrapper).toHaveAttribute('aria-busy', 'false');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('passes vitest-axe with zero violations', async () => {
    const { container } = render(
      <div>
        <Spinner />
        <Spinner color="success" label="Syncing..." variant="dots" />
        <Spinner
          description="Refreshing metrics"
          label="Loading dashboard"
          thickness="thick"
          variant="dual-ring"
        >
          <div>Dashboard body</div>
        </Spinner>
      </div>,
    );

    const results = await axe(container);

    expect(results.violations).toEqual([]);
  });

  it('supports visualVariant and backdrop variants', () => {
    const { rerender } = render(
      <Spinner backdrop="transparent" label="Parent fill" visualVariant="full" />,
    );
    // eslint-disable-next-line testing-library/no-node-access
    const fullOverlay = screen.getByRole('status').closest('[data-slot="spinner-overlay"]');

    expect(fullOverlay).toHaveClass('absolute', 'w-full', 'h-full', 'bg-transparent');

    rerender(<Spinner backdrop="blur" label="Window overlay" visualVariant="overlay" />);
    // eslint-disable-next-line testing-library/no-node-access
    const windowOverlay = screen.getByRole('status').closest('[data-slot="spinner-overlay"]');

    expect(windowOverlay).toHaveClass('fixed', 'w-screen', 'h-screen', 'backdrop-blur-sm');
  });

  it('renders custom company logo and circular text loaders', () => {
    const { rerender } = render(
      <Spinner aria-label="Loading brand" logo={<span>LogoMark</span>} variant="logo" />,
    );

    expect(screen.getByText('LogoMark')).toBeInTheDocument();

    rerender(
      <Spinner circleText="IDEASUI • LOADING • " logo={<span>Brand</span>} variant="text-circle" />,
    );
    expect(screen.getByText('IDEASUI • LOADING •')).toBeInTheDocument();
    expect(screen.getByText('Brand')).toBeInTheDocument();
  });
});
