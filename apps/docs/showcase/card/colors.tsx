'use client';

import { Card, CardBody, CardDescription, CardTitle, Grid } from '@ideasui/react';

export function Colors() {
  return (
    <Grid className="w-full" cols={3} gap="3">
      {(['default', 'primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Card key={color} color={color} size="sm" variant="outlined">
          <CardBody>
            <CardTitle>{color.charAt(0).toUpperCase() + color.slice(1)}</CardTitle>
            <CardDescription>color=&quot;{color}&quot;</CardDescription>
          </CardBody>
        </Card>
      ))}
    </Grid>
  );
}
