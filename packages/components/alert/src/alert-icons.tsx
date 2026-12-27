import type { AlertStatus } from './alert.types';
import type { ReactElement } from 'react';

const iconProps = {
  'aria-hidden': true as const,
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  strokeWidth: 2,
  viewBox: '0 0 24 24',
};

const INFO_ICON = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

const SUCCESS_ICON = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const WARNING_ICON = (
  <svg {...iconProps}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

const DANGER_ICON = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </svg>
);

const CLOSE_ICON = (
  <svg {...iconProps}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const STATUS_ICON_MAP: Readonly<Record<AlertStatus, ReactElement>> = {
  default: INFO_ICON,
  info: INFO_ICON,
  success: SUCCESS_ICON,
  warning: WARNING_ICON,
  danger: DANGER_ICON,
};

export function DefaultCloseIcon(): ReactElement {
  return CLOSE_ICON;
}

export function StatusIcon({ status }: { readonly status: AlertStatus }): ReactElement {
  return STATUS_ICON_MAP[status];
}
