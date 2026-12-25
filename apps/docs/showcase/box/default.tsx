'use client';

import { Box, Text } from '@ideasui/react';

export function Default() {
  return (
    <Box border className="w-full max-w-xs p-6" radius="xl" shadow="md" surface="raised">
      <Text size="sm" weight="semibold">
        Box Container
      </Text>
      <Text className="mt-1.5" color="muted" size="xs">
        A foundational, theme-aware layout primitive powered by IdeasUI OKLCH tokens for surfaces,
        borders, elevation, and spacing.
      </Text>
    </Box>
  );
}
