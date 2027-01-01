/* eslint-disable testing-library/no-node-access */
import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { expectAccessible } from '@ideasui/utils/test';

import { Skeleton, SkeletonAvatar, SkeletonButton, SkeletonText } from '../src';

describe('Skeleton Component Suite', () => {
  describe('Anatomy, Display Names & Compound API', () => {
    it('sets correct displayNames and compound dot-notation references', () => {
      expect(Skeleton.displayName).toBe('IdeasUI.Skeleton');
      expect(SkeletonText.displayName).toBe('IdeasUI.SkeletonText');
      expect(SkeletonAvatar.displayName).toBe('IdeasUI.SkeletonAvatar');
      expect(SkeletonButton.displayName).toBe('IdeasUI.SkeletonButton');
      expect(Skeleton.Text).toBe(SkeletonText);
      expect(Skeleton.Avatar).toBe(SkeletonAvatar);
      expect(Skeleton.Button).toBe(SkeletonButton);
    });

    it('renders base Skeleton with aria-hidden="true" and data-slot="skeleton"', () => {
      render(<Skeleton data-testid="skel" h="6" radius="lg" w="48" />);

      const element = screen.getByTestId('skel');

      expect(element).toHaveAttribute('data-slot', 'skeleton');
      expect(element).toHaveAttribute('aria-hidden', 'true');
      expect(element).toHaveClass(
        'ideasui-skeleton',
        'ideasui-skeleton--shimmer',
        'ideasui-skeleton--normal',
        'ideasui-skeleton--default',
        'rounded-lg',
        'w-48',
        'h-6',
      );
    });

    it('supports CSS length and percentage values for w and h', () => {
      render(<Skeleton data-testid="skel" h="48px" w="40%" />);

      expect(screen.getByTestId('skel')).toHaveStyle({ width: '40%', height: '48px' });
    });

    it('forwards refs cleanly across all sub-components', () => {
      const baseRef = createRef<HTMLDivElement>();
      const textRef = createRef<HTMLDivElement>();
      const avatarRef = createRef<HTMLDivElement>();
      const buttonRef = createRef<HTMLDivElement>();

      render(
        <>
          <Skeleton ref={baseRef} />
          <SkeletonText ref={textRef} />
          <SkeletonAvatar ref={avatarRef} />
          <SkeletonButton ref={buttonRef} />
        </>,
      );

      expect(baseRef.current).toBeInstanceOf(HTMLDivElement);
      expect(textRef.current).toBeInstanceOf(HTMLDivElement);
      expect(avatarRef.current).toBeInstanceOf(HTMLDivElement);
      expect(buttonRef.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe('Variants, Speed, Color & Radius', () => {
    it.each(['shimmer', 'pulse', 'none'] as const)('applies animation="%s"', (animation) => {
      render(<Skeleton animation={animation} data-testid="skel" />);

      expect(screen.getByTestId('skel')).toHaveClass(`ideasui-skeleton--${animation}`);
    });

    it.each(['slow', 'normal', 'fast'] as const)('applies speed="%s"', (speed) => {
      render(<Skeleton data-testid="skel" speed={speed} />);

      expect(screen.getByTestId('skel')).toHaveClass(`ideasui-skeleton--${speed}`);
    });

    it.each([
      ['default', 'bg-surface-muted'],
      ['primary', 'bg-primary-subtle'],
      ['neutral', 'bg-neutral-subtle'],
    ] as const)('applies color="%s"', (color, twClass) => {
      render(<Skeleton color={color} data-testid="skel" />);

      expect(screen.getByTestId('skel')).toHaveClass(`ideasui-skeleton--${color}`, twClass);
    });

    it.each(['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const)(
      'applies radius="%s"',
      (radius) => {
        render(<Skeleton data-testid="skel" radius={radius} />);

        expect(screen.getByTestId('skel')).toHaveClass(`rounded-${radius}`);
      },
    );
  });

  describe('isLoaded Transitions', () => {
    it('renders children with fade-in class when isLoaded is true', () => {
      render(
        <Skeleton isLoaded>
          <span>Loaded content</span>
        </Skeleton>,
      );

      const content = screen.getByText('Loaded content');

      expect(content).toBeInTheDocument();
      expect(content.parentElement).toHaveAttribute('data-loaded', 'true');
      expect(content.parentElement).toHaveClass('ideasui-skeleton-loaded-content');
    });

    it('fades skeleton out when isLoaded is true without children', () => {
      render(<Skeleton isLoaded data-testid="skel" />);

      expect(screen.getByTestId('skel')).toHaveClass('ideasui-skeleton--loaded', 'opacity-0');
    });
  });

  describe('Compound Sub-Components', () => {
    it('renders SkeletonText with configurable lines and lastLineWidth', () => {
      render(<SkeletonText data-testid="text" lastLineWidth="40%" lines={4} />);

      const wrapper = screen.getByTestId('text');
      const lines = wrapper.querySelectorAll('[data-slot="skeleton-text-line"]');

      expect(wrapper).toHaveAttribute('data-slot', 'skeleton-text');
      expect(lines).toHaveLength(4);
      expect(lines.item(3)).toHaveStyle({ width: '40%' });
    });

    it('renders SkeletonAvatar with optional label', () => {
      render(<SkeletonAvatar hasLabel data-testid="avatar" size="lg" />);

      const wrapper = screen.getByTestId('avatar');

      expect(wrapper.querySelector('[data-slot="skeleton-avatar-circle"]')).toHaveClass(
        'w-12',
        'h-12',
        'rounded-full',
      );
      expect(wrapper.querySelector('[data-slot="skeleton-avatar-label"]')).toHaveClass(
        'w-28',
        'h-3',
      );
    });

    it('renders SkeletonButton with size and full width', () => {
      render(<SkeletonButton data-testid="btn" size="lg" width="full" />);

      expect(screen.getByTestId('btn')).toHaveClass('w-full', 'h-11', 'rounded-lg');
    });
  });

  describe('Accessibility', () => {
    it('Skeleton has zero a11y violations', async () => {
      const { container } = render(
        <div aria-busy="true" aria-label="Loading content" role="status">
          <Skeleton h="6" w="full" />
        </div>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('SkeletonText has zero a11y violations', async () => {
      const { container } = render(
        <div aria-busy="true" aria-label="Loading article" role="status">
          <SkeletonText lines={4} />
        </div>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('SkeletonAvatar has zero a11y violations', async () => {
      const { container } = render(
        <div aria-busy="true" aria-label="Loading profile" role="status">
          <SkeletonAvatar hasLabel size="md" />
        </div>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('SkeletonButton has zero a11y violations', async () => {
      const { container } = render(
        <div aria-busy="true" aria-label="Loading actions" role="status">
          <SkeletonButton size="md" />
        </div>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('loaded Skeleton renders children with zero a11y violations', async () => {
      const { container } = render(
        <Skeleton isLoaded h="6" w="48">
          <span>Real content</span>
        </Skeleton>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
