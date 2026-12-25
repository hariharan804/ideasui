'use client';

import { Button, Chip, Divider, HStack, Text, VStack } from '@ideasui/react';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <VStack
      border
      align="center"
      className="border-border-base/80 relative w-full overflow-hidden text-center"
      gap="6"
      justify="center"
      px="8"
      py="12"
      radius="2xl"
      shadow="sm"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 60% 50% at 50% 0%, oklch(var(--ideasui-color-primary) / 0.12), transparent 70%)',
      }}
      surface="raised"
    >
      <Chip
        color="primary"
        size="sm"
        startContent={<Sparkles className="h-3 w-3" />}
        variant="soft"
      >
        New Release · v0.1
      </Chip>

      <VStack align="center" className="max-w-md" gap="3">
        <Text as="h3" className="tracking-tight" size="2xl" variant="h3" weight="bold">
          Ship accessible UIs faster
        </Text>
        <Text className="leading-relaxed" color="secondary" size="sm">
          Compose clean, predictable layouts with{' '}
          <strong className="text-content-primary font-medium">Stack</strong>,{' '}
          <strong className="text-content-primary font-medium">HStack</strong>, and{' '}
          <strong className="text-content-primary font-medium">VStack</strong> backed by OKLCH
          semantic tokens.
        </Text>
      </VStack>

      <HStack align="center" gap="3" wrap="wrap">
        <Button color="primary" radius="lg" size="md" variant="solid">
          Get Started
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
        <Button color="neutral" radius="lg" size="md" variant="soft">
          <BookOpen className="h-3.5 w-3.5" />
          Read Docs
        </Button>
      </HStack>

      <HStack
        align="center"
        className="text-content-muted pt-1"
        divider={<Divider className="mx-0 h-3 min-h-0 self-center" orientation="vertical" />}
        gap="3"
        wrap="wrap"
      >
        <Text color="muted" size="xs">
          WCAG 2.1 AA
        </Text>
        <Text color="muted" size="xs">
          OKLCH Tokens
        </Text>
        <Text color="muted" size="xs">
          TypeScript First
        </Text>
      </HStack>
    </VStack>
  );
}
