'use client';

import type { JSX } from 'react';

import { Avatar, AvatarGroup } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-6" dir="rtl">
      <Avatar name="أحمد" size="md" />
      <AvatarGroup max={3}>
        <Avatar name="سارة" />
        <Avatar name="عمر" />
        <Avatar name="ليلى" />
        <Avatar name="يوسف" />
      </AvatarGroup>
    </div>
  );
}
