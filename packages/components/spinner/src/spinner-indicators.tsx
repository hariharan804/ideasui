'use client';

import type { SpinnerVariant } from './spinner.types';
import type { JSX, ReactNode } from 'react';

import { renderClassicLoader, renderGeometricLoader } from './spinner-classic-indicators';
import { renderExtraIndicator } from './spinner-extra-indicators';
import { IdeasUILogoMark } from './spinner-logo-mark';
import { TextCircleIndicator } from './spinner-text-circle';

export interface RenderIndicatorOptions {
  readonly variant: SpinnerVariant;
  readonly strokeWidth: number;
  readonly logo?: ReactNode;
  readonly circleText?: string;
}

const DEFAULT_CIRCLE_TEXT = 'LOADING • LOADING • LOADING • ';
const THREE_KEYS = ['a', 'b', 'c'] as const;
const FIVE_KEYS = ['a', 'b', 'c', 'd', 'e'] as const;
const NINE_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

function renderCells(
  wrapperClass: string,
  itemClass: string,
  keys: readonly string[],
): JSX.Element {
  return (
    <span aria-hidden="true" className={wrapperClass}>
      {keys.map((cellKey) => (
        <span key={cellKey} className={itemClass} />
      ))}
    </span>
  );
}

function renderAiIndicator(variant: SpinnerVariant, strokeWidth: number): JSX.Element | null {
  switch (variant) {
    case 'sparkle': {
      return (
        <span aria-hidden="true" className="ideasui-spinner__sparkle">
          <svg className="ideasui-spinner__sparkle-main" fill="currentColor" viewBox="0 0 24 24">
            <path d="M11 2.5 13.1 9 19.5 11.1 13.1 13.2 11 19.7 8.9 13.2 2.5 11.1 8.9 9 11 2.5Z" />
          </svg>
          <svg
            className="ideasui-spinner__sparkle-sub"
            fill="currentColor"
            opacity="0.7"
            viewBox="0 0 24 24"
          >
            <path d="M12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5 12 2Z" />
          </svg>
        </span>
      );
    }

    case 'aurora': {
      return <span aria-hidden="true" className="ideasui-spinner__aurora" />;
    }

    case 'neural': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__neural" fill="none" viewBox="0 0 24 24">
          <path
            d="M12 5 5.5 17.5M12 5l6.5 12.5M5.5 17.5h13"
            opacity="0.3"
            stroke="currentColor"
            strokeWidth={Math.max(1.25, strokeWidth * 0.5)}
          />
          <circle
            className="ideasui-spinner__neural-node"
            cx="12"
            cy="5"
            fill="currentColor"
            r="2.6"
          />
          <circle
            className="ideasui-spinner__neural-node"
            cx="5.5"
            cy="17.5"
            fill="currentColor"
            r="2.6"
          />
          <circle
            className="ideasui-spinner__neural-node"
            cx="18.5"
            cy="17.5"
            fill="currentColor"
            r="2.6"
          />
        </svg>
      );
    }

    case 'typing': {
      return renderCells('ideasui-spinner__typing', 'ideasui-spinner__typing-dot', THREE_KEYS);
    }

    default: {
      return null;
    }
  }
}

