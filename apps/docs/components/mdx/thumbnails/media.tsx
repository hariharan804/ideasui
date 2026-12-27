'use client';

import type { ReactNode } from 'react';

import { Avatar, Badge, Chip, Divider, HStack, Image, Link, Text } from '@ideasui/react';

export const mediaThumbnails: Readonly<Record<string, () => ReactNode>> = {
  image: () => (
    <div className="border-border-subtle/80 bg-surface relative overflow-hidden rounded-xl border shadow-xs">
      <Image
        alt="IdeasUI Image preview"
        height={90}
        radius="md"
        src="/IdeasUI-og-image.png"
        style={{ width: 140, height: 84, objectFit: 'cover' }}
        width={140}
      />
    </div>
  ),
  text: () => (
    <div className="flex flex-col items-center gap-1 text-center">
      <Text color="primary" size="lg" variant="h4" weight="bold">
        Typography
      </Text>
      <Text color="tertiary" size="xs" variant="body">
        Accessible &amp; type-safe
      </Text>
    </div>
  ),
  link: () => (
    <HStack gap="4" justify="center">
      <Link
        as={({ className, children }) => <span className={className}>{children}</span>}
        href="#underline"
        size="sm"
        variant="underline"
      >
        Underline
      </Link>
      <Link
        isExternal
        showExternalIcon
        as={({ className, children }) => <span className={className}>{children}</span>}
        href="https://github.com"
        size="sm"
      >
        External
      </Link>
    </HStack>
  ),
  avatar: () => (
    <div className="flex items-center gap-2">
      <Avatar initials="AB" size="sm" />
      <Avatar color="primary" initials="IU" size="md" />
      <Avatar color="success" initials="OK" size="sm" />
    </div>
  ),
  divider: () => (
    <div className="flex w-full max-w-[180px] flex-col gap-3">
      <Divider />
      <Divider label="OR" />
    </div>
  ),
  chip: () => (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Chip color="primary" size="sm" variant="soft">
        React
      </Chip>
      <Chip color="success" size="sm" variant="soft">
        WCAG AA
      </Chip>
    </div>
  ),
  badge: () => (
    <div className="flex items-center justify-center gap-6">
      <Badge bordered badgeContent="5" color="primary" overlap="circular" size="sm">
        <Avatar initials="IU" size="md" />
      </Badge>
      <Badge bordered isDot color="success" overlap="circular" size="md">
        <Avatar initials="OK" size="md" />
      </Badge>
    </div>
  ),
};
