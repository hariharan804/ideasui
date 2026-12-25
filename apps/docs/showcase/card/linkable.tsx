'use client';

import { Card, CardBody, CardTitle, Grid, Text } from '@ideasui/react';

const POSTS = [
  { href: '#post-1', tag: 'Guide', date: 'Jan 12', title: 'Getting started with IdeasUI' },
  { href: '#post-2', tag: 'Tokens', date: 'Jan 18', title: 'OKLCH color systems explained' },
  { href: '#post-3', tag: 'A11y', date: 'Jan 24', title: 'Building accessible components' },
  { href: '#post-4', tag: 'CSS', date: 'Feb 01', title: 'Tailwind v4 recipes deep dive' },
] as const;

export function Linkable() {
  return (
    <Grid className="w-full" cols={2} gap="4">
      {POSTS.map((post) => (
        <Card key={post.href} isHoverable isLinkable href={post.href} size="sm">
          <CardBody>
            <div className="flex items-center gap-2">
              <Text color="primary" size="xs" weight="medium">
                {post.tag}
              </Text>
              <Text color="muted" size="xs">
                · {post.date}
              </Text>
            </div>
            <CardTitle as="h3">{post.title}</CardTitle>
          </CardBody>
        </Card>
      ))}
    </Grid>
  );
}
