'use client';

import { Box, Text } from '@ideasui/react';

const SURFACES = [
  { key: 'default', desc: 'Base page canvas' },
  { key: 'subtle', desc: 'Soft tinted region' },
  { key: 'muted', desc: 'Recessed / secondary panel' },
  { key: 'raised', desc: 'Elevated card surface' },
  { key: 'overlay', desc: 'Menus, modals & popovers' },
] as const;

export function Surfaces() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {SURFACES.map(({ key, desc }) => (
        <Box key={key} border className="p-4" radius="lg" surface={key}>
          <Text size="sm" weight="semibold">
            {key}
          </Text>
          <Text className="mt-1" color="muted" size="xs">
            {desc}
          </Text>
        </Box>
      ))}
    </div>
  );
}
