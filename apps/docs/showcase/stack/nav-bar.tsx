'use client';

import { Button, HStack, Link, Text } from '@ideasui/react';

export function NavBar() {
  return (
    <HStack
      border
      align="center"
      as="header"
      className="w-full"
      justify="between"
      px="5"
      py="3"
      radius="xl"
      shadow="sm"
      surface="raised"
    >
      <Text size="md" weight="bold">
        IdeasUI
      </Text>
      <HStack aria-label="Demo navigation" as="nav" gap="5">
        <Link color="neutral" href="#docs" size="sm" variant="default">
          Docs
        </Link>
        <Link color="neutral" href="#components" size="sm" variant="default">
          Components
        </Link>
        <Link color="neutral" href="#blog" size="sm" variant="default">
          Blog
        </Link>
      </HStack>
      <HStack gap="2">
        <Button color="neutral" size="sm" variant="ghost">
          Sign in
        </Button>
        <Button color="primary" size="sm" variant="solid">
          Get started
        </Button>
      </HStack>
    </HStack>
  );
}
