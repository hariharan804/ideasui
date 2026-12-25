'use client';

import { Box, HStack, Text, VStack } from '@ideasui/react';

export function GapScale() {
  return (
    <VStack className="w-full" gap="5">
      {(['1', '2', '4', '6', '8'] as const).map((gap) => (
        <Box key={gap}>
          <Text color="secondary" size="xs">
            gap=&quot;{gap}&quot;
          </Text>
          <HStack className="mt-1.5" gap={gap}>
            {['A', 'B', 'C'].map((label) => (
              <Box
                key={label}
                border
                align="center"
                display="flex"
                h="9"
                justify="center"
                radius="md"
                shadow="sm"
                surface="raised"
                w="11"
              >
                <Text size="xs" weight="medium">
                  {label}
                </Text>
              </Box>
            ))}
          </HStack>
        </Box>
      ))}
    </VStack>
  );
}
