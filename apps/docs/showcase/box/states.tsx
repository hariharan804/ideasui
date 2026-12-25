'use client';

import { Box, Button, Text } from '@ideasui/react';

export function States() {
  return (
    <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
      <Box border className="flex flex-col gap-3 p-5" radius="xl" surface="raised">
        <div>
          <Text size="sm" weight="semibold">
            Active Region
          </Text>
          <Text className="mt-1" color="muted" size="xs">
            Interactive controls respond normally.
          </Text>
        </div>
        <Button size="sm">Continue</Button>
      </Box>

      <Box border isDisabled className="flex flex-col gap-3 p-5" radius="xl" surface="raised">
        <div>
          <Text size="sm" weight="semibold">
            Disabled Region
          </Text>
          <Text className="mt-1" color="muted" size="xs">
            Uses isDisabled (aria-disabled + pointer-events-none).
          </Text>
        </div>
        <Button size="sm">Blocked</Button>
      </Box>

      <Box border className="p-4 sm:col-span-2" radius="xl" surface="subtle">
        <Text size="sm" weight="semibold">
          Screen-Reader-Only Content (srOnly)
        </Text>
        <Text className="mt-1" color="muted" size="xs">
          An invisible announcement is rendered below inside this Box using srOnly so screen readers
          announce it without cluttering the visual UI.
        </Text>
        <Box srOnly as="span">
          All workspace services are operational.
        </Box>
      </Box>
    </div>
  );
}
