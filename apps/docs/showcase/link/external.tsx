'use client';

import { Link, VStack } from '@ideasui/react';

export function External() {
  return (
    <VStack gap="3">
      <Link isExternal href="https://github.com">
        GitHub (sr-only notice)
      </Link>
      <Link isExternal showExternalIcon href="https://github.com">
        GitHub (with icon)
      </Link>
      <Link isExternal showExternalIcon href="https://example.com" rel="nofollow">
        External with rel=&quot;nofollow&quot;
      </Link>
    </VStack>
  );
}
