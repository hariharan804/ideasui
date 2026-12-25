'use client';

import { Box, HStack, Text, VStack } from '@ideasui/react';

export function Align() {
  return (
    <VStack className="w-full" gap="4">
      {(['start', 'center', 'end', 'stretch'] as const).map((align) => (
        <Box key={align}>
          <Text color="secondary" size="xs">
            align=&quot;{align}&quot;
          </Text>
          <HStack align={align} className="mt-1" gap="3" h="16" p="2" radius="md" surface="muted">
            <Box border px="3" py="1.5" radius="md" shadow="sm" surface="raised">
              <Text size="xs">Short</Text>
            </Box>
            <Box border px="3" py="3" radius="md" shadow="sm" surface="raised">
              <Text size="xs">Tall</Text>
            </Box>
            <Box border px="3" py="1.5" radius="md" shadow="sm" surface="raised">
              <Text size="xs">Short</Text>
            </Box>
          </HStack>
        </Box>
      ))}
    </VStack>
  );
}
