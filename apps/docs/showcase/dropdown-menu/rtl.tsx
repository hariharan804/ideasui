'use client';

import type { JSX } from 'react';

import { Button, DropdownMenu } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div dir="rtl">
      <DropdownMenu>
        <DropdownMenu.Trigger>
          <Button variant="outline">خيارات</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="قائمة الخيارات" placement="bottom end">
          <DropdownMenu.Item id="edit">تعديل</DropdownMenu.Item>
          <DropdownMenu.Item id="duplicate">تكرار</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item color="danger" id="delete">
            حذف
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </div>
  );
}
