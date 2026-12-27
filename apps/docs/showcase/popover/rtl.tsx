'use client';

import type { JSX } from 'react';

import { Button, Popover, Text } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div dir="rtl">
      <Popover>
        <Popover.Trigger>
          <Button variant="outline">فتح البطاقة</Button>
        </Popover.Trigger>
        <Popover.Content placement="bottom end">
          <Popover.Header>
            <Popover.Title>إعدادات سريعة</Popover.Title>
          </Popover.Header>
          <Popover.Body>
            <Text color="secondary" size="sm">
              يتكيف موضع النافذة المنبثقة ومحاذاة النص مع وضع RTL.
            </Text>
          </Popover.Body>
        </Popover.Content>
      </Popover>
    </div>
  );
}
