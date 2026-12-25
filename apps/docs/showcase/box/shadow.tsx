'use client';

import { Box, Text } from '@ideasui/react';

const SHADOWS = ['none', 'sm', 'md', 'lg', 'xl'] as const;

export function Shadow() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-4">
      {SHADOWS.map((shadow) => (
        <Box
          key={shadow}
          border
          align="center"
          className="h-20 w-28 shrink-0"
          display="flex"
          justify="center"
          radius="xl"
          shadow={shadow}
          surface="raised"
        >
          <Text size="xs" weight="medium">
            {shadow}
          </Text>
        </Box>
      ))}
    </div>
  );
}
