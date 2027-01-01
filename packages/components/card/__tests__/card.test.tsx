/* eslint-disable testing-library/no-node-access */
import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectAccessible } from '@ideasui/utils/test';

import {
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from '../src';

describe('Card Component Suite', () => {
  describe('Anatomy, Display Names & Slots', () => {
    it('sets correct displayNames for all 7 sub-components', () => {
      expect(Card.displayName).toBe('IdeasUI.Card');
      expect(CardHeader.displayName).toBe('IdeasUI.CardHeader');
      expect(CardBody.displayName).toBe('IdeasUI.CardBody');
      expect(CardFooter.displayName).toBe('IdeasUI.CardFooter');
      expect(CardMedia.displayName).toBe('IdeasUI.CardMedia');
      expect(CardTitle.displayName).toBe('IdeasUI.CardTitle');
      expect(CardDescription.displayName).toBe('IdeasUI.CardDescription');
      expect(Card.Header).toBe(CardHeader);
      expect(Card.Body).toBe(CardBody);
      expect(Card.Footer).toBe(CardFooter);
      expect(Card.Media).toBe(CardMedia);
      expect(Card.Title).toBe(CardTitle);
      expect(Card.Description).toBe(CardDescription);
    });

    it('renders data-slot attributes across all compound slots', () => {
      render(
        <Card data-testid="card">
          <CardMedia alt="Cover" src="/cover.jpg" />
          <CardHeader data-testid="header">
            <CardTitle data-testid="title">Title</CardTitle>
          </CardHeader>
          <CardBody data-testid="body">
            <CardDescription data-testid="desc">Description</CardDescription>
          </CardBody>
          <CardFooter data-testid="footer">Actions</CardFooter>
        </Card>,
      );

      expect(screen.getByTestId('card')).toHaveAttribute('data-slot', 'card');
      expect(screen.getByTestId('header')).toHaveAttribute('data-slot', 'card-header');
      expect(screen.getByTestId('body')).toHaveAttribute('data-slot', 'card-body');
      expect(screen.getByTestId('footer')).toHaveAttribute('data-slot', 'card-footer');
      expect(screen.getByTestId('title')).toHaveAttribute('data-slot', 'card-title');
      expect(screen.getByTestId('desc')).toHaveAttribute('data-slot', 'card-description');
      expect(screen.getByRole('img', { name: 'Cover' }).parentElement).toHaveAttribute(
        'data-slot',
        'card-media',
      );
    });

    it('throws when required sub-components are rendered outside Card', () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => render(<CardBody>Orphan</CardBody>)).toThrow(
        '[IdeasUI] CardBody must be used inside a Card.',
      );

      consoleError.mockRestore();
    });

    it('allows CardMedia outside Card gracefully', () => {
      render(<CardMedia alt="Standalone" src="/standalone.jpg" />);

      expect(screen.getByRole('img', { name: 'Standalone' })).toBeInTheDocument();
    });
  });

  describe('Variants, Colors, Sizes & Modifiers', () => {
    it.each(['elevated', 'outlined', 'filled', 'ghost'] as const)(
      'applies variant="%s"',
      (variant) => {
        render(
          <Card data-testid="card" variant={variant}>
            <CardBody>Body</CardBody>
          </Card>,
        );

        expect(screen.getByTestId('card')).toHaveClass(`ideasui-card--${variant}`);
      },
    );

    it.each(['primary', 'neutral', 'success', 'warning', 'danger'] as const)(
      'applies color="%s" tint class',
      (color) => {
        render(
          <Card color={color} data-testid="card">
            <CardBody>Body</CardBody>
          </Card>,
        );

        expect(screen.getByTestId('card')).toHaveClass(`ideasui-card--${color}`);
      },
    );

    it.each(['sm', 'md', 'lg'] as const)('applies size="%s"', (size) => {
      render(
        <Card data-testid="card" size={size}>
          <CardBody>Body</CardBody>
        </Card>,
      );

      expect(screen.getByTestId('card')).toHaveClass(`ideasui-card--${size}`);
    });

    it('applies hasDivider on header and footer and justify on footer', () => {
      render(
        <Card>
          <CardHeader hasDivider data-testid="header">
            Header
          </CardHeader>
          <CardBody>Body</CardBody>
          <CardFooter hasDivider data-testid="footer" justify="between">
            Footer
          </CardFooter>
        </Card>,
      );

      expect(screen.getByTestId('header')).toHaveClass('ideasui-card__header--divider', 'border-b');
      expect(screen.getByTestId('footer')).toHaveClass(
        'ideasui-card__footer--divider',
        'border-t',
        'justify-between',
      );
    });

    it('applies lineClamp on CardDescription and heading level on CardTitle', () => {
      render(
        <Card>
          <CardBody>
            <CardTitle as="h2">Heading 2</CardTitle>
            <CardDescription lineClamp={2}>Clamped copy</CardDescription>
          </CardBody>
        </Card>,
      );

      expect(screen.getByRole('heading', { level: 2, name: 'Heading 2' })).toBeInTheDocument();
      expect(screen.getByText('Clamped copy')).toHaveClass('line-clamp-2');
    });

    it('supports renderMedia, objectFit, and isZoomed on CardMedia', () => {
      render(
        <Card isHoverable>
          <CardMedia
            isZoomed
            alt="Custom image"
            aspectRatio="4/3"
            objectFit="contain"
            position="bottom"
            renderMedia={(props) => <img {...props} alt={props.alt ?? ''} src="/custom.jpg" />}
          />
        </Card>,
      );

      const img = screen.getByRole('img', { name: 'Custom image' });

      expect(img).toHaveClass('object-contain', 'group-hover/card:scale-110');
      expect(img.parentElement).toHaveAttribute('data-position', 'bottom');
      expect(img.parentElement).toHaveStyle({ aspectRatio: '4/3' });
    });

    it('applies blurred, hoverable, radius, and shadow modifiers', () => {
      render(
        <Card isBlurred isHoverable data-testid="card" radius="2xl" shadow="xl">
          <CardBody>Glass</CardBody>
        </Card>,
      );

      expect(screen.getByTestId('card')).toHaveClass(
        'ideasui-card--blurred',
        'ideasui-card--hoverable',
        'rounded-2xl',
        'shadow-xl',
      );
    });
  });

  describe('Interactive Modes & Refs', () => {
    it('supports pressable card click and Enter/Space activation', async () => {
      const user = userEvent.setup();
      const onPress = vi.fn();

      render(
        <Card isPressable onPress={onPress}>
          <CardBody>
            <CardTitle>Select plan</CardTitle>
          </CardBody>
        </Card>,
      );

      const card = screen.getByRole('button');

      await user.click(card);
      await user.keyboard('{Enter}');
      await user.keyboard(' ');

      expect(onPress).toHaveBeenCalledTimes(3);
    });

    it('renders linkable card as anchor with merged security rel tokens', () => {
      render(
        <Card isLinkable href="https://example.com" rel="sponsored" target="_blank">
          <CardBody>
            <CardTitle>External article</CardTitle>
          </CardBody>
        </Card>,
      );

      const link = screen.getByRole('link');

      expect(link).toHaveAttribute('href', 'https://example.com');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'sponsored noopener noreferrer');
    });

    it('suppresses interaction and sets aria-disabled when disabled', async () => {
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      const onPress = vi.fn();

      render(
        <Card isDisabled isPressable onPress={onPress}>
          <CardBody>Disabled</CardBody>
        </Card>,
      );

      const card = screen.getByRole('button');

      expect(card).toHaveAttribute('aria-disabled', 'true');
      expect(card).toHaveAttribute('data-disabled', 'true');
      expect(card).toHaveAttribute('tabindex', '-1');

      await user.click(card);
      expect(onPress).not.toHaveBeenCalled();
    });

    it('forwards ref to the root element', () => {
      const reference = createRef<HTMLElement>();

      render(
        <Card ref={reference}>
          <CardBody>Body</CardBody>
        </Card>,
      );

      expect(reference.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe('Accessibility', () => {
    it('static card has zero a11y violations', async () => {
      const { container } = render(
        <Card>
          <CardBody>
            <CardTitle>Title</CardTitle>
            <CardDescription>Description</CardDescription>
          </CardBody>
        </Card>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('pressable card has zero a11y violations', async () => {
      const { container } = render(
        <Card isPressable onPress={() => {}}>
          <CardBody>
            <CardTitle>Press me</CardTitle>
          </CardBody>
        </Card>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('linkable card has zero a11y violations', async () => {
      const { container } = render(
        <Card isLinkable href="/product/1">
          <CardBody>
            <CardTitle>Product</CardTitle>
          </CardBody>
        </Card>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('disabled card has zero a11y violations', async () => {
      const { container } = render(
        <Card isDisabled>
          <CardBody>
            <CardTitle>Disabled</CardTitle>
          </CardBody>
        </Card>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('card with media has zero a11y violations', async () => {
      const { container } = render(
        <Card>
          <CardMedia alt="Product photo" aspectRatio="16/9" src="/img.jpg" />
          <CardBody>
            <CardTitle>Product</CardTitle>
          </CardBody>
        </Card>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
