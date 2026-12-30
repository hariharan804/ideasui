'use client';

import { useState } from 'react';
import { Chip, DatePicker } from '@ideasui/react';

const LOCALES = ['en-US', 'en-GB', 'de-DE', 'ja-JP', 'ta-IN'] as const;
const FORMATS: Readonly<Record<string, { label: string; options: Intl.DateTimeFormatOptions }>> = {
  short: { label: 'Short', options: { day: '2-digit', month: '2-digit', year: 'numeric' } },
  medium: { label: 'Medium', options: { day: 'numeric', month: 'short', year: 'numeric' } },
  full: {
    label: 'Full Weekday',
    options: { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' },
  },
};

export function Formats() {
  const [locale, setLocale] = useState<(typeof LOCALES)[number]>('en-US');
  const [formatKey, setFormatKey] = useState<'short' | 'medium' | 'full'>('full');

  return (
    <div className="border-border-base bg-surface flex w-full max-w-md flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-content-secondary me-1 text-xs font-medium">Locale:</span>
        {LOCALES.map((loc) => (
          <Chip
            key={loc}
            color={locale === loc ? 'primary' : 'neutral'}
            isSelected={locale === loc}
            mode="selectable"
            size="sm"
            variant={locale === loc ? 'solid' : 'soft'}
            onChange={() => setLocale(loc)}
          >
            {loc}
          </Chip>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-content-secondary me-1 text-xs font-medium">Format:</span>
        {Object.entries(FORMATS).map(([key, cfg]) => (
          <Chip
            key={key}
            color={formatKey === key ? 'primary' : 'neutral'}
            isSelected={formatKey === key}
            mode="selectable"
            size="sm"
            variant={formatKey === key ? 'solid' : 'soft'}
            onChange={() => setFormatKey(key as 'short' | 'medium' | 'full')}
          >
            {cfg.label}
          </Chip>
        ))}
      </div>

      <DatePicker
        defaultValue="2026-12-28"
        description={`locale="${locale}" with custom Intl.DateTimeFormatOptions.`}
        formatOptions={FORMATS[formatKey]?.options}
        label="Formatted date"
        locale={locale}
      />
    </div>
  );
}
