import { cn } from '@ideasui/utils';

export type StatusChipStatus = 'new' | 'new-dot' | 'preview' | 'updated' | 'planned';

interface StatusChipProperties {
  readonly status: StatusChipStatus;
  readonly variant?: 'pill' | 'minimal';
  readonly className?: string;
}

const STATUS_LABELS: Partial<Record<StatusChipStatus, string>> = {
  new: 'New',
  updated: 'Updated',
  preview: 'Preview',
  planned: 'Planned',
};

const PILL_CLASSES: Partial<Record<StatusChipStatus, string>> = {
  new: 'bg-success-subtle text-success',
  updated: 'bg-warning-subtle text-warning',
  preview: 'bg-surface-muted text-content-secondary',
  planned: 'bg-info-subtle text-info',
};

export function StatusChip({ className, status, variant = 'pill' }: StatusChipProperties) {
  const label = STATUS_LABELS[status];

  if (!label) {
    return null;
  }

  if (variant === 'minimal') {
    return (
      <span
        className={cn(
          'text-content-muted text-[10px] leading-none font-medium tracking-wider uppercase select-none',
          className,
        )}
      >
        {label}
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex h-4 items-center rounded-full px-1.5 text-[9px] leading-none font-bold tracking-wider uppercase transition-all select-none',
        PILL_CLASSES[status],
        className,
      )}
    >
      {label}
    </span>
  );
}

export default StatusChip;
