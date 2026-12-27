'use client';

import type {
  SpinnerBackdrop,
  SpinnerProps,
  SpinnerThickness,
  SpinnerVisualVariant,
} from './spinner.types';
import type { CSSProperties, JSX } from 'react';

import { forwardRef, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { spinner as spinnerRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { renderIndicator } from './spinner-indicators';
import { IdeasUILogoMark } from './spinner-logo-mark';

const STROKE_WIDTH_MAP: Record<SpinnerThickness, number> = {
  thin: 2,
  normal: 3,
  thick: 4,
};

function useDelayedVisibility(isSpinning: boolean, delay: number): boolean {
  const [delayedReady, setDelayedReady] = useState(false);

  useEffect(() => {
    if (!isSpinning || delay <= 0) {
      return;
    }

    const timer = globalThis.setTimeout(() => {
      setDelayedReady(true);
    }, delay);

    return () => {
      globalThis.clearTimeout(timer);
      setDelayedReady(false);
    };
  }, [isSpinning, delay]);

  if (!isSpinning) {
    return false;
  }

  return delay <= 0 || delayedReady;
}

function isRenderable(value: unknown): boolean {
  return value !== undefined && value !== null && value !== false;
}

function renderSpinnerText(options: {
  readonly label?: SpinnerProps['label'];
  readonly description?: SpinnerProps['description'];
  readonly ariaLabel: string;
  readonly styles: ReturnType<typeof spinnerRecipe>;
  readonly classNames?: SpinnerProps['classNames'];
}): JSX.Element {
  const { label, description, ariaLabel, styles, classNames } = options;
  const hasLabel = isRenderable(label);
  const hasDescription = isRenderable(description);

  if (!hasLabel && !hasDescription) {
    return (
      <span className="sr-only" data-slot="spinner-sr-only">
        {ariaLabel}
      </span>
    );
  }

  return (
    <span className={cn(styles.text(), classNames?.text)} data-slot="spinner-text">
      {hasLabel ? (
        <span className={cn(styles.label(), classNames?.label)} data-slot="spinner-label">
          {label}
        </span>
      ) : null}
      {hasDescription ? (
        <span
          className={cn(styles.description(), classNames?.description)}
          data-slot="spinner-description"
        >
          {description}
        </span>
      ) : null}
    </span>
  );
}

function resolveSpinnerSpeed(speed: SpinnerProps['speed']): 'slow' | 'normal' | 'fast' {
  return typeof speed === 'string' ? speed : 'normal';
}

function resolveIndicatorStyle(speed: SpinnerProps['speed']): CSSProperties | undefined {
  if (typeof speed !== 'number') {
    return undefined;
  }

  return { '--ideasui-spinner-duration': `${Math.max(100, speed)}ms` } as CSSProperties;
}

function resolveSpinnerVisualVariant(
  visualVariant: SpinnerVisualVariant | undefined,
  overlay: boolean | undefined,
  fullScreen: boolean | undefined,
  hasChildren: boolean,
): SpinnerVisualVariant {
  if (visualVariant !== undefined) {
    return visualVariant;
  }

  if (fullScreen) {
    return 'overlay';
  }

  if (overlay || hasChildren) {
    return 'full';
  }

  return 'inline';
}

function resolveSpinnerBackdrop(
  backdrop: SpinnerBackdrop | undefined,
  backdropBlur: boolean | undefined,
): SpinnerBackdrop {
  if (backdrop !== undefined) {
    return backdrop;
  }

  return backdropBlur === false ? 'opaque' : 'blur';
}

function renderBackdropOverlay(options: {
  readonly className: string;
  readonly resolvedBackdrop: SpinnerBackdrop;
  readonly resolvedVisualVariant: SpinnerVisualVariant;
  readonly isWindowOverlay: boolean;
  readonly spinnerNode: JSX.Element;
}): JSX.Element {
  const { className, resolvedBackdrop, resolvedVisualVariant, isWindowOverlay, spinnerNode } =
    options;
  const overlayElement = (
    <div
      className={className}
      data-backdrop={resolvedBackdrop}
      data-slot="spinner-overlay"
      data-visual-variant={resolvedVisualVariant}
    >
      {spinnerNode}
    </div>
  );

  return isWindowOverlay && typeof document !== 'undefined'
    ? createPortal(overlayElement, document.body)
    : overlayElement;
}

function renderLogoOverlay(
  logo: SpinnerProps['logo'],
  variant: SpinnerProps['variant'],
): JSX.Element | null {
  if (variant === 'logo') {
    return null;
  }

  const content = logo ?? (variant === 'logo-ring' ? <IdeasUILogoMark /> : null);

  if (!content) {
    return null;
  }

  return (
    <span aria-hidden="true" className="ideasui-spinner__logo" data-slot="spinner-logo">
      {content}
    </span>
  );
}

/**
 * Spinner communicates an indeterminate loading or pending state using OKLCH semantic tokens.
 * Supports 25 visual variants, `visualVariant` (`inline`, `full`, `overlay`), `backdrop`
 * (`blur`, `solid`, `opaque`, `transparent`), anti-flicker `delay`, `isSpinning`, `description`,
 * `thickness`, and wrapping content with `aria-busy`.
 */
export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  (props, reference): JSX.Element | null => {
    const {
      variant = 'circular',
      size,
      thickness = 'normal',
      color,
      speed,
      label,
      logo,
      circleText,
      description,
      labelPlacement,
      isSpinning = true,
      delay = 0,
      visualVariant,
      backdrop,
      overlay,
      fullScreen,
      backdropBlur,
      children,
      'aria-label': ariaLabel = 'Loading',
      'aria-live': ariaLive = 'polite',
      classNames,
      className,
      style,
      ...rest
    } = props;

    const isVisible = useDelayedVisibility(isSpinning, delay);
    const hasChildren = children !== undefined;
    const resolvedVisualVariant = resolveSpinnerVisualVariant(
      visualVariant,
      overlay,
      fullScreen,
      hasChildren,
    );
    const resolvedBackdrop = resolveSpinnerBackdrop(backdrop, backdropBlur);
    const isWindowOverlay = resolvedVisualVariant === 'overlay';
    const isBackdropMode = resolvedVisualVariant === 'full' || isWindowOverlay;

    const styles = useMemo(
      () =>
        spinnerRecipe({
          size,
          color,
          labelPlacement,
          speed: resolveSpinnerSpeed(speed),
          thickness,
          visualVariant: resolvedVisualVariant,
          backdrop: resolvedBackdrop,
        }),
      [size, color, labelPlacement, speed, thickness, resolvedVisualVariant, resolvedBackdrop],
    );

    const indicatorStyle = resolveIndicatorStyle(speed);

    const spinnerNode = isVisible ? (
      <div
        {...rest}
        ref={hasChildren ? undefined : reference}
        aria-live={ariaLive}
        className={cn(styles.base(), classNames?.base, hasChildren ? undefined : className)}
        data-slot="spinner"
        data-variant={variant}
        role="status"
        style={hasChildren ? undefined : style}
      >
        <span
          className={cn(
            styles.indicator(),
            variant === 'loading-text' || variant === 'shimmer-text' ? 'h-auto w-auto' : undefined,
            classNames?.indicator,
          )}
          data-slot="spinner-track"
          style={indicatorStyle}
        >
          {renderIndicator({
            variant,
            strokeWidth: STROKE_WIDTH_MAP[thickness],
            logo,
            circleText,
          })}
          {renderLogoOverlay(logo, variant)}
        </span>
        {renderSpinnerText({ label, description, ariaLabel, styles, classNames })}
      </div>
    ) : null;

    if (hasChildren) {
      return (
        <div
          ref={reference}
          aria-busy={isVisible}
          className={cn(styles.wrapper(), classNames?.wrapper, className)}
          data-slot="spinner-wrapper"
          style={style}
        >
          {children}
          {spinnerNode ? (
            <div className={cn(styles.overlay(), classNames?.overlay)} data-slot="spinner-overlay">
              {spinnerNode}
            </div>
          ) : null}
        </div>
      );
    }

    if (isBackdropMode && spinnerNode) {
      return renderBackdropOverlay({
        className: cn(styles.overlay(), classNames?.overlay),
        resolvedBackdrop,
        resolvedVisualVariant,
        isWindowOverlay,
        spinnerNode,
      });
    }

    return isBackdropMode ? null : spinnerNode;
  },
);

Spinner.displayName = 'IdeasUI.Spinner';
