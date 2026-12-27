import type { ReactElement } from 'react';

const svgProps = {
  'aria-hidden': true as const,
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  strokeWidth: 2.5,
  viewBox: '0 0 24 24',
};

export const CHECK_ICON: ReactElement = (
  <svg {...svgProps}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const ERROR_ICON: ReactElement = (
  <svg {...svgProps}>
    <path d="M12 8v5" />
    <path d="M12 16h.01" />
  </svg>
);

export const SPINNER_ICON: ReactElement = (
  <svg {...svgProps} className="ideasui-stepper__spinner">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);
