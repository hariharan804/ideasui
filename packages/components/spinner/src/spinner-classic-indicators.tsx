'use client';

import type { SpinnerVariant } from './spinner.types';
import type { JSX } from 'react';

const FADE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

export function renderClassicLoader(
  variant: SpinnerVariant,
  strokeWidth: number,
): JSX.Element | null {
  switch (variant) {
    case 'fade': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__svg" fill="none" viewBox="0 0 24 24">
          {FADE_ANGLES.map((angle, position) => (
            <line
              key={angle}
              className="ideasui-spinner__fade-spoke"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={Math.max(1.8, strokeWidth * 0.75)}
              style={{ animationDelay: `${position * -0.1}s` }}
              transform={`rotate(${angle} 12 12)`}
              x1="12"
              x2="12"
              y1="3"
              y2="7"
            />
          ))}
        </svg>
      );
    }

    case 'clock': {
      return (
        <svg aria-hidden="true" fill="none" height="100%" viewBox="0 0 24 24" width="100%">
          <circle
            cx="12"
            cy="12"
            opacity="0.35"
            r="9.5"
            stroke="currentColor"
            strokeWidth={Math.max(1.5, strokeWidth * 0.6)}
          />
          <line
            className="ideasui-spinner__clock-hand"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={Math.max(1.5, strokeWidth * 0.6)}
            x1="12"
            x2="12"
            y1="12"
            y2="5.5"
          />
          <line
            className="ideasui-spinner__clock-hand-slow"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={Math.max(1.5, strokeWidth * 0.6)}
            x1="12"
            x2="16"
            y1="12"
            y2="12"
          />
        </svg>
      );
    }

    case 'hourglass': {
      return (
        <svg
          aria-hidden="true"
          className="ideasui-spinner__hourglass"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M6 3h12M6 21h12M7.5 3v4.5L12 12l4.5-4.5V3M7.5 21v-4.5L12 12l4.5 4.5V21"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={Math.max(1.5, strokeWidth * 0.65)}
          />
        </svg>
      );
    }

    case 'heartbeat': {
      return (
        <svg aria-hidden="true" fill="none" height="100%" viewBox="0 0 24 24" width="100%">
          <path
            className="ideasui-spinner__heartbeat-line"
            d="M2 12h4l2.2-6 3.2 12 2.4-7 1.8 1H22"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={Math.max(1.6, strokeWidth * 0.65)}
          />
        </svg>
      );
    }

    default: {
      return null;
    }
  }
}

export function renderGeometricLoader(
  variant: SpinnerVariant,
  strokeWidth: number,
): JSX.Element | null {
  switch (variant) {
    case 'cradle': {
      return (
        <svg
          aria-hidden="true"
          fill="none"
          height="100%"
          overflow="visible"
          viewBox="-4 0 32 24"
          width="100%"
        >
          <line
            opacity="0.4"
            stroke="currentColor"
            strokeWidth="1.5"
            x1="3"
            x2="21"
            y1="4"
            y2="4"
          />
          <g className="ideasui-spinner__cradle-arm ideasui-spinner__cradle-left">
            <line stroke="currentColor" strokeWidth="1.2" x1="6" x2="6" y1="4" y2="17" />
            <circle cx="6" cy="17.5" fill="currentColor" r="2.2" />
          </g>
          <line stroke="currentColor" strokeWidth="1.2" x1="12" x2="12" y1="4" y2="17" />
          <circle cx="12" cy="17.5" fill="currentColor" r="2.2" />
          <g className="ideasui-spinner__cradle-arm ideasui-spinner__cradle-right">
            <line stroke="currentColor" strokeWidth="1.2" x1="18" x2="18" y1="4" y2="17" />
            <circle cx="18" cy="17.5" fill="currentColor" r="2.2" />
          </g>
        </svg>
      );
    }

    case 'bar': {
      return (
        <span aria-hidden="true" className="ideasui-spinner__bar-track">
          <span className="ideasui-spinner__bar-fill" />
        </span>
      );
    }

    case 'climbing-box': {
      return (
        <svg aria-hidden="true" fill="none" height="100%" viewBox="0 0 24 24" width="100%">
          <g transform="rotate(-45 12 12)">
            <line
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth={Math.max(1.5, strokeWidth * 0.6)}
              x1="2"
              x2="22"
              y1="14"
              y2="14"
            />
            <rect
              className="ideasui-spinner__climb-box"
              fill="none"
              height="4.4"
              rx="0.6"
              stroke="currentColor"
              strokeWidth="1.6"
              width="4.4"
              x="9.8"
              y="7.9"
            />
          </g>
        </svg>
      );
    }

    case 'hash': {
      return (
        <svg aria-hidden="true" className="ideasui-spinner__hash" fill="none" viewBox="0 0 24 24">
          <line
            className="ideasui-spinner__hash-v"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.8"
            x1="9"
            x2="9"
            y1="5"
            y2="19"
          />
          <line
            className="ideasui-spinner__hash-v-alt"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.8"
            x1="15"
            x2="15"
            y1="5"
            y2="19"
          />
          <line
            className="ideasui-spinner__hash-h"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.8"
            x1="5"
            x2="19"
            y1="9"
            y2="9"
          />
          <line
            className="ideasui-spinner__hash-h-alt"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.8"
            x1="5"
            x2="19"
            y1="15"
            y2="15"
          />
        </svg>
      );
    }

    default: {
      return null;
    }
  }
}
