import '@testing-library/jest-dom/vitest';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { expectAccessible } from '@ideasui/utils/test';

import {
  ProgressBar,
  ProgressBarHeader,
  ProgressBarIndicator,
  ProgressBarLabel,
  ProgressBarTrack,
  ProgressBarValue,
} from '../src';

describe('ProgressBar', () => {
  it('exposes displayName and compound dot-notation references', () => {
    expect(ProgressBar.displayName).toBe('IdeasUI.ProgressBar');
    expect(ProgressBarHeader.displayName).toBe('IdeasUI.ProgressBarHeader');
    expect(ProgressBarLabel.displayName).toBe('IdeasUI.ProgressBarLabel');
    expect(ProgressBarValue.displayName).toBe('IdeasUI.ProgressBarValue');
    expect(ProgressBarTrack.displayName).toBe('IdeasUI.ProgressBarTrack');
    expect(ProgressBarIndicator.displayName).toBe('IdeasUI.ProgressBarIndicator');

    expect(ProgressBar.Header).toBe(ProgressBarHeader);
    expect(ProgressBar.Label).toBe(ProgressBarLabel);
    expect(ProgressBar.Value).toBe(ProgressBarValue);
    expect(ProgressBar.Track).toBe(ProgressBarTrack);
    expect(ProgressBar.Indicator).toBe(ProgressBarIndicator);
  });

  it('throws when sub-components are rendered outside ProgressBar', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<ProgressBarTrack />)).toThrow(
      '<ProgressBarTrack> must be rendered inside <ProgressBar>.',
    );
    spy.mockRestore();
  });

  it('renders determinate progress with GPU scaleX transform and value label', () => {
    render(<ProgressBar showValueLabel label="Uploading assets" value={68} />);

    const bar = screen.getByRole('progressbar', { name: 'Uploading assets' });

    expect(bar).toHaveAttribute('data-slot', 'progress-bar');
    expect(bar).toHaveAttribute('aria-valuenow', '68');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(screen.getByText('68%')).toBeInTheDocument();
  });

  it('omits aria-valuenow in indeterminate mode', () => {
    render(<ProgressBar isIndeterminate label="Preparing build" />);

    const bar = screen.getByRole('progressbar', { name: 'Preparing build' });

    expect(bar).toHaveAttribute('data-indeterminate', 'true');
    expect(bar).not.toHaveAttribute('aria-valuenow');
  });

  it('supports custom valueLabel and compound composition', () => {
    render(
      <ProgressBar color="warning" value={75} valueLabel="75 GB of 100 GB">
        <ProgressBar.Header>
          <ProgressBar.Label>Storage used</ProgressBar.Label>
          <ProgressBar.Value />
        </ProgressBar.Header>
        <ProgressBar.Track>
          <ProgressBar.Indicator />
        </ProgressBar.Track>
      </ProgressBar>,
    );

    expect(screen.getByRole('progressbar', { name: 'Storage used' })).toHaveAttribute(
      'aria-valuetext',
      '75 GB of 100 GB',
    );
    expect(screen.getByText('75 GB of 100 GB')).toBeInTheDocument();
  });

  it('forwards ref to the root progressbar element', () => {
    const ref = createRef<HTMLDivElement>();

    render(<ProgressBar ref={ref} aria-label="Sync progress" value={50} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('data-slot', 'progress-bar');
  });

  it('has zero accessibility violations across key states', async () => {
    const { container } = render(
      <div>
        <ProgressBar showValueLabel label="Uploading" value={45} />
        <ProgressBar color="success" label="Animated" value={80} variant="animated" />
        <ProgressBar isIndeterminate color="info" label="Connecting" />
        <ProgressBar aria-label="Silent progress" value={25} />
        <ProgressBar value={60}>
          <ProgressBar.Header>
            <ProgressBar.Label>Profile</ProgressBar.Label>
            <ProgressBar.Value />
          </ProgressBar.Header>
          <ProgressBar.Track>
            <ProgressBar.Indicator />
          </ProgressBar.Track>
        </ProgressBar>
      </div>,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
