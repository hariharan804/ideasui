'use client';

import { Box, Skeleton, Text, VStack } from '@ideasui/react';

export function Animations() {
  return (
    <VStack className="w-full max-w-xs" gap="5">
      {(['shimmer', 'pulse', 'none'] as const).map((animation) => (
        <Box key={animation}>
          <Text color="secondary" size="xs">
            animation=&quot;{animation}&quot;
          </Text>
          <VStack className="mt-1.5" gap="2">
            <Skeleton animation={animation} h="4" w="full" />
            <Skeleton animation={animation} h="4" w="3/4" />
          </VStack>
        </Box>
      ))}
    </VStack>
  );
}
