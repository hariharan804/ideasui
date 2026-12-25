'use client';

import { Box, Link, VStack } from '@ideasui/react';

export function States() {
  return (
    <VStack className="w-full max-w-xs" gap="3">
      <Link isDisabled href="#locked">
        Disabled link (aria-disabled)
      </Link>
      <Link isBold href="#bold">
        Bold primary link
      </Link>
      <Box border overflow="hidden" radius="md">
        {['Dashboard', 'Settings', 'Billing'].map((label) => (
          <Link
            key={label}
            isBlock
            className="hover:bg-surface-muted px-3 py-2"
            color="neutral"
            href={`#${label.toLowerCase()}`}
            variant="ghost"
          >
            {label}
          </Link>
        ))}
      </Box>
    </VStack>
  );
}
