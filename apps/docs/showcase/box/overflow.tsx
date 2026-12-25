'use client';

import { Box, Text } from '@ideasui/react';

export function Overflow() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Text color="muted" size="xs" weight="medium">
          overflow=&quot;auto&quot; (Scrollable)
        </Text>
        <Box
          border
          className="h-32 w-full space-y-2 p-4"
          overflow="auto"
          radius="xl"
          surface="raised"
        >
          {Array.from({ length: 8 }, (_, i) => (
            <Box key={i} border className="px-3 py-2" radius="md" surface="subtle">
              <Text size="xs">Activity event #{i + 1} — scroll to view more</Text>
            </Box>
          ))}
        </Box>
      </div>

      <div className="space-y-1.5">
        <Text color="muted" size="xs" weight="medium">
          overflow=&quot;hidden&quot; (Clipped)
        </Text>
        <Box
          border
          className="h-32 w-full space-y-2 p-4"
          overflow="hidden"
          radius="xl"
          surface="raised"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <Box key={i} border className="px-3 py-2" radius="md" surface="muted">
              <Text className="whitespace-nowrap" size="xs">
                Long horizontal content that is cleanly clipped at the container boundary (#{i + 1})
              </Text>
            </Box>
          ))}
        </Box>
      </div>
    </div>
  );
}
