'use client';

import { Box, Grid, GridItem, Stack, Text } from '@ideasui/react';

export function EqualColumns() {
  return (
    <Stack className="w-full" gap="5">
      {([2, 3, 4] as const).map((cols) => (
        <Box key={cols}>
          <Text color="secondary" size="xs">
            cols={cols}
          </Text>
          <Grid className="mt-1.5" cols={cols} gap="3">
            {Array.from({ length: cols }, (_, index) => (
              <GridItem
                key={`${cols}-${index + 1}`}
                border
                className="flex h-11 items-center justify-center"
                radius="md"
                shadow="sm"
                surface="raised"
              >
                <Text size="xs" weight="medium">
                  {index + 1}
                </Text>
              </GridItem>
            ))}
          </Grid>
        </Box>
      ))}
    </Stack>
  );
}
