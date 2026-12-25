'use client';

import { Divider, HStack, Link } from '@ideasui/react';

export function WithDivider() {
  return (
    <HStack
      align="center"
      divider={<Divider className="mx-0 h-4 min-h-0 self-center" orientation="vertical" />}
      gap="4"
    >
      <Link href="#home" variant="default">
        Home
      </Link>
      <Link href="#docs" variant="default">
        Docs
      </Link>
      <Link href="#blog" variant="default">
        Blog
      </Link>
    </HStack>
  );
}
