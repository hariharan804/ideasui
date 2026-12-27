'use client';

import type { JSX } from 'react';

import { useId } from 'react';

export function TextCircleIndicator({ circleText }: { readonly circleText: string }): JSX.Element {
  const pathId = useId();

  return (
    <svg
      aria-hidden="true"
      className="ideasui-spinner__text-circle"
      fill="none"
      viewBox="0 0 100 100"
    >
      <defs>
        <path d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" id={pathId} />
      </defs>
      <text className="ideasui-spinner__text-circle-label">
        <textPath href={`#${pathId}`} lengthAdjust="spacing" startOffset="0%" textLength="230">
          {circleText}
        </textPath>
      </text>
    </svg>
  );
}
