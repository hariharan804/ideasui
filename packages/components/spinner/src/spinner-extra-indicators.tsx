'use client';

import type { SpinnerVariant } from './spinner.types';
import type { JSX } from 'react';

const DIAMOND_PIXELS: ReadonlyArray<{ readonly x: number; readonly y: number }> = [
  { x: 10, y: 2 },
  { x: 14, y: 6 },
  { x: 18, y: 10 },
  { x: 14, y: 14 },
  { x: 10, y: 18 },
  { x: 6, y: 14 },
  { x: 2, y: 10 },
  { x: 6, y: 6 },
];

const SOUND_BARS: ReadonlyArray<{
  readonly x: number;
  readonly y: number;
  readonly height: number;
}> = [
  { x: 3, y: 8.5, height: 7 },
  { x: 7, y: 5.5, height: 13 },
  { x: 11, y: 2.5, height: 19 },
  { x: 15, y: 5.5, height: 13 },
  { x: 19, y: 8.5, height: 7 },
];

function renderGoogleLoader(variant: SpinnerVariant, strokeWidth: number): JSX.Element | null {
  switch (variant) {
    case 'material': {
      return (
        <svg
          aria-hidden="true"
          className="ideasui-spinner__material-svg"
          fill="none"
          viewBox="0 0 50 50"
        >
          <circle
            className="ideasui-spinner__material-circle"
            cx="25"
            cy="25"
            r="20"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={Math.max(3, strokeWidth * 1.3)}
          />
        </svg>
      );
    }

    case 'download': {
      return (
        <>
          <svg
            aria-hidden="true"
            className="ideasui-spinner__material-svg"
            fill="none"
            viewBox="0 0 50 50"
          >
            <circle
              cx="25"
              cy="25"
              opacity="0.16"
              r="21"
              stroke="currentColor"
              strokeWidth={Math.max(2.6, strokeWidth * 1.1)}
            />
            <circle
              className="ideasui-spinner__material-circle"
              cx="25"
              cy="25"
              r="21"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={Math.max(2.6, strokeWidth * 1.1)}
            />
          </svg>
          <span
            aria-hidden="true"
            className="absolute inset-[34%] rounded-[22%] bg-current opacity-85"
          />
        </>
      );
    }

    case 'cloud': {
      return (
        <svg aria-hidden="true" fill="none" height="100%" viewBox="0 0 24 24" width="100%">
          <path
            d="M6.5 18h11a4 4 0 0 0 .8-7.92A5.5 5.5 0 0 0 7.6 8.3 3.75 3.75 0 0 0 6.5 18Z"
            opacity="0.22"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={Math.max(1.6, strokeWidth * 0.6)}
          />
          <path
            className="ideasui-spinner__cloud-dash"
            d="M6.5 18h11a4 4 0 0 0 .8-7.92A5.5 5.5 0 0 0 7.6 8.3 3.75 3.75 0 0 0 6.5 18Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={Math.max(1.6, strokeWidth * 0.6)}
          />
        </svg>
      );
    }

    default: {
      return null;
    }
  }
}

export function renderExtraIndicator(
  variant: SpinnerVariant,
  strokeWidth: number,
): JSX.Element | null {
  switch (variant) {
    case 'triad-orbit': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="6.5" fill="currentColor" r="2.7" />
          <circle cx="7.2" cy="15.2" fill="currentColor" r="2.7" />
          <circle cx="16.8" cy="15.2" fill="currentColor" r="2.7" />
        </svg>
      );
    }

    case 'sound-wave': {
      return (
        <svg aria-hidden="true" fill="none" height="100%" viewBox="0 0 24 24" width="100%">
          {SOUND_BARS.map((bar) => (
            <rect
              key={bar.x}
              className="ideasui-spinner__sound-bar"
              fill="currentColor"
              height={bar.height}
              rx="1.25"
              width="2.5"
              x={bar.x}
              y={bar.y}
            />
          ))}
        </svg>
      );
    }

    case 'accordion-wave': {
      return (
        <span aria-hidden="true" className="ideasui-spinner__accordion-track">
          <span className="ideasui-spinner__accordion-sweep" />
        </span>
      );
    }

    case 'swirl': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          <path
            d="M4.5 14.5a8 8 0 0 0 11 5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={Math.max(1.8, strokeWidth * 0.7)}
          />
          <path
            d="M19.5 9.5a8 8 0 0 0-5.5-5.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={Math.max(1.8, strokeWidth * 0.7)}
          />
        </svg>
      );
    }

    case 'dash-arc': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          <circle
            cx="12"
            cy="12"
            r="9.5"
            stroke="currentColor"
            strokeDasharray="3.2 3.2 3.2 3.2 3.2 3.2 3.2 40"
            strokeLinecap="round"
            strokeWidth={Math.max(1.8, strokeWidth * 0.7)}
          />
        </svg>
      );
    }

    case 'chase-dots': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          <circle
            className="ideasui-spinner__chase-dot"
            cx="12"
            cy="3.2"
            fill="currentColor"
            r="1.9"
          />
          <circle
            className="ideasui-spinner__chase-dot"
            cx="16.4"
            cy="4.4"
            fill="currentColor"
            r="1.9"
            style={{ animationDelay: '-0.18s' }}
          />
          <circle
            className="ideasui-spinner__chase-dot"
            cx="19.6"
            cy="7.6"
            fill="currentColor"
            r="1.9"
            style={{ animationDelay: '-0.36s' }}
          />
        </svg>
      );
    }

    case 'diamond-pixel': {
      return (
        <svg aria-hidden="true" fill="none" height="100%" viewBox="0 0 24 24" width="100%">
          {DIAMOND_PIXELS.map((pixel, position) => (
            <rect
              key={`${pixel.x}-${pixel.y}`}
              className="ideasui-spinner__diamond-pixel"
              fill="currentColor"
              height="3.6"
              style={{ animationDelay: `${position * -0.1}s` }}
              width="3.6"
              x={pixel.x}
              y={pixel.y}
            />
          ))}
        </svg>
      );
    }

    default: {
      return renderGoogleLoader(variant, strokeWidth);
    }
  }
}
