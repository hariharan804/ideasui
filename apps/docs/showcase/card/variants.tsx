'use client';

import { Card, CardBody, CardDescription, CardTitle, Grid } from '@ideasui/react';

export function Variants() {
  return (
    <Grid cols={2} gap="4" w="full">
      {(['elevated', 'outlined', 'filled', 'ghost'] as const).map((variant) => (
        <Card key={variant} isHoverable variant={variant}>
          <CardBody>
            <CardTitle>{variant.charAt(0).toUpperCase() + variant.slice(1)}</CardTitle>
            <CardDescription>variant=&quot;{variant}&quot;</CardDescription>
          </CardBody>
        </Card>
      ))}
    </Grid>
  );
}
