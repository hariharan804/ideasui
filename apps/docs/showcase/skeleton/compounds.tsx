'use client';

import { HStack, SkeletonAvatar, SkeletonButton, SkeletonText, VStack } from '@ideasui/react';

export function Compounds() {
  return (
    <VStack className="w-full max-w-sm" gap="6">
      <HStack align="end" gap="4">
        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
          <SkeletonAvatar key={size} hasLabel size={size} />
        ))}
      </HStack>
      <SkeletonText lastLineWidth="45%" lines={4} />
      <HStack gap="3">
        <SkeletonButton size="sm" />
        <SkeletonButton size="md" />
        <SkeletonButton size="lg" />
      </HStack>
    </VStack>
  );
}
