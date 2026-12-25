'use client';

import { HStack, Link } from '@ideasui/react';

export function Default() {
  return (
    <HStack gap="6" wrap="wrap">
      <Link href="#default" variant="default">
        Default
      </Link>
      <Link href="#underline" variant="underline">
        Underline
      </Link>
      <Link href="#hover" variant="hover-underline">
        Hover underline
      </Link>
      <Link isExternal showExternalIcon href="https://github.com">
        External Link
      </Link>
    </HStack>
  );
}
