'use client';

import { Button, Card, CardBody, CardDescription, CardFooter, CardTitle } from '@ideasui/react';

export function Glassmorphism() {
  return (
    <div
      className="flex w-full items-center justify-center rounded-2xl p-8"
      style={{
        background: 'linear-gradient(135deg, oklch(0.56 0.22 272), oklch(0.48 0.19 310))',
      }}
    >
      <Card
        isBlurred
        className="border-common-white/20 bg-common-white/10 max-w-sm border"
        variant="filled"
      >
        <CardBody>
          <CardTitle className="text-on-primary">Frosted glass card</CardTitle>
          <CardDescription className="text-on-primary/80">
            Modern glassmorphism using backdrop-filter blur over rich OKLCH gradients.
          </CardDescription>
        </CardBody>
        <CardFooter>
          <Button
            className="border-common-white/40 bg-common-white/15 text-on-primary hover:bg-common-white/25 border"
            size="sm"
            variant="ghost"
          >
            Learn more
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
