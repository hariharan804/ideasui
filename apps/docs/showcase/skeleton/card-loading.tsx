'use client';

import {
  Avatar,
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  HStack,
  Skeleton,
  SkeletonAvatar,
  SkeletonButton,
  SkeletonText,
  Text,
  VStack,
} from '@ideasui/react';
import { useState } from 'react';

export function CardLoading() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <VStack align="start" className="w-full max-w-xs" gap="3">
      <Button
        color="primary"
        size="sm"
        variant="soft"
        onPress={() => setIsLoaded((value) => !value)}
      >
        {isLoaded ? 'Show loading state' : 'Simulate loaded'}
      </Button>
      <Card className="w-full" variant="outlined">
        <Skeleton h="32" isLoaded={isLoaded} radius="none" w="full">
          <Box
            align="center"
            display="flex"
            h="32"
            justify="center"
            style={{
              background: 'linear-gradient(135deg, oklch(0.56 0.22 272), oklch(0.48 0.19 310))',
            }}
          >
            <Text className="text-on-primary" size="sm" weight="semibold">
              Loaded Media Banner
            </Text>
          </Box>
        </Skeleton>
        <CardBody>
          <SkeletonText isLoaded={isLoaded} lastLineWidth="55%" lines={3}>
            <Text size="sm" weight="semibold">
              IdeasUI Design System
            </Text>
            <Text color="secondary" size="xs">
              Content crossfades in smoothly when loading completes with zero layout shift.
            </Text>
          </SkeletonText>
        </CardBody>
        <CardFooter hasDivider justify="between">
          <HStack align="center" gap="2">
            <SkeletonAvatar isLoaded={isLoaded} size="sm">
              <Avatar name="Jane Doe" size="sm" />
            </SkeletonAvatar>
            <Skeleton h="3" isLoaded={isLoaded} w="20">
              <Text size="xs" weight="medium">
                Jane Doe
              </Text>
            </Skeleton>
          </HStack>
          <SkeletonButton isLoaded={isLoaded} size="sm">
            <Button color="primary" size="sm" variant="solid">
              View
            </Button>
          </SkeletonButton>
        </CardFooter>
      </Card>
    </VStack>
  );
}
