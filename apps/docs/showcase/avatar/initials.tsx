'use client';

import type { JSX } from 'react';
import { Avatar } from '@ideasui/react';

export default function AvatarInitialsDemo(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-4 p-4">
      <Avatar color="neutral" name="Hariharan" />
      <Avatar color="success" name="Lavanya" />
      <Avatar color="primary" name="Yuva" />
      <Avatar color="warning" name="Sunder" />
      <Avatar color="danger" name="Berlin" />
    </div>
  );
}
