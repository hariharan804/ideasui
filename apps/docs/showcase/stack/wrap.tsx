'use client';

import { Box, Chip, HStack, Text } from '@ideasui/react';

export function Wrap() {
  const tags = ['React', 'TypeScript', 'Tailwind v4', 'Vitest', 'Storybook', 'OKLCH', 'WCAG AA'];

  return (
    <Box maxW="80">
      <Text color="secondary" size="xs">
        wrap=&quot;wrap&quot;
      </Text>
      <HStack className="mt-2" gap="2" wrap="wrap">
        {tags.map((tag) => (
          <Chip key={tag} color="primary" size="sm" variant="soft">
            {tag}
          </Chip>
        ))}
      </HStack>
    </Box>
  );
}
