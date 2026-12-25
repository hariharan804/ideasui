'use client';

import {
  Button,
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardMedia,
  CardTitle,
  Chip,
} from '@ideasui/react';

export function Media() {
  return (
    <Card isHoverable className="max-w-xs" variant="elevated">
      <CardMedia
        isZoomed
        alt="IdeasUI preview banner"
        aspectRatio="16/9"
        src="/IdeasUI-og-image.png"
      />
      <CardBody>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>IdeasUI Design System</CardTitle>
          <Chip className="shrink-0" color="success" size="sm" variant="soft">
            Ready
          </Chip>
        </div>
        <CardDescription lineClamp={2}>
          Hover the card to smoothly zoom the media slot while lifting the surface elevation.
        </CardDescription>
      </CardBody>
      <CardFooter hasDivider justify="between">
        <span className="text-content-secondary text-xs">OKLCH Tokens</span>
        <Button color="primary" size="sm" variant="solid">
          Explore
        </Button>
      </CardFooter>
    </Card>
  );
}
