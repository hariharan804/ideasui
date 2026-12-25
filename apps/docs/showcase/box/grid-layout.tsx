'use client';

import { Box, Text } from '@ideasui/react';

export function GridLayout() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="space-y-1.5">
        <Text color="muted" size="xs" weight="medium">
          Equal Columns (cols={3})
        </Text>
        <Box border className="gap-3 p-4" cols={3} display="grid" radius="xl" surface="subtle">
          {Array.from({ length: 6 }, (_, i) => (
            <Box
              key={i}
              border
              align="center"
              className="p-4"
              display="flex"
              justify="center"
              radius="lg"
              shadow="sm"
              surface="raised"
            >
              <Text size="xs" weight="medium">
                Cell {i + 1}
              </Text>
            </Box>
          ))}
        </Box>
      </div>

      <div className="space-y-1.5">
        <Text color="muted" size="xs" weight="medium">
          Custom Track Template (cols=&quot;200px 1fr&quot;)
        </Text>
        <Box
          border
          className="gap-3 p-4"
          cols="180px 1fr"
          display="grid"
          radius="xl"
          surface="subtle"
        >
          <Box border className="p-4" radius="lg" surface="muted">
            <Text size="xs" weight="semibold">
              Sidebar
            </Text>
            <Text className="mt-1" color="muted" size="xs">
              Fixed 180px track
            </Text>
          </Box>
          <Box border className="p-4" radius="lg" surface="raised">
            <Text size="xs" weight="semibold">
              Main Content
            </Text>
            <Text className="mt-1" color="muted" size="xs">
              Flexible 1fr track adapts to remaining space.
            </Text>
          </Box>
        </Box>
      </div>
    </div>
  );
}
