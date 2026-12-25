'use client';

import { Grid, GridItem, Text } from '@ideasui/react';

export function Default() {
  return (
    <Grid cols={3} gap="4" w="full">
      <GridItem border colSpan={2} p="4" radius="lg" surface="raised">
        <Text size="sm" weight="medium">
          Spans 2 columns
        </Text>
      </GridItem>
      <GridItem border p="4" radius="lg" surface="muted">
        <Text size="sm">1 column</Text>
      </GridItem>
      <GridItem border p="4" radius="lg" surface="muted">
        <Text size="sm">Column 1</Text>
      </GridItem>
      <GridItem border p="4" radius="lg" surface="muted">
        <Text size="sm">Column 2</Text>
      </GridItem>
      <GridItem border p="4" radius="lg" surface="muted">
        <Text size="sm">Column 3</Text>
      </GridItem>
    </Grid>
  );
}
