import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { DialogTrigger, Button } from 'react-aria-components';
import { expectAccessible } from '@ideasui/utils/test';
import { describe, expect, it } from 'vitest';

import {
  OVERLAY_Z_INDEX,
  OverlayArrow,
  OverlayBackdrop,
  OverlayPortal,
  OverlayPositioner,
  OverlaySurface,
} from '../src';

describe('Overlay Foundation Suite', () => {
  it('defines a strictly ascending z-index stacking hierarchy', () => {
    expect(OVERLAY_Z_INDEX.sticky).toBeLessThan(OVERLAY_Z_INDEX.dropdown);
    expect(OVERLAY_Z_INDEX.dropdown).toBeLessThan(OVERLAY_Z_INDEX.popover);
    expect(OVERLAY_Z_INDEX.popover).toBeLessThan(OVERLAY_Z_INDEX.modal);
    expect(OVERLAY_Z_INDEX.modal).toBe(OVERLAY_Z_INDEX.drawer);
    expect(OVERLAY_Z_INDEX.modal).toBeLessThan(OVERLAY_Z_INDEX.tooltip);
    expect(OVERLAY_Z_INDEX.tooltip).toBeLessThan(OVERLAY_Z_INDEX.toast);
  });

  it('sets expected displayNames across all overlay primitives', () => {
    expect(OverlayPortal.displayName).toBe('IdeasUI.OverlayPortal');
    expect(OverlayBackdrop.displayName).toBe('IdeasUI.OverlayBackdrop');
    expect(OverlaySurface.displayName).toBe('IdeasUI.OverlaySurface');
    expect(OverlayArrow.displayName).toBe('IdeasUI.OverlayArrow');
    expect(OverlayPositioner.displayName).toBe('IdeasUI.OverlayPositioner');
  });

  it('renders OverlaySurface with layer, elevation, radius, and forwards ref', () => {
    const ref = createRef<HTMLDivElement>();

    render(
      <OverlaySurface ref={ref} data-testid="surf" elevation="xl" layer="modal" radius="2xl">
        Surface Content
      </OverlaySurface>,
    );

    const surface = screen.getByTestId('surf');

    expect(ref.current).toBe(surface);
    expect(surface).toHaveAttribute('data-slot', 'overlay-surface');
    expect(surface).toHaveAttribute('data-layer', 'modal');
    expect(surface).toHaveClass('ideasui-overlay__surface', 'z-[70]', 'shadow-xl', 'rounded-2xl');
  });

  it('renders OverlayBackdrop with aria-hidden and optional blur', () => {
    render(<OverlayBackdrop isBlurred data-testid="backdrop" layer="drawer" />);

    const backdrop = screen.getByTestId('backdrop');

    expect(backdrop).toHaveAttribute('aria-hidden', 'true');
    expect(backdrop).toHaveAttribute('data-slot', 'overlay-backdrop');
    expect(backdrop).toHaveAttribute('data-layer', 'drawer');
    expect(backdrop).toHaveClass('backdrop-blur-[2px]');
  });

  it('mounts OverlayPortal into a custom container', () => {
    const customContainer = document.createElement('div');

    customContainer.dataset.testid = 'portal-host';
    document.body.append(customContainer);

    render(
      <OverlayPortal portalContainer={customContainer}>
        <span>Portaled Item</span>
      </OverlayPortal>,
    );

    expect(customContainer).toHaveTextContent('Portaled Item');
    customContainer.remove();
  });

  it('renders OverlayPositioner with matchTriggerWidth and OverlayArrow when open', () => {
    render(
      <DialogTrigger isOpen>
        <Button>Open</Button>
        <OverlayPositioner
          matchTriggerWidth
          data-testid="pos"
          layer="dropdown"
          placement="bottom start"
        >
          <OverlayArrow />
          <div>Dropdown Body</div>
        </OverlayPositioner>
      </DialogTrigger>,
    );

    const positioner = screen.getByTestId('pos');

    expect(positioner).toHaveAttribute('data-slot', 'overlay-positioner');
    expect(positioner).toHaveAttribute('data-layer', 'dropdown');
    expect(positioner).toHaveAttribute('data-match-width', 'true');
    expect(screen.getByText('Dropdown Body')).toBeInTheDocument();
  });

  it('passes vitest-axe with zero violations', async () => {
    const { container } = render(
      <div>
        <OverlayBackdrop />
        <OverlaySurface aria-label="Dialog surface" role="region">
          Accessible overlay content
        </OverlaySurface>
      </div>,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
