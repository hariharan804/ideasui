'use client';

import { Box, Grid, GridItem, Stack, Text } from '@ideasui/react';

export function AutoFlowDense() {
  return (
    <Stack className="w-full" gap="5">
      {(['row', 'dense'] as const).map((flow) => (
        <Box key={flow}>
          <Text color="secondary" size="xs">
            autoFlow=&quot;{flow}&quot;
          </Text>
          <Grid autoFlow={flow} className="mt-1.5" cols={3} gap="2">
            <GridItem
              border
              className="flex h-10 items-center justify-center"
              colSpan={2}
              radius="md"
              shadow="sm"
              surface="raised"
            >
              <Text size="xs" weight="semibold">
                Span 2
              </Text>
            </GridItem>
            {['1', '2', '3', '4'].map((item) => (
              <GridItem
                key={item}
                border
                className="flex h-10 items-center justify-center"
                radius="md"
                surface="muted"
              >
                <Text size="xs">{item}</Text>
              </GridItem>
            ))}
          </Grid>
        </Box>
      ))}
    </Stack>
  );
}
