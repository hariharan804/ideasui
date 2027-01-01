import type { ToastIcons, ToastType } from './toast.types';
import type { ReactElement, ReactNode } from 'react';

const iconProps = {
  'aria-hidden': true as const,
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  strokeWidth: 1.85,
  viewBox: '0 0 24 24',
};

const SUCCESS_ICON = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const INFO_ICON = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

const WARNING_ICON = (
  <svg {...iconProps}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

const ERROR_ICON = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" />
    <path d="m9 9 6 6" />
  </svg>
);

const LOADING_ICON = (
  <svg {...iconProps} className="ideasui-toast__spinner">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const CLOSE_ICON = (
  <svg {...iconProps}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const DEFAULT_ICON_MAP: Readonly<Record<ToastType, ReactElement | null>> = {
  default: null,
  success: SUCCESS_ICON,
  info: INFO_ICON,
  warning: WARNING_ICON,
  error: ERROR_ICON,
  loading: LOADING_ICON,
};

export function CloseIcon(): ReactElement {
  return CLOSE_ICON;
}

interface ToastIconSlotProps {
  readonly type: ToastType;
  readonly customIcon?: ReactNode;
  readonly toasterIcons?: ToastIcons;
  readonly className?: string;
}

export function ToastIconSlot({
  type,
  customIcon,
  toasterIcons,
  className,
}: Readonly<ToastIconSlotProps>): ReactElement | null {
  let node: ReactNode = null;

  if (customIcon !== undefined) {
    node = customIcon;
  } else if (type !== 'default') {
    node = toasterIcons?.[type] ?? DEFAULT_ICON_MAP[type];
  }

  if (node === null) {
    return null;
  }

  return (
    <span aria-hidden="true" className={className} data-slot="toast-icon">
      {node}
    </span>
  );
}
