'use client';

import { HStack, Link } from '@ideasui/react';

export function Variants() {
  return (
    <HStack gap="5" wrap="wrap">
      {(['default', 'underline', 'hover-underline', 'ghost'] as const).map((variant) => (
        <Link key={variant} href={`#${variant}`} variant={variant}>
          {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </Link>
      ))}
    </HStack>
  );
}
