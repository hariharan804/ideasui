'use client';

import { Card, CardBody, CardDescription, CardTitle, Stack } from '@ideasui/react';

export function Sizes() {
  return (
    <Stack className="w-full max-w-md" gap="4">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Card key={size} size={size} variant="outlined">
          <CardBody>
            <CardTitle>Size: {size}</CardTitle>
            <CardDescription>
              Padding and typography scale for size=&quot;{size}&quot;.
            </CardDescription>
          </CardBody>
        </Card>
      ))}
    </Stack>
  );
}
