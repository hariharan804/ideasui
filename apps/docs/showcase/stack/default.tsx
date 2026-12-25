'use client';

import { Box, HStack, Text } from '@ideasui/react';

export function Default() {
  return (
    <HStack gap="2">
      {['A', 'B', 'C'].map((label) => (
        <Box
          key={label}
          border
          align="center"
          display="flex"
          h="10"
          justify="center"
          radius="lg"
          shadow="sm"
          surface="raised"
          w="12"
        >
          <Text size="sm" weight="medium">
            {label}
          </Text>
        </Box>
      ))}
    </HStack>
  );
}
