'use client';

import type { ReactNode } from 'react';

import { Checkbox, InputField, Radio, Select, Switch, Textarea } from '@ideasui/react';
import { Mail } from 'lucide-react';

const renderInputField = (): ReactNode => (
  <div className="w-full max-w-[210px]">
    <InputField
      label="Email"
      placeholder="you@example.com"
      size="sm"
      startContent={<Mail className="text-content-tertiary h-3.5 w-3.5" />}
    />
  </div>
);

export const inputThumbnails: Readonly<Record<string, () => ReactNode>> = {
  checkbox: () => (
    <div className="flex flex-col gap-2.5">
      <Checkbox defaultSelected size="sm">
        Accept terms
      </Checkbox>
      <Checkbox size="sm">Email updates</Checkbox>
    </div>
  ),
  'input-field': renderInputField,
  inputfield: renderInputField,
  radio: () => (
    <div className="flex flex-col gap-2">
      <Radio defaultSelected size="sm" value="opt1">
        Option 1
      </Radio>
      <Radio size="sm" value="opt2">
        Option 2
      </Radio>
    </div>
  ),
  switch: () => (
    <div className="flex flex-col gap-2.5">
      <Switch defaultSelected size="sm">
        Notifications
      </Switch>
      <Switch size="sm">Airplane mode</Switch>
    </div>
  ),
  textarea: () => (
    <div className="w-full max-w-[210px]">
      <Textarea label="Biography" minRows={2} placeholder="Tell us about yourself..." size="sm" />
    </div>
  ),
  'date-range-picker': () => (
    <div className="border-border-base bg-surface flex w-full max-w-[196px] items-center justify-between gap-2 rounded-xl border px-3 py-2 shadow-xs">
      <div className="flex items-center gap-1.5">
        <div className="bg-primary/80 h-1.5 w-10 rounded" />
        <div className="bg-content-muted/50 h-0.5 w-2 rounded" />
        <div className="bg-primary/80 h-1.5 w-10 rounded" />
      </div>
      <div className="border-border-base bg-surface-subtle size-3.5 shrink-0 rounded border" />
    </div>
  ),
  'date-picker': () => (
    <div className="border-border-base bg-surface flex w-full max-w-[180px] items-center justify-between rounded-xl border px-3 py-2 shadow-xs">
      <div className="bg-content-primary/65 h-1.5 w-20 rounded" />
      <div className="border-border-base bg-surface-subtle size-3.5 rounded border" />
    </div>
  ),
  'time-clock-picker': () => (
    <div className="border-border-base bg-surface flex w-full max-w-[180px] items-center justify-between rounded-xl border px-3 py-2 shadow-xs">
      <div className="bg-content-primary/65 h-1.5 w-16 rounded" />
      <div className="border-primary/70 bg-primary-subtle relative size-4 rounded-full border">
        <div className="bg-primary absolute top-1/2 left-1/2 h-1.5 w-px origin-bottom -translate-x-1/2 -translate-y-full rotate-45" />
      </div>
    </div>
  ),
  'time-picker': () => (
    <div className="border-border-base bg-surface flex w-full max-w-[180px] items-center justify-between rounded-xl border px-3 py-2 shadow-xs">
      <div className="bg-content-primary/65 h-1.5 w-16 rounded" />
      <div className="border-border-base bg-surface-subtle size-3.5 rounded-full border" />
    </div>
  ),
  'file-upload': () => (
    <div className="border-border-base bg-surface-subtle/60 flex w-full max-w-[190px] flex-col items-center gap-1.5 rounded-xl border border-dashed px-3 py-3.5">
      <div className="border-border-base bg-surface size-6 rounded-lg border shadow-xs" />
      <div className="bg-content-primary/60 h-1.5 w-20 rounded" />
      <div className="bg-content-muted/35 h-1.5 w-14 rounded" />
    </div>
  ),
  select: () => (
    <div className="w-full max-w-[180px]">
      <Select
        defaultSelectedKey="react"
        items={[
          { id: 'react', label: 'React' },
          { id: 'vue', label: 'Vue' },
        ]}
        label="Framework"
        size="sm"
      />
    </div>
  ),
};
