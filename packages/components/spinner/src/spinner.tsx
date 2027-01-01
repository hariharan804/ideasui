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
  readonly classNames?: NonNullable<SpinnerProps['classNames']>;
  readonly slotProps?: NonNullable<SpinnerProps['slotProps']>;
}): JSX.Element {
  const { label, description, ariaLabel, styles, classNames, slotProps } = options;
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
    <span
      data-slot="spinner-text"
      {...slotProps?.text}
      className={cn(styles.text(), classNames?.text, slotProps?.text?.className)}
    >
      {hasLabel ? (
        <span
          data-slot="spinner-label"
          {...slotProps?.label}
          className={cn(styles.label(), classNames?.label, slotProps?.label?.className)}
        >
          {label}
        </span>
      ) : null}
      {hasDescription ? (
        <span
          data-slot="spinner-description"
          {...slotProps?.description}
          className={cn(
            styles.description(),
            classNames?.description,
            slotProps?.description?.className,
          )}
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
  readonly overlayProps?: NonNullable<SpinnerProps['slotProps']>['overlay'];
  readonly spinnerNode: JSX.Element;
}): JSX.Element {
  const {
    className,
    resolvedBackdrop,
    resolvedVisualVariant,
    isWindowOverlay,
    overlayProps,
    spinnerNode,
  } = options;
  const overlayElement = (
    <div
      data-backdrop={resolvedBackdrop}
      data-slot="spinner-overlay"
      data-visual-variant={resolvedVisualVariant}
      {...overlayProps}
      className={cn(className, overlayProps?.className)}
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

function mergeOptionalStyle(
  first?: CSSProperties,
  second?: CSSProperties,
): CSSProperties | undefined {
  if (!first && !second) {
    return undefined;
  }

  return { ...first, ...second };
}

function resolveIndicatorClass(
  styles: ReturnType<typeof spinnerRecipe>,
  variant: SpinnerProps['variant'],
  classNames: SpinnerProps['classNames'],
  slotProps: SpinnerProps['slotProps'],
): string {
  const textSizeOverride =
    variant === 'loading-text' || variant === 'shimmer-text' ? 'h-auto w-auto' : undefined;

  return cn(
    styles.indicator(),
    textSizeOverride,
    classNames?.indicator,
    slotProps?.indicator?.className,
  );
}

interface SpinnerStatusProps {
  readonly hasChildren: boolean;
  readonly rest: Record<string, unknown>;
  readonly ariaLive: SpinnerProps['aria-live'];
  readonly ariaLabel: string;
  readonly variant: NonNullable<SpinnerProps['variant']>;
  readonly thickness: NonNullable<SpinnerProps['thickness']>;
  readonly logo: SpinnerProps['logo'];
  readonly circleText: SpinnerProps['circleText'];
  readonly label: SpinnerProps['label'];
  readonly description: SpinnerProps['description'];
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly indicatorStyle?: CSSProperties;
  readonly styles: ReturnType<typeof spinnerRecipe>;
  readonly classNames?: NonNullable<SpinnerProps['classNames']>;
  readonly slotProps?: NonNullable<SpinnerProps['slotProps']>;
}

const SpinnerStatusNode = forwardRef<HTMLDivElement, SpinnerStatusProps>(
  (options, reference): JSX.Element => {
    const {
      hasChildren,
      rest,
      ariaLive,
      ariaLabel,
      variant,
      thickness,
      logo,
      circleText,
      label,
      description,
      className,
      style,
      indicatorStyle,
      styles,
      classNames,
      slotProps,
    } = options;

    return (
      <div
        {...rest}
        ref={reference}
        aria-live={ariaLive}
        className={cn(styles.base(), classNames?.base, hasChildren ? undefined : className)}
        data-slot="spinner"
        data-variant={variant}
        role="status"
        style={hasChildren ? undefined : style}
      >
        <span
          data-slot="spinner-track"
          {...slotProps?.indicator}
          className={resolveIndicatorClass(styles, variant, classNames, slotProps)}
          style={mergeOptionalStyle(slotProps?.indicator?.style, indicatorStyle)}
        >
          {renderIndicator({
            variant,
            strokeWidth: STROKE_WIDTH_MAP[thickness],
            logo,
            circleText,
          })}
          {renderLogoOverlay(logo, variant)}
        </span>
        {renderSpinnerText({ label, description, ariaLabel, styles, classNames, slotProps })}
      </div>
    );
  },
);

SpinnerStatusNode.displayName = 'IdeasUI.SpinnerStatusNode';

function resolveSpinnerSlotClasses(
  styles: ReturnType<typeof spinnerRecipe>,
  classNames?: NonNullable<SpinnerProps['classNames']>,
  slotProps?: NonNullable<SpinnerProps['slotProps']>,
  className?: string,
): { wrapperClass: string; overlayClass: string } {
  return {
    wrapperClass: cn(
      styles.wrapper(),
      classNames?.wrapper,
      slotProps?.wrapper?.className,
      className,
    ),
    overlayClass: cn(styles.overlay(), classNames?.overlay, slotProps?.overlay?.className),
  };
}

/**
 * Spinner communicates an indeterminate loading or pending state using OKLCH semantic tokens.
 * Supports 42 visual variants, `visualVariant` (`inline`, `full`, `overlay`), `backdrop`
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
      slotProps,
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
      <SpinnerStatusNode
        ref={hasChildren ? undefined : reference}
        ariaLabel={ariaLabel}
        ariaLive={ariaLive}
        circleText={circleText}
        className={className}
        classNames={classNames}
        description={description}
        hasChildren={hasChildren}
        indicatorStyle={indicatorStyle}
        label={label}
        logo={logo}
        rest={rest}
        slotProps={slotProps}
        style={style}
        styles={styles}
        thickness={thickness}
        variant={variant}
      />
    ) : null;

    if (hasChildren) {
      const { wrapperClass, overlayClass } = resolveSpinnerSlotClasses(
        styles,
        classNames,
        slotProps,
        className,
      );

      return (
        <div
          ref={reference}
          aria-busy={isVisible}
          data-slot="spinner-wrapper"
          {...slotProps?.wrapper}
          className={wrapperClass}
          style={mergeOptionalStyle(slotProps?.wrapper?.style, style)}
        >
          {children}
          {spinnerNode ? (
            <div data-slot="spinner-overlay" {...slotProps?.overlay} className={overlayClass}>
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
        overlayProps: slotProps?.overlay,
        spinnerNode,
      });
    }

    return isBackdropMode ? null : spinnerNode;
  },
);

Spinner.displayName = 'IdeasUI.Spinner';
