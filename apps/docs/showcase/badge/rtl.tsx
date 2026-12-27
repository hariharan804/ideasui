'use client';

import type { JSX } from 'react';

import { Avatar, Badge } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-6" dir="rtl">
      <Badge badgeContent="5" color="danger">
        <Avatar name="سارة علي" size="md" />
      </Badge>
      <Badge badgeContent="جديد" color="primary">
        <Avatar name="خالد عمر" size="md" />
      </Badge>
    </div>
  );
}
