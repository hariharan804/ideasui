'use client';

import type { JSX } from 'react';

import { Button, Card, Text } from '@ideasui/react';

export function Shorthand(): JSX.Element {
  return (
    <Card
      hasFooterDivider
      hasHeaderDivider
      className="w-full max-w-md"
      description="Single component shorthand props with automatic header, body, and footer slots."
      footer={
        <>
          <Button size="sm" variant="ghost">
            Dismiss
          </Button>
          <Button size="sm" variant="solid">
            Explore Docs
          </Button>
        </>
      }
      footerJustify="end"
      title="IdeasUI Card"
      variant="outlined"
    >
      <Text className="text-content-secondary text-sm">
        Pass title, description, header, or footer directly to &lt;Card /&gt; without manually
        importing sub-components.
      </Text>
    </Card>
  );
}
