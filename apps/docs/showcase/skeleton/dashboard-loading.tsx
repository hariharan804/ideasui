'use client';

import {
  Card,
  CardBody,
  Grid,
  HStack,
  Skeleton,
  SkeletonButton,
  SkeletonText,
  VStack,
} from '@ideasui/react';

const STATS = ['stat-1', 'stat-2', 'stat-3'] as const;

export function DashboardLoading() {
  return (
    <VStack
      aria-busy="true"
      aria-label="Loading analytics dashboard"
      className="w-full"
      gap="4"
      role="status"
    >
      <Grid className="w-full" cols={3} gap="3">
        {STATS.map((id) => (
          <Card key={id} size="sm" variant="outlined">
            <CardBody>
              <VStack gap="2">
                <Skeleton h="3" radius="md" w="16" />
                <Skeleton h="6" radius="md" w="24" />
                <Skeleton h="3" radius="md" w="20" />
              </VStack>
            </CardBody>
          </Card>
        ))}
      </Grid>

      <Card className="w-full" variant="outlined">
        <CardBody>
          <VStack gap="4">
            <HStack align="center" justify="between">
              <Skeleton h="5" radius="md" w="36" />
              <SkeletonButton size="sm" />
            </HStack>
            <Skeleton h="36" radius="lg" w="full" />
            <SkeletonText lastLineWidth="45%" lines={2} />
          </VStack>
        </CardBody>
      </Card>
    </VStack>
  );
}
