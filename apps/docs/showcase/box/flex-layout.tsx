'use client';

import { Box, Text } from '@ideasui/react';

export function FlexLayout() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="space-y-1.5">
        <Text color="muted" size="xs" weight="medium">
          Row · justify=&quot;between&quot; · align=&quot;center&quot;
        </Text>
        <Box
          border
          align="center"
          className="gap-3 p-4"
          direction="row"
          display="flex"
          justify="between"
          radius="xl"
          surface="subtle"
        >
          <Box border className="px-4 py-2.5" radius="md" shadow="sm" surface="raised">
            <Text size="xs" weight="medium">
              Start
            </Text>
          </Box>
          <Box border className="px-4 py-2.5" radius="md" shadow="sm" surface="raised">
            <Text size="xs" weight="medium">
              Center
            </Text>
          </Box>
          <Box border className="px-4 py-2.5" radius="md" shadow="sm" surface="raised">
            <Text size="xs" weight="medium">
              End
            </Text>
          </Box>
        </Box>
      </div>

      <div className="space-y-1.5">
        <Text color="muted" size="xs" weight="medium">
          Column · align=&quot;stretch&quot;
        </Text>
        <Box
          border
          align="stretch"
          className="gap-2 p-4"
          direction="column"
          display="flex"
          radius="xl"
          surface="subtle"
        >
          <Box border className="px-4 py-2.5" radius="md" surface="raised">
            <Text size="xs" weight="medium">
              Stacked item 1
            </Text>
          </Box>
          <Box border className="px-4 py-2.5" radius="md" surface="raised">
            <Text size="xs" weight="medium">
              Stacked item 2
            </Text>
          </Box>
        </Box>
      </div>

      <div className="space-y-1.5">
        <Text color="muted" size="xs" weight="medium">
          Wrap · max-w-xs
        </Text>
        <Box
          border
          className="max-w-xs gap-2 p-4"
          display="flex"
          radius="xl"
          surface="subtle"
          wrap="wrap"
        >
          {['Layout', 'Spacing', 'Surface', 'Radius', 'Shadow', 'Border'].map((tag) => (
            <Box key={tag} border className="px-3 py-1.5" radius="full" surface="raised">
              <Text size="xs" weight="medium">
                {tag}
              </Text>
            </Box>
          ))}
        </Box>
      </div>
    </div>
  );
}
