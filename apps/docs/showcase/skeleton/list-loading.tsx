'use client';

import { Box, Button, Divider, HStack, Skeleton, Text, VStack } from '@ideasui/react';
import { ChevronRight, PackageCheck, Palette, RefreshCw, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

const ITEMS = [
  {
    id: 'tokens',
    title: 'Design token sync completed',
    source: 'theme-v2',
    time: '2m ago',
    icon: Palette,
    iconBg: 'bg-primary-subtle text-primary',
  },
  {
    id: 'a11y',
    title: 'Accessibility audit passed',
    source: '0 violations · CI',
    time: '18m ago',
    icon: ShieldCheck,
    iconBg: 'bg-success-subtle text-success',
  },
  {
    id: 'release',
    title: 'Skeleton package published',
    source: '@ideasui/skeleton',
    time: '1h ago',
    icon: PackageCheck,
    iconBg: 'bg-info-subtle text-info',
  },
] as const;

export function ListLoading() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isLoaded) return;
    const timer = setTimeout(() => setIsLoaded(true), 1400);

    return () => clearTimeout(timer);
  }, [isLoaded]);

  return (
    <Box
      border
      aria-busy={!isLoaded}
      aria-label={isLoaded ? undefined : 'Loading recent activity'}
      className="border-border-base/60 w-full max-w-lg overflow-hidden"
      radius="2xl"
      role="status"
      shadow="sm"
      surface="raised"
    >
      {/* Clean Minimal Header */}
      <HStack align="center" className="px-5 py-3.5" justify="between">
        <HStack align="center" gap="2.5">
          <Text size="sm" weight="semibold">
            Recent activity
          </Text>
          <span className="bg-surface-muted text-content-muted inline-flex h-5 items-center rounded-full px-2 text-[11px] font-medium tabular-nums">
            {isLoaded ? ITEMS.length : '…'}
          </span>
        </HStack>

        <Button
          color="neutral"
          isDisabled={!isLoaded}
          radius="lg"
          size="sm"
          variant="outline"
          onPress={() => setIsLoaded(false)}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoaded ? '' : 'animate-spin'}`} />
          Reload
        </Button>
      </HStack>

      <Divider className="border-border-subtle" />

      {/* Airy Activity Rows */}
      <div className="flex flex-col">
        {ITEMS.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={item.id}>
              {index > 0 ? <Divider className="border-border-subtle mx-5 w-auto" /> : null}
              <div
                className={`group flex items-center gap-3.5 px-5 py-3.5 transition-colors duration-150 ${
                  isLoaded ? 'hover:bg-surface-subtle/60 cursor-pointer' : ''
                }`}
              >
                <Skeleton h="9" isLoaded={isLoaded} radius="lg" w="9">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </div>
                </Skeleton>

                <VStack className="min-w-0 flex-1" gap="0.5">
                  <Skeleton h="4" isLoaded={isLoaded} radius="md" w="3/5">
                    <Text truncate size="sm" weight="medium">
                      {item.title}
                    </Text>
                  </Skeleton>
                  <Skeleton h="3" isLoaded={isLoaded} radius="md" w="2/5">
                    <HStack align="center" gap="1.5">
                      <Text color="secondary" size="xs">
                        {item.source}
                      </Text>
                      <Text color="muted" size="xs">
                        ·
                      </Text>
                      <Text color="muted" size="xs">
                        {item.time}
                      </Text>
                    </HStack>
                  </Skeleton>
                </VStack>

                <Skeleton h="5" isLoaded={isLoaded} radius="full" w="5">
                  <ChevronRight
                    aria-hidden="true"
                    className="text-content-muted group-hover:text-content-primary h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Skeleton>
              </div>
            </div>
          );
        })}
      </div>
    </Box>
  );
}
