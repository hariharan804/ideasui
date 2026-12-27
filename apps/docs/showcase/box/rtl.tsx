'use client';

import type { JSX } from 'react';

import { Box, Text } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div dir="rtl">
      <Box
        border
        className="border-s-primary max-w-sm border-s-4"
        p="4"
        radius="lg"
        surface="subtle"
      >
        <Text weight="semibold">حاوية متوافقة مع الاتجاه</Text>
        <Text color="secondary" size="sm">
          يتم عكس الحدود المنطقية والمسافات تلقائياً في وضع RTL.
        </Text>
      </Box>
    </div>
  );
}
