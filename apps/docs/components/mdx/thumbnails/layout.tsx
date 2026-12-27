'use client';

import type { ReactNode } from 'react';

import {
  Box,
  Card,
  CardBody,
  CardDescription,
  CardTitle,
  Grid,
  GridItem,
  HStack,
  Text,
} from '@ideasui/react';

export const layoutThumbnails: Readonly<Record<string, () => ReactNode>> = {
  box: () => (
    <Box
      border
      className="w-full max-w-[180px] text-center"
      p="4"
      radius="xl"
      shadow="sm"
      surface="raised"
    >
      <Text size="sm" weight="medium">
        Box Container
      </Text>
      <Text color="muted" size="xs">
        Layout primitive
      </Text>
    </Box>
  ),
  stack: () => (
    <HStack gap="2">
      {['A', 'B', 'C'].map((label) => (
        <Box
          key={label}
          border
          align="center"
          display="flex"
          h="10"
          justify="center"
          radius="lg"
          shadow="sm"
          surface="raised"
          w="12"
        >
          <Text size="sm" weight="medium">
            {label}
          </Text>
        </Box>
      ))}
    </HStack>
  ),
  grid: () => (
    <Grid className="w-full max-w-[180px]" cols={3} gap="2">
      <GridItem
        border
        className="flex h-8 items-center justify-center"
        colSpan={2}
        radius="md"
        shadow="sm"
        surface="raised"
      >
        <Text size="xs" weight="medium">
          Span 2
        </Text>
      </GridItem>
      <GridItem
        border
        className="flex h-8 items-center justify-center"
        radius="md"
        shadow="sm"
        surface="raised"
      >
        <Text size="xs">1</Text>
      </GridItem>
      {['2', '3', '4'].map((item) => (
        <GridItem
          key={item}
          border
          className="flex h-8 items-center justify-center"
          radius="md"
          surface="subtle"
        >
          <Text size="xs">{item}</Text>
        </GridItem>
      ))}
    </Grid>
  ),
  card: () => (
    <Card className="w-full max-w-[190px]" size="sm" variant="elevated">
      <CardBody>
        <CardTitle>IdeasUI Card</CardTitle>
        <CardDescription lineClamp={2}>Surface container with slots and elevation.</CardDescription>
      </CardBody>
    </Card>
  ),
};
