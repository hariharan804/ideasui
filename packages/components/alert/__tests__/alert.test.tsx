import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { expectAccessible } from '@ideasui/utils/test';

import {
  Alert,
  AlertAction,
  AlertCloseButton,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '../src';

describe('Alert', () => {
  it('exposes displayName and compound dot-notation references', () => {
    expect(Alert.displayName).toBe('IdeasUI.Alert');
    expect(AlertIcon.displayName).toBe('IdeasUI.AlertIcon');
    expect(AlertContent.displayName).toBe('IdeasUI.AlertContent');
    expect(AlertTitle.displayName).toBe('IdeasUI.AlertTitle');
    expect(AlertDescription.displayName).toBe('IdeasUI.AlertDescription');
    expect(AlertAction.displayName).toBe('IdeasUI.AlertAction');
    expect(AlertCloseButton.displayName).toBe('IdeasUI.AlertCloseButton');

    expect(Alert.Icon).toBe(AlertIcon);
    expect(Alert.Content).toBe(AlertContent);
    expect(Alert.Title).toBe(AlertTitle);
    expect(Alert.Description).toBe(AlertDescription);
    expect(Alert.Action).toBe(AlertAction);
    expect(Alert.CloseButton).toBe(AlertCloseButton);
  });

  it('throws when sub-components are rendered outside Alert', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<AlertTitle>Orphan</AlertTitle>)).toThrow(
      '<AlertTitle> must be rendered inside <Alert>.',
    );
    spy.mockRestore();
  });

  it('renders shorthand props with automatic ARIA role mapping', () => {
    const { rerender } = render(
      <Alert description="Your changes are saved." status="success" title="Saved" />,
    );

    const statusAlert = screen.getByRole('status');

    expect(statusAlert).toHaveAttribute('data-slot', 'alert');
    expect(statusAlert).toHaveAttribute('data-status', 'success');
    expect(statusAlert).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('Your changes are saved.')).toBeInTheDocument();

    rerender(<Alert description="Check your connection." status="danger" title="Error" />);
    const dangerAlert = screen.getByRole('alert');

    expect(dangerAlert).toHaveAttribute('data-status', 'danger');
    expect(dangerAlert).toHaveAttribute('aria-live', 'assertive');
  });

  it('supports uncontrolled and controlled dismissal', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Alert
        isDismissable
        description="Dismissable body."
        status="info"
        title="Heads up"
        onClose={onClose}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Dismiss alert' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    const controlledClose = vi.fn();

    render(
      <Alert
        isDismissable
        isVisible
        closeLabel="Close banner"
        title="Controlled"
        onClose={controlledClose}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Close banner' }));
    expect(controlledClose).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Controlled')).toBeInTheDocument();
  });

  it('supports hiding the icon and rendering custom icons/actions', () => {
    const { rerender } = render(
      <Alert hideIcon action={<button type="button">Retry</button>} title="No icon" />,
    );

    expect(screen.queryByTestId('custom-icon')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();

    rerender(<Alert icon={<span data-testid="custom-icon">!</span>} title="Custom icon" />);
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });

  it('forwards ref to the root alert element', () => {
    const ref = createRef<HTMLDivElement>();

    render(<Alert ref={ref} title="Ref check" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('data-slot', 'alert');
  });

  it('has zero accessibility violations across key states', async () => {
    const { container } = render(
      <div>
        <Alert description="Neutral message." status="default" title="Default" />
        <Alert description="Helpful info." status="info" title="Info" variant="bordered" />
        <Alert
          description="Operation succeeded."
          status="success"
          title="Success"
          variant="solid"
        />
        <Alert
          description="Proceed with caution."
          status="warning"
          title="Warning"
          variant="accent"
        />
        <Alert
          isDismissable
          action={<button type="button">Retry</button>}
          description="Request failed."
          status="danger"
          title="Danger"
          variant="outline"
        />
        <Alert status="info" variant="subtle">
          <Alert.Icon />
          <Alert.Content>
            <Alert.Title>Compound alert</Alert.Title>
            <Alert.Description>Composed with sub-components.</Alert.Description>
          </Alert.Content>
          <Alert.CloseButton aria-label="Dismiss compound alert" />
        </Alert>
      </div>,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
