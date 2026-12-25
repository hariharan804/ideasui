'use client';

import { HStack, Link } from '@ideasui/react';

export function Default() {
  return (
    <HStack gap="4" justify="center">
      <Link href="#underline" size="sm" variant="underline">
        Underline
      </Link>
      <Link isExternal showExternalIcon href="https://github.com" size="sm">
        External
      </Link>
    </HStack>
  );
}
