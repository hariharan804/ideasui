'use client';

import { Box, Button, Chip, Text } from '@ideasui/react';

export function CardComposition() {
  return (
    <Box
      border
      className="w-full max-w-sm overflow-hidden"
      radius="2xl"
      shadow="md"
      surface="raised"
    >
      <Box className="border-b px-5 py-4" surface="subtle">
        <div className="flex items-center justify-between gap-2">
          <Text size="sm" weight="semibold">
            Design Tokens v2
          </Text>
          <Chip className="shrink-0" color="success" size="sm" variant="soft">
            Stable
          </Chip>
        </div>
        <Text className="mt-1" color="muted" size="xs">
          Unified OKLCH palette across light and dark themes.
        </Text>
      </Box>

      <Box className="space-y-3 px-5 py-4">
        <div className="grid grid-cols-2 gap-2.5">
          <Box border className="p-3" radius="lg" surface="muted">
            <Text color="muted" size="xs">
              Components
            </Text>
            <Text className="mt-0.5" size="md" weight="semibold">
              18
            </Text>
          </Box>
          <Box border className="p-3" radius="lg" surface="muted">
            <Text color="muted" size="xs">
              Surface Tokens
            </Text>
            <Text className="mt-0.5" size="md" weight="semibold">
              5
            </Text>
          </Box>
        </div>
      </Box>

      <Box className="flex items-center justify-end gap-2 border-t px-5 py-3" surface="default">
        <Button size="sm" variant="ghost">
          Dismiss
        </Button>
        <Button size="sm">Explore Docs</Button>
      </Box>
    </Box>
  );
}
