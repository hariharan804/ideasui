'use client';

import { Box, Text } from '@ideasui/react';

const RADII = ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;

export function Radius() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {RADII.map((radius) => (
        <Box
          key={radius}
          border
          align="center"
          className="h-16 w-24 shrink-0"
          display="flex"
          justify="center"
          radius={radius}
          shadow="sm"
          surface="raised"
        >
          <Text size="xs" weight="medium">
            {radius}
          </Text>
        </Box>
      ))}
    </div>
  );
}
