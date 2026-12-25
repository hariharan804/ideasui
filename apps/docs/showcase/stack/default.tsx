'use client';

import { Box, HStack, Text, VStack } from '@ideasui/react';

export function Default() {
  return (
    <VStack gap="4" w="full">
      <HStack gap="3">
        {['Alpha', 'Beta', 'Gamma'].map((label) => (
          <Box key={label} border px="4" py="2" radius="md" surface="raised">
            <Text size="sm" weight="medium">
              {label}
            </Text>
          </Box>
        ))}
      </HStack>
    </VStack>
  );
}
