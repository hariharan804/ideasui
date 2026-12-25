'use client';

import { Grid, GridItem, Text } from '@ideasui/react';

export function Spanning() {
  return (
    <Grid className="w-full" cols={3} gap="3" rows={2}>
      <GridItem
        border
        className="flex items-center justify-center"
        p="4"
        radius="md"
        rowSpan={2}
        shadow="sm"
        surface="raised"
      >
        <Text size="xs" weight="semibold">
          rowSpan=2
        </Text>
      </GridItem>
      <GridItem
        border
        className="flex items-center justify-center"
        colSpan={2}
        p="4"
        radius="md"
        shadow="sm"
        surface="raised"
      >
        <Text size="xs" weight="semibold">
          colSpan=2
        </Text>
      </GridItem>
      <GridItem
        border
        className="flex items-center justify-center"
        p="4"
        radius="md"
        surface="muted"
      >
        <Text size="xs">Cell A</Text>
      </GridItem>
      <GridItem
        border
        className="flex items-center justify-center"
        p="4"
        radius="md"
        surface="muted"
      >
        <Text size="xs">Cell B</Text>
      </GridItem>
      <GridItem
        border
        className="flex items-center justify-center"
        colSpan="full"
        p="3"
        radius="md"
        surface="subtle"
      >
        <Text size="xs" weight="medium">
          colSpan=&quot;full&quot;
        </Text>
      </GridItem>
    </Grid>
  );
}
