'use client';

import { Box, Text } from '@ideasui/react';

const COLORS = ['default', 'primary', 'neutral', 'success', 'warning', 'danger'] as const;
const STYLES = ['solid', 'dashed', 'dotted'] as const;

export function Border() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="space-y-2">
        <Text color="muted" size="xs" weight="semibold">
          Semantic Border Colors
        </Text>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {COLORS.map((color) => (
            <Box
              key={color}
              border
              borderColor={color}
              className="px-4 py-3 text-center"
              radius="lg"
              surface="raised"
            >
              <Text size="xs" weight="medium">
                {color}
              </Text>
            </Box>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Text color="muted" size="xs" weight="semibold">
          Line Styles
        </Text>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {STYLES.map((style) => (
            <Box
              key={style}
              border
              borderColor="primary"
              borderStyle={style}
              className="px-4 py-3 text-center"
              radius="lg"
              surface="subtle"
            >
              <Text size="xs" weight="medium">
                borderStyle=&quot;{style}&quot;
              </Text>
            </Box>
          ))}
        </div>
      </div>
    </div>
  );
}
