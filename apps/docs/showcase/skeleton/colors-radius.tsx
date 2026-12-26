'use client';

import { Box, HStack, Skeleton, Text, VStack } from '@ideasui/react';

const COLORS = ['default', 'primary', 'neutral'] as const;
const RADII = ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;

export function ColorsRadius() {
  return (
    <VStack className="w-full max-w-md" gap="6">
      <Box>
        <Text className="mb-2.5" color="secondary" size="xs" weight="medium">
          Base colors
        </Text>
        <VStack gap="2.5">
          {COLORS.map((color) => (
            <div key={color} className="flex items-center gap-3">
              <Text className="w-16 shrink-0" color="muted" size="xs">
                {color}
              </Text>
              <Skeleton color={color} h="5" radius="md" w="full" />
            </div>
          ))}
        </VStack>
      </Box>

      <Box>
        <Text className="mb-2.5" color="secondary" size="xs" weight="medium">
          Radius scale
        </Text>
        <HStack align="end" gap="3" wrap="wrap">
          {RADII.map((radius) => (
            <VStack key={radius} align="center" gap="1.5">
              <Skeleton h="10" radius={radius} w="10" />
              <Text color="muted" size="xs">
                {radius}
              </Text>
            </VStack>
          ))}
        </HStack>
      </Box>
    </VStack>
  );
}
