'use client';

import type { ReactNode } from 'react';

import { Button } from '@ideasui/react';

const renderButtonGroup = (): ReactNode => (
  <Button.Group color="primary" size="sm" variant="outline">
    <Button>One</Button>
    <Button>Two</Button>
    <Button>Three</Button>
  </Button.Group>
);

export const buttonThumbnails: Readonly<Record<string, () => ReactNode>> = {
  button: () => (
    <Button color="primary" size="md" variant="solid">
      Click me
    </Button>
  ),
  'button-group': renderButtonGroup,
  buttongroup: renderButtonGroup,
};
