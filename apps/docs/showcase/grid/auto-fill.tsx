'use client';

import { Grid, GridItem, Text } from '@ideasui/react';

export function AutoFill() {
  const cards = ['Design', 'Tokens', 'Layout', 'Motion', 'A11y', 'Testing'];

  return (
    <Grid className="w-full" cols="repeat(auto-fill, minmax(140px, 1fr))" gap="3">
      {cards.map((title) => (
        <GridItem
          key={title}
          border
          className="flex h-16 items-center justify-center"
          radius="lg"
          shadow="sm"
          surface="raised"
        >
          <Text size="sm" weight="medium">
            {title}
          </Text>
        </GridItem>
      ))}
    </Grid>
  );
}
