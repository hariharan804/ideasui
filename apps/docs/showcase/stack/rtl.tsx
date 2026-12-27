'use client';

import type { JSX } from 'react';

import { Box, HStack } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div dir="rtl">
      <HStack gap="3">
        <Box p="3" radius="md" surface="muted">
          البداية
        </Box>
        <Box p="3" radius="md" surface="muted">
          الوسط
        </Box>
        <Box p="3" radius="md" surface="muted">
          النهاية
        </Box>
      </HStack>
    </div>
  );
}
