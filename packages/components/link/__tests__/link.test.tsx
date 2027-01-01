/* eslint-disable testing-library/no-node-access */
import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectAccessible } from '@ideasui/utils/test';

import { Link } from '../src';

describe('Link Component Suite', () => {
  describe('Anatomy & Display Name', () => {
    it('sets correct displayName', () => {
      expect(Link.displayName).toBe('IdeasUI.Link');
    });

    it('renders a native anchor with data-slot="link" and default variant/color', () => {
      render(<Link href="/about">About us</Link>);

      const linkElement = screen.getByRole('link', { name: 'About us' });

      expect(linkElement.tagName).toBe('A');
      expect(linkElement).toHaveAttribute('href', '/about');
      expect(linkElement).toHaveAttribute('data-slot', 'link');
      expect(linkElement).toHaveClass(
        'ideasui-link',
        'ideasui-link--hover-underline',
        'ideasui-link--primary',
        'text-primary',
      );
    });

    it('forwards ref to the anchor element', () => {
      const reference = createRef<HTMLAnchorElement>();

      render(
        <Link ref={reference} href="/docs">
          Docs
        </Link>,
      );

      expect(reference.current).toBeInstanceOf(HTMLAnchorElement);
      expect(reference.current?.getAttribute('href')).toBe('/docs');
    });
  });

  describe('Variants, Colors, Sizes & Modifiers', () => {
    it.each(['default', 'underline', 'hover-underline', 'ghost'] as const)(
      'applies variant="%s"',
      (variant) => {
        render(
          <Link href="/test" variant={variant}>
            Variant-{variant}
          </Link>,
        );

        expect(screen.getByRole('link')).toHaveClass(`ideasui-link--${variant}`);
      },
    );

    it.each(['primary', 'neutral', 'success', 'warning', 'danger', 'inherit'] as const)(
      'applies color="%s"',
      (color) => {
        render(
          <Link color={color} href="/test">
            Color-{color}
          </Link>,
        );

        expect(screen.getByRole('link')).toHaveClass(`ideasui-link--${color}`);
      },
    );

    it.each([
      ['sm', 'text-xs'],
      ['md', 'text-sm'],
      ['lg', 'text-base'],
    ] as const)('applies size="%s"', (size, twClass) => {
      render(
        <Link href="/test" size={size}>
          Size-{size}
        </Link>,
      );

      expect(screen.getByRole('link')).toHaveClass(`ideasui-link--${size}`, twClass);
    });

    it('applies isBold and isBlock modifiers', () => {
      render(
        <Link isBlock isBold href="/test">
          Modified
        </Link>,
      );

      expect(screen.getByRole('link')).toHaveClass(
        'ideasui-link--bold',
        'font-semibold',
        'ideasui-link--block',
        'flex',
        'w-full',
      );
    });
  });

  describe('External Link Security & Icon', () => {
    it('sets target="_blank", merges rel security tokens, and adds sr-only hint when isExternal', () => {
      render(
        <Link isExternal href="https://example.com" rel="sponsored">
          Partner site
        </Link>,
      );

      const linkElement = screen.getByRole('link');

      expect(linkElement).toHaveAttribute('target', '_blank');
      expect(linkElement).toHaveAttribute('rel', 'sponsored noopener noreferrer');
      expect(linkElement).toHaveAttribute('data-external', 'true');
      expect(linkElement).toHaveTextContent('(opens in new tab)');
      expect(linkElement.querySelector('[data-slot="link-external-icon"]')).not.toBeInTheDocument();
    });

    it('renders aria-hidden external icon when both isExternal and showExternalIcon are true', () => {
      render(
        <Link isExternal showExternalIcon href="https://github.com">
          GitHub
        </Link>,
      );

      const icon = screen.getByRole('link').querySelector('[data-slot="link-external-icon"]');

      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute('aria-hidden', 'true');
      expect(icon).toHaveClass('ideasui-link__external-icon');
    });

    it('ignores showExternalIcon when isExternal is false', () => {
      render(
        <Link showExternalIcon href="/internal">
          Internal
        </Link>,
      );

      const linkElement = screen.getByRole('link');
      const icon = linkElement.querySelector('[data-slot="link-external-icon"]');

      expect(icon).not.toBeInTheDocument();
    });
  });

  describe('Disabled Behavior', () => {
    it('sets aria-disabled, tabIndex=-1, data-disabled and suppresses click without disabled attr', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      const handleClick = vi.fn();

      render(
        <Link isDisabled href="/locked" onClick={handleClick}>
          Locked
        </Link>,
      );

      const linkElement = screen.getByRole('link', { name: 'Locked' });

      expect(linkElement).toHaveAttribute('aria-disabled', 'true');
      expect(linkElement).toHaveAttribute('data-disabled', 'true');
      expect(linkElement).toHaveAttribute('tabindex', '-1');
      expect(linkElement).not.toHaveAttribute('disabled');

      await user.click(linkElement);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('preserves consumer aria-disabled when isDisabled is false', () => {
      render(
        <Link aria-disabled="true" href="/custom">
          Custom disabled
        </Link>,
      );

      expect(screen.getByRole('link')).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('Router Render Prop & Overrides', () => {
    it('delegates rendering to the as render prop with LinkRenderProps', () => {
      render(
        <Link
          isExternal
          showExternalIcon
          as={({ children, ...props }) => (
            <a data-router="next" {...props}>
              {children}
            </a>
          )}
          download="report.pdf"
          href="/dashboard"
          hrefLang="en"
          referrerPolicy="no-referrer"
        >
          Dashboard
        </Link>,
      );

      const linkElement = screen.getByRole('link');

      expect(linkElement).toHaveAttribute('data-router', 'next');
      expect(linkElement).toHaveAttribute('href', '/dashboard');
      expect(linkElement).toHaveAttribute('download', 'report.pdf');
      expect(linkElement).toHaveAttribute('hreflang', 'en');
      expect(linkElement).toHaveAttribute('referrerpolicy', 'no-referrer');
      expect(linkElement).toHaveAttribute('rel', 'noopener noreferrer');
      expect(linkElement).toHaveAttribute('data-slot', 'link');
    });

    it('merges className, classNames, and slotProps overrides', () => {
      render(
        <Link
          isExternal
          showExternalIcon
          className="consumer-class"
          classNames={{ base: 'base-slot', externalIcon: 'icon-slot' }}
          href="https://example.com"
          slotProps={{
            base: { id: 'custom-link' },
            externalIcon: { className: 'icon-prop' },
          }}
        >
          Overrides
        </Link>,
      );

      const linkElement = screen.getByRole('link');
      const icon = linkElement.querySelector('[data-slot="link-external-icon"]');

      expect(linkElement).toHaveAttribute('id', 'custom-link');
      expect(linkElement).toHaveClass('consumer-class', 'base-slot');
      expect(icon).toHaveClass('icon-slot', 'icon-prop');
    });
  });

  describe('Accessibility', () => {
    it('basic link has zero a11y violations', async () => {
      const { container } = render(<Link href="/about">About us</Link>);

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('external link has zero a11y violations', async () => {
      const { container } = render(
        <Link isExternal href="https://example.com">
          Visit site
        </Link>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('external link with icon has zero a11y violations', async () => {
      const { container } = render(
        <Link isExternal showExternalIcon href="https://example.com">
          GitHub
        </Link>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('disabled link has zero a11y violations', async () => {
      const { container } = render(
        <Link isDisabled href="/locked">
          Locked feature
        </Link>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('icon-only link with aria-label has zero a11y violations', async () => {
      const { container } = render(
        <Link aria-label="Open settings" href="/settings">
          <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16">
            <circle cx="8" cy="8" r="4" />
          </svg>
        </Link>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('download link has zero a11y violations', async () => {
      const { container } = render(
        <Link download="Q4-Report.pdf" href="/report.pdf">
          Download Q4 Report (PDF)
        </Link>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