function renderBrandOrTextLoader(options: RenderIndicatorOptions): JSX.Element | null {
  const { variant, strokeWidth, logo, circleText = DEFAULT_CIRCLE_TEXT } = options;

  switch (variant) {
    case 'text-circle': {
      return <TextCircleIndicator circleText={circleText} />;
    }

    case 'loading-text': {
      return (
        <span aria-hidden="true" className="ideasui-spinner__loading-text">
          {circleText === DEFAULT_CIRCLE_TEXT ? 'Loading...' : circleText}
        </span>
      );
    }

    case 'shimmer-text': {
      return (
        <span aria-hidden="true" className="ideasui-spinner__shimmer-text">
          {circleText === DEFAULT_CIRCLE_TEXT ? 'Shimmer' : circleText}
        </span>
      );
    }

    case 'comet': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          <circle cx="15.2" cy="3.1" fill="currentColor" opacity="0.35" r="0.7" />
          <circle cx="18.1" cy="4.6" fill="currentColor" opacity="0.5" r="1.05" />
          <circle cx="20.1" cy="7.2" fill="currentColor" opacity="0.68" r="1.4" />
          <circle cx="20.9" cy="10.4" fill="currentColor" opacity="0.85" r="1.8" />
          <circle cx="20.4" cy="13.9" fill="currentColor" r="2.2" />
        </svg>
      );
    }

    case 'infinity': {
      return (
        <svg aria-hidden="true" fill="none" height="100%" viewBox="0 0 36 20" width="100%">
          <path
            d="M10.5 15c-3 0-5.5-2.2-5.5-5s2.5-5 5.5-5c4.5 0 7.5 10 15 10 3 0 5.5-2.2 5.5-5s-2.5-5-5.5-5c-7.5 0-10.5 10-15 10Z"
            opacity="0.18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={Math.max(2, strokeWidth * 0.8)}
          />
          <path
            className="ideasui-spinner__infinity-dash"
            d="M10.5 15c-3 0-5.5-2.2-5.5-5s2.5-5 5.5-5c4.5 0 7.5 10 15 10 3 0 5.5-2.2 5.5-5s-2.5-5-5.5-5c-7.5 0-10.5 10-15 10Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={Math.max(2, strokeWidth * 0.8)}
          />
        </svg>
      );
    }

    case 'logo-ring': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 64 64">
          <circle cx="32" cy="32" opacity="0.18" r="29" stroke="currentColor" strokeWidth="1.5" />
          <circle
            cx="32"
            cy="32"
            r="29"
            stroke="currentColor"
            strokeDasharray="130 53"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      );
    }

    case 'logo': {
      return (
        <span aria-hidden="true" className="ideasui-spinner__logo-solo">
          {logo ?? <IdeasUILogoMark />}
        </span>
      );
    }

    default: {
      return null;
    }
  }
}

export function renderIndicator(options: RenderIndicatorOptions): JSX.Element {
  const { variant, strokeWidth } = options;

  switch (variant) {
    case 'ring': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          <circle
            cx="12"
            cy="12"
            opacity="0.22"
            r="9.5"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <path
            d="M21.5 12a9.5 9.5 0 0 0-9.5-9.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={strokeWidth}
          />
        </svg>
      );
    }

    case 'dual-ring': {
      return (
        <>
          <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
            <path
              d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5M12 21.5A9.5 9.5 0 0 1 2.5 12"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={strokeWidth}
            />
          </svg>
          <svg
            aria-hidden="true"
            className="ideasui-spinner__svg-reverse"
            fill="none"
            opacity="0.55"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 6.5a5.5 5.5 0 0 0-5.5 5.5M12 17.5a5.5 5.5 0 0 0 5.5-5.5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={strokeWidth}
            />
          </svg>
        </>
      );
    }

    case 'dashed': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          <circle
            cx="12"
            cy="12"
            r="9.5"
            stroke="currentColor"
            strokeDasharray="4 4.5"
            strokeLinecap="round"
            strokeWidth={strokeWidth}
          />
        </svg>
      );
    }

    case 'orbit': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          <circle
            cx="12"
            cy="12"
            opacity="0.2"
            r="9.5"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <circle cx="12" cy="2.5" fill="currentColor" r={Math.max(2, strokeWidth - 0.5)} />
        </svg>
      );
    }

    case 'gradient': {
      return <span aria-hidden="true" className="ideasui-spinner__gradient" />;
    }

    case 'pulse': {
      return renderCells('ideasui-spinner__pulse', 'ideasui-spinner__pulse-ring', ['a', 'b']);
    }

    case 'dots': {
      return renderCells('ideasui-spinner__dots', 'ideasui-spinner__dot', THREE_KEYS);
    }

    case 'bounce': {
      return renderCells('ideasui-spinner__dots', 'ideasui-spinner__bounce-dot', THREE_KEYS);
    }

    case 'bars': {
      return renderCells('ideasui-spinner__bars', 'ideasui-spinner__bar', THREE_KEYS);
    }

    case 'wave': {
      return renderCells('ideasui-spinner__wave', 'ideasui-spinner__wave-bar', FIVE_KEYS);
    }

    case 'grid': {
      return renderCells('ideasui-spinner__grid', 'ideasui-spinner__grid-cell', NINE_KEYS);
    }

    case 'square': {
      return <span aria-hidden="true" className="ideasui-spinner__square" />;
    }

    default: {
      return (
        renderClassicLoader(variant, strokeWidth) ??
        renderGeometricLoader(variant, strokeWidth) ??
        renderAiIndicator(variant, strokeWidth) ??
        renderExtraIndicator(variant, strokeWidth) ??
        renderBrandOrTextLoader(options) ?? (
          <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
            <circle
              cx="12"
              cy="12"
              r="9.5"
              stroke="currentColor"
              strokeDasharray="44 16"
              strokeLinecap="round"
              strokeWidth={strokeWidth}
            />
          </svg>
        )
      );
    }
  }
}
