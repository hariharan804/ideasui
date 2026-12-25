'use client';

import { Box, HStack, Text, VStack } from '@ideasui/react';

export function Justify() {
  return (
    <VStack className="w-full" gap="4">
      {(['start', 'center', 'end', 'between', 'around', 'evenly'] as const).map((justify) => (
        <Box key={justify}>
          <Text color="secondary" size="xs">
            justify=&quot;{justify}&quot;
          </Text>
          <HStack className="mt-1" gap="2" justify={justify} p="2" radius="md" surface="muted">
            {['A', 'B', 'C'].map((label) => (
              <Box
                key={label}
                border
                align="center"
                display="flex"
                h="8"
                justify="center"
                radius="md"
                shadow="sm"
                surface="raised"
                w="10"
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
