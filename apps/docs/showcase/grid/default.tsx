'use client';

import { Grid, GridItem, Text } from '@ideasui/react';

export function Default() {
  return (
    <Grid className="w-full max-w-[200px]" cols={3} gap="2">
      <GridItem
        border
        className="flex h-9 items-center justify-center"
        colSpan={2}
        radius="md"
        shadow="sm"
        surface="raised"
      >
        <Text size="xs" weight="medium">
          Span 2
        </Text>
      </GridItem>
      <GridItem
        border
        className="flex h-9 items-center justify-center"
        radius="md"
        shadow="sm"
        surface="raised"
      >
        <Text size="xs">1</Text>
      </GridItem>
      <GridItem
        border
        className="flex h-9 items-center justify-center"
        radius="md"
        surface="subtle"
      >
        <Text size="xs">2</Text>
      </GridItem>
      <GridItem
        border
        className="flex h-9 items-center justify-center"
        radius="md"
        surface="subtle"
      >
        <Text size="xs">3</Text>
      </GridItem>
      <GridItem
        border
        className="flex h-9 items-center justify-center"
        radius="md"
        surface="subtle"
      >
        <Text size="xs">4</Text>
      </GridItem>
    </Grid>
  );
}
