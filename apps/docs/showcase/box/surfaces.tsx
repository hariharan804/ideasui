'use client';

import { Box, Stack, Text } from '@ideasui/react';

export function Surfaces() {
  return (
    <Stack gap="3">
      {(['default', 'muted', 'subtle', 'raised', 'overlay'] as const).map((surface) => (
        <Box key={surface} border p="4" radius="md" surface={surface}>
          <Text size="sm" weight="medium">
            surface=&quot;{surface}&quot;
          </Text>
        </Box>
      ))}
    </Stack>
  );
}
