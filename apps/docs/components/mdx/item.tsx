/* eslint-disable no-restricted-syntax */
import type { StatusChipStatus } from './status-chip';
import type { ComponentInfo } from '@/components-registry';

import Link from 'next/link';
import * as React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@ideasui/utils';

import { StatusChip } from './status-chip';
import { getDemo } from '@/showcase';
import { ComponentThumbnailPreview } from './thumbnail-previews';

interface ItemProperties extends React.HTMLAttributes<HTMLAnchorElement> {
  component: ComponentInfo;
  status?: StatusChipStatus;
  openInNewTab?: boolean;
}

export function Item({
  className,
  component,
  openInNewTab = false,
  status,
  ...properties
}: Readonly<ItemProperties>) {
  const { href, title, name, description } = component;
  const demo = getDemo(`${name}-basic`) || getDemo(`${name}-default`) || getDemo(name);
  const DemoComponent = demo?.component;

  return (
    <Link
      aria-label={`View ${title} component documentation`}
      className={cn(
        'group bg-surface-subtle/85 border-border-base/70 hover:border-border-strong flex flex-col rounded-3xl border p-2 transition-colors select-none',
        className,
      )}
      href={href}
      target={openInNewTab ? '_blank' : undefined}
      {...properties}
    >
      {/* Floating Gallery-Mat Preview Well */}
      <div className="bg-background relative flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl p-4 shadow-[0_6px_20px_-12px_oklch(var(--ideasui-color-content-primary)/0.09)]">
        <div className="pointer-events-none relative z-10 flex w-full items-center justify-center">
          <ComponentThumbnailPreview DemoComponent={DemoComponent} name={name} title={title} />
        </div>
      </div>

      {/* Minimal Bottom Metadata Row */}
      <div className="flex flex-col gap-1 px-2.5 pt-3 pb-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <h3 className="text-content-primary group-hover:text-primary truncate text-[15px] font-semibold tracking-[-0.01em] transition-colors">
              {title}
            </h3>
            {!!status && <StatusChip status={status} />}
          </div>
          <ArrowRight
            aria-hidden="true"
            className="text-content-tertiary group-hover:text-primary size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </div>
        {description && (
          <p className="text-content-secondary line-clamp-1 text-[13px] leading-snug">
            {description}
          </p>
        )}
      </div>
    </Link>
  );
}

Item.displayName = 'IdeasUI.Item';
