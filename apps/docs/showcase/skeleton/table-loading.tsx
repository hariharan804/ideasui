'use client';

import { Box, Skeleton, Text } from '@ideasui/react';

const ROWS = ['r1', 'r2', 'r3', 'r4', 'r5'] as const;

export function TableLoading() {
  return (
    <Box
      border
      aria-busy="true"
      aria-label="Loading users table"
      className="w-full overflow-hidden"
      radius="xl"
      role="status"
      surface="raised"
    >
      <div className="border-border-base bg-surface-subtle grid grid-cols-[2fr_1.2fr_1fr_auto] items-center gap-4 border-b px-4 py-3">
        <Text color="secondary" size="xs" weight="semibold">
          Member
        </Text>
        <Text color="secondary" size="xs" weight="semibold">
          Role
        </Text>
        <Text color="secondary" size="xs" weight="semibold">
          Status
        </Text>
        <Text color="secondary" size="xs" weight="semibold">
          Action
        </Text>
      </div>

      {ROWS.map((rowId, index) => (
        <div
          key={rowId}
          className="border-border-base grid grid-cols-[2fr_1.2fr_1fr_auto] items-center gap-4 border-b px-4 py-3.5 last:border-b-0"
        >
          <div className="flex items-center gap-2.5">
            <Skeleton h="7" radius="full" w="7" />
            <Skeleton h="3.5" radius="md" w={index % 2 === 0 ? '3/4' : '2/3'} />
          </div>
          <Skeleton h="3.5" radius="md" w="3/4" />
          <Skeleton h="5" radius="full" w="16" />
          <Skeleton h="7" radius="md" w="12" />
        </div>
      ))}
    </Box>
  );
}
