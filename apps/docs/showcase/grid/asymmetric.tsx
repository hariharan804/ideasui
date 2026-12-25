'use client';

import { Box, Grid, GridItem, Stack, Text } from '@ideasui/react';

export function Asymmetric() {
  return (
    <Stack className="w-full" gap="4">
      <Box>
        <Text color="secondary" size="xs">
          cols=&quot;1fr 2fr&quot;
        </Text>
        <Grid className="mt-1" cols="1fr 2fr" gap="3">
          {['1fr', '2fr'].map((label) => (
            <GridItem
              key={label}
              border
              className="flex h-11 items-center justify-center"
              radius="md"
              shadow="sm"
              surface="raised"
            >
              <Text size="xs" weight="medium">
                {label}
              </Text>
            </GridItem>
          ))}
        </Grid>
      </Box>
      <Box>
        <Text color="secondary" size="xs">
          cols=&quot;180px 1fr&quot;
        </Text>
        <Grid className="mt-1" cols="180px 1fr" gap="3">
          {['180px', '1fr'].map((label) => (
            <GridItem
              key={label}
              border
              className="flex h-11 items-center justify-center"
              radius="md"
              surface="muted"
            >
              <Text size="xs" weight="medium">
                {label}
              </Text>
            </GridItem>
          ))}
        </Grid>
      </Box>
    </Stack>
  );
}
