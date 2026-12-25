'use client';

import { HStack, Link } from '@ideasui/react';

export function Sizes() {
  return (
    <HStack align="baseline" gap="6" wrap="wrap">
      <Link href="#sm" size="sm">
        Small
      </Link>
      <Link href="#md" size="md">
        Medium
      </Link>
      <Link href="#lg" size="lg">
        Large
      </Link>
      <Link href="#inherit">Inherited</Link>
    </HStack>
  );
}
