'use client';

import { ShieldCheck, Sparkles } from 'lucide-react';
import { Alert } from '@ideasui/react';

export function CustomIcon() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <Alert
        className="shadow-xs"
        description="Generate accessible OKLCH color scales directly from your brand hex in seconds."
        icon={<Sparkles aria-hidden="true" />}
        status="info"
        title="Introducing Theme Studio"
        variant="bordered"
      />
      <Alert
        description="End-to-end encryption and SOC 2 Type II compliance are enabled for this org."
        icon={<ShieldCheck aria-hidden="true" />}
        status="success"
        title="Workspace secured"
        variant="accent"
      />
      <Alert
        hideIcon
        description="Use hideIcon when you prefer clean, text-first editorial callouts."
        status="default"
        title="Minimal notice without icon"
        variant="subtle"
      />
    </div>
  );
}
