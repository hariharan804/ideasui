'use client';

import { Box, Text } from '@ideasui/react';

export function Spacing() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <Box border className="p-2" radius="lg" surface="muted">
        <Box border className="p-4 text-center" radius="md" surface="raised">
          <Text size="xs" weight="semibold">
            p=&quot;4&quot;
          </Text>
          <Text className="mt-0.5" color="muted" size="xs">
            Uniform padding
          </Text>
        </Box>
      </Box>

      <Box border className="p-2" radius="lg" surface="muted">
        <Box border className="px-6 py-2 text-center" radius="md" surface="raised">
          <Text size="xs" weight="semibold">
            px=&quot;6&quot; py=&quot;2&quot;
          </Text>
          <Text className="mt-0.5" color="muted" size="xs">
            Axis padding
          </Text>
        </Box>
      </Box>

      <Box border className="p-2" radius="lg" surface="muted">
        <Box border className="mx-6 my-2 p-3 text-center" radius="md" surface="raised">
          <Text size="xs" weight="semibold">
            mx=&quot;6&quot; my=&quot;2&quot;
          </Text>
          <Text className="mt-0.5" color="muted" size="xs">
            Outer margin
          </Text>
        </Box>
      </Box>

      <Box border className="p-2" radius="lg" surface="muted">
        <Box border className="pt-6 pr-8 pb-2 pl-4 text-center" radius="md" surface="raised">
          <Text size="xs" weight="semibold">
            pt / pr / pb / pl
          </Text>
          <Text className="mt-0.5" color="muted" size="xs">
            Directional spacing
          </Text>
        </Box>
      </Box>
    </div>
  );
}
