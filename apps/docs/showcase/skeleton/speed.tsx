'use client';

import { Box, Skeleton, Text, VStack } from '@ideasui/react';

const SPEEDS = [
  { id: 'slow', label: 'slow', duration: '2.5s' },
  { id: 'normal', label: 'normal (default)', duration: '1.5s' },
  { id: 'fast', label: 'fast', duration: '0.8s' },
] as const;

export function Speed() {
  return (
    <VStack className="w-full max-w-sm" gap="5">
      {SPEEDS.map(({ id, label, duration }) => (
        <Box key={id}>
          <div className="mb-1.5 flex items-center justify-between">
            <Text color="secondary" size="xs" weight="medium">
              speed=&quot;{label}&quot;
            </Text>
            <Text color="muted" size="xs">
              {duration}
            </Text>
          </div>
          <Skeleton h="5" radius="md" speed={id} w="full" />
        </Box>
      ))}
    </VStack>
  );
}
