'use client';

import { useState } from 'react';
import {
  Avatar,
  Button,
  Card,
  CardBody,
  Chip,
  HStack,
  Skeleton,
  SkeletonAvatar,
  SkeletonButton,
  Switch,
  Text,
  VStack,
} from '@ideasui/react';

export function ProfileRow() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <VStack className="w-full max-w-md" gap="4">
      <Switch isSelected={isLoaded} size="sm" onChange={setIsLoaded}>
        {isLoaded ? 'Loaded state' : 'Loading state'}
      </Switch>

      <Card className="w-full" variant="outlined">
        <CardBody>
          <div
            aria-busy={!isLoaded}
            aria-label={isLoaded ? undefined : 'Loading team member profile'}
            className="flex items-center gap-3.5"
            role="status"
          >
            <SkeletonAvatar isLoaded={isLoaded} size="lg">
              <Avatar name="Hariharan" size="lg" />
            </SkeletonAvatar>

            <VStack className="min-w-0 flex-1" gap="1.5">
              <HStack align="center" gap="2">
                <Skeleton h="4" isLoaded={isLoaded} radius="md" w="28">
                  <Text size="sm" weight="semibold">
                    Hariharan
                  </Text>
                </Skeleton>
                <Skeleton h="4" isLoaded={isLoaded} radius="full" w="14">
                  <Chip color="success" size="sm" variant="soft">
                    Active
                  </Chip>
                </Skeleton>
              </HStack>
              <Skeleton h="3" isLoaded={isLoaded} radius="md" w="44">
                <Text color="secondary" size="xs">
                  Senior Product Designer · Design Systems
                </Text>
              </Skeleton>
            </VStack>

            <SkeletonButton isLoaded={isLoaded} size="sm">
              <Button color="primary" size="sm" variant="outline">
                Follow
              </Button>
            </SkeletonButton>
          </div>
        </CardBody>
      </Card>
    </VStack>
  );
}
