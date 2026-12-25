'use client';

import { HStack, Link, Text, VStack } from '@ideasui/react';

export function InCopy() {
  return (
    <VStack className="w-full" gap="4">
      <Text className="max-w-prose" color="primary" size="sm">
        IdeasUI is built on a{' '}
        <Link href="#tokens" variant="underline">
          semantic token system
        </Link>{' '}
        using OKLCH color spaces. Check the{' '}
        <Link isExternal showExternalIcon href="https://github.com" variant="underline">
          GitHub repository
        </Link>{' '}
        to explore the source.
      </Text>
      <nav aria-label="Breadcrumb">
        <HStack align="center" gap="1.5">
          <Link color="neutral" href="#home" size="sm" variant="default">
            Home
          </Link>
          <Text color="muted" size="xs">
            /
          </Text>
          <Link color="neutral" href="#components" size="sm" variant="default">
            Components
          </Link>
          <Text color="muted" size="xs">
            /
          </Text>
          <Text aria-current="page" size="sm" weight="medium">
            Link
          </Text>
        </HStack>
      </nav>
    </VStack>
  );
}
