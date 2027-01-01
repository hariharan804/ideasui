import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectAccessible } from '@ideasui/utils/test';

import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from '../src';

const SAMPLE_STEPS = [
  { id: 'account', title: 'Account', description: 'Create credentials' },
  { id: 'payment', title: 'Payment', description: 'Billing details' },
  { id: 'review', title: 'Review', description: 'Confirm order' },
];

describe('Stepper', () => {
  it('exposes displayName and compound dot-notation references', () => {
    expect(Stepper.displayName).toBe('IdeasUI.Stepper');
    expect(StepperItem.displayName).toBe('IdeasUI.StepperItem');
    expect(StepperTrigger.displayName).toBe('IdeasUI.StepperTrigger');
    expect(StepperIndicator.displayName).toBe('IdeasUI.StepperIndicator');
    expect(StepperTitle.displayName).toBe('IdeasUI.StepperTitle');
    expect(StepperDescription.displayName).toBe('IdeasUI.StepperDescription');
    expect(StepperSeparator.displayName).toBe('IdeasUI.StepperSeparator');
    expect(StepperContent.displayName).toBe('IdeasUI.StepperContent');

    expect(Stepper.Item).toBe(StepperItem);
    expect(Stepper.Trigger).toBe(StepperTrigger);
    expect(Stepper.Indicator).toBe(StepperIndicator);
    expect(Stepper.Title).toBe(StepperTitle);
    expect(Stepper.Description).toBe(StepperDescription);
    expect(Stepper.Separator).toBe(StepperSeparator);
    expect(Stepper.Content).toBe(StepperContent);
  });

  it('throws when sub-components are rendered outside Stepper', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<StepperTitle>Orphan</StepperTitle>)).toThrow(
      '<StepperTitle> must be rendered inside <Stepper>.',
    );
    spy.mockRestore();
  });

  it('renders shorthand steps and updates active step on click', async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();

    render(<Stepper defaultActiveStep={0} steps={SAMPLE_STEPS} onStepChange={onStepChange} />);

    const accountBtn = screen.getByRole('button', { name: /account/i });
    const paymentBtn = screen.getByRole('button', { name: /payment/i });

    expect(accountBtn).toHaveAttribute('aria-current', 'step');

    await user.click(paymentBtn);
    expect(onStepChange).toHaveBeenCalledWith(1);
    expect(paymentBtn).toHaveAttribute('aria-current', 'step');
  });

  it('locks forward jumps in linear mode', () => {
    render(<Stepper isLinear activeStep={0} steps={SAMPLE_STEPS} />);

    expect(screen.getByRole('button', { name: /account/i })).not.toBeDisabled();
    expect(screen.getByRole('button', { name: /payment/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /review/i })).toBeDisabled();
  });

  it('supports arrow-key, Home, and End keyboard navigation', async () => {
    const user = userEvent.setup();

    render(<Stepper defaultActiveStep={0} steps={SAMPLE_STEPS} />);

    const accountBtn = screen.getByRole('button', { name: /account/i });
    const paymentBtn = screen.getByRole('button', { name: /payment/i });
    const reviewBtn = screen.getByRole('button', { name: /review/i });

    accountBtn.focus();
    await user.keyboard('{ArrowRight}');
    expect(paymentBtn).toHaveFocus();

    await user.keyboard('{End}');
    expect(reviewBtn).toHaveFocus();

    await user.keyboard('{Home}');
    expect(accountBtn).toHaveFocus();
  });

  it('has zero accessibility violations across key states', async () => {
    const { container } = render(
      <div>
        <Stepper activeStep={1} aria-label="Default steps" steps={SAMPLE_STEPS} />
        <Stepper
          activeStep={0}
          aria-label="Vertical steps"
          orientation="vertical"
          steps={SAMPLE_STEPS}
          variant="outline"
        />
        <Stepper activeStep={2} aria-label="Bar steps" steps={SAMPLE_STEPS} variant="bar" />
        <Stepper activeStep={1} aria-label="Dot steps" steps={SAMPLE_STEPS} variant="dots" />
      </div>,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
