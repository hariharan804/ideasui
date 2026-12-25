'use client';

import { Skeleton, VStack } from '@ideasui/react';

export function Default() {
  return (
    <VStack className="w-full max-w-xs" gap="3">
      <Skeleton h="6" radius="md" w="full" />
      <Skeleton h="4" radius="md" w="full" />
      <Skeleton h="4" radius="md" w="3/4" />
    </VStack>
  );
}
