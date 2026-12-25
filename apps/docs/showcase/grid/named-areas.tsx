'use client';

import { Grid, GridItem, Text } from '@ideasui/react';

export function NamedAreas() {
  return (
    <Grid
      border
      areas='"sidebar header" "sidebar main" "sidebar footer"'
      className="w-full"
      cols="140px 1fr"
      gap="0"
      overflow="hidden"
      radius="xl"
      rows="44px 1fr 40px"
      style={{ height: 220 }}
    >
      <GridItem area="sidebar" p="3" surface="muted">
        <Text color="secondary" size="xs" weight="semibold">
          Sidebar
        </Text>
      </GridItem>
      <GridItem area="header" className="flex items-center" px="4" shadow="sm" surface="raised">
        <Text size="sm" weight="semibold">
          Header
        </Text>
      </GridItem>
      <GridItem area="main" p="4" surface="default">
        <Text color="secondary" size="xs">
          Main content area
        </Text>
      </GridItem>
      <GridItem area="footer" className="flex items-center" px="4" surface="muted">
        <Text color="muted" size="xs">
          Footer
        </Text>
      </GridItem>
    </Grid>
  );
}
