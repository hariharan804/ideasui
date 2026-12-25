'use client';

import { HStack, Link, Text, VStack } from '@ideasui/react';

export function Colors() {
  return (
    <VStack gap="3">
      <HStack gap="4" wrap="wrap">
        {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
          <Link key={color} color={color} href={`#${color}`}>
            {color.charAt(0).toUpperCase() + color.slice(1)}
          </Link>
        ))}
      </HStack>
      <Text color="success" size="sm">
        Account active.{' '}
        <Link color="inherit" href="#billing" variant="underline">
          Manage billing (inherit)
        </Link>
      </Text>
    </VStack>
  );
}
