'use client';

import { Card, CardBody, CardDescription, CardTitle } from '@ideasui/react';

export function Default() {
  return (
    <Card className="w-full max-w-[210px]" size="sm" variant="elevated">
      <CardBody>
        <CardTitle>IdeasUI Card</CardTitle>
        <CardDescription lineClamp={2}>
          Theme-aware surface container with slots and elevation.
        </CardDescription>
      </CardBody>
    </Card>
  );
}
