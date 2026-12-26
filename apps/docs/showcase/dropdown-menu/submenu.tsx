'use client';

import type { JSX } from 'react';

import { Button, DropdownMenu } from '@ideasui/react';
import { FileDown, Mail, Share2 } from 'lucide-react';

export function Submenu(): JSX.Element {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <Button variant="outline">Share</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content aria-label="Share options">
        <DropdownMenu.Item id="copy-link" startContent={<Share2 className="size-4" />}>
          Copy Link
        </DropdownMenu.Item>
        <DropdownMenu.Item id="email" startContent={<Mail className="size-4" />}>
          Send via Email
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Submenu label="Export as" startContent={<FileDown className="size-4" />}>
          <DropdownMenu.Item id="pdf">PDF Document</DropdownMenu.Item>
          <DropdownMenu.Item id="csv">CSV Spreadsheet</DropdownMenu.Item>
          <DropdownMenu.Item id="json">JSON Data</DropdownMenu.Item>
        </DropdownMenu.Submenu>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
