'use client';

import { HStack, Skeleton, SkeletonButton, SkeletonText, VStack } from '@ideasui/react';

export function PageHeader() {
  return (
    <VStack
      aria-busy="true"
      aria-label="Loading page header"
      className="w-full max-w-lg"
      gap="4"
      role="status"
    >
      <HStack align="center" gap="2">
        <Skeleton h="3" radius="md" w="12" />
        <Skeleton h="3" radius="md" w="3" />
        <Skeleton h="3" radius="md" w="20" />
      </HStack>
      <Skeleton h="8" radius="lg" w="3/4" />
      <SkeletonText lastLineWidth="65%" lines={2} />
      <HStack className="pt-1" gap="3">
        <SkeletonButton size="lg" />
        <SkeletonButton size="lg" />
      </HStack>
    </VStack>
  );
}
