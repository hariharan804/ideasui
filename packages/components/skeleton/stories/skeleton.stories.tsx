import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';

import { useState } from 'react';

import { Skeleton, SkeletonAvatar, SkeletonButton, SkeletonText } from '../src';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Skeleton>;

function IsLoadedDemo(): JSX.Element {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="flex w-72 flex-col gap-4">
      <button
        className="text-primary w-fit text-xs underline"
        type="button"
        onClick={() => setIsLoaded((value) => !value)}
      >
        Toggle loaded ({isLoaded ? 'loaded' : 'loading'})
      </button>
      <div
        aria-busy={!isLoaded}
        aria-label={isLoaded ? undefined : 'Loading article'}
        className="flex flex-col gap-3"
      >
        <SkeletonText isLoaded={isLoaded} lines={3}>
          <p className="text-content-primary text-sm leading-relaxed">
            Real article content fades in smoothly once loading completes.
          </p>
        </SkeletonText>
        <SkeletonButton isLoaded={isLoaded} size="md">
          <button
            className="bg-primary text-on-primary rounded-lg px-4 py-2 text-sm font-medium"
            type="button"
          >
            Read more
          </button>
        </SkeletonButton>
      </div>
    </div>
  );
}

export const Default: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-3">
      <Skeleton h="6" radius="md" w="full" />
      <Skeleton h="4" radius="md" w="full" />
      <Skeleton h="4" radius="md" w="3/4" />
    </div>
  ),
};

export const AnimationModes: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-8">
      {(['shimmer', 'pulse', 'none'] as const).map((animation) => (
        <div key={animation}>
          <p className="text-content-secondary mb-2 text-xs">animation=&quot;{animation}&quot;</p>
          <div className="flex flex-col gap-2">
            <Skeleton animation={animation} h="4" w="full" />
            <Skeleton animation={animation} h="4" w="3/4" />
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Speed: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-6">
      {(['slow', 'normal', 'fast'] as const).map((speed) => (
        <div key={speed}>
          <p className="text-content-secondary mb-2 text-xs">speed=&quot;{speed}&quot;</p>
          <Skeleton h="5" speed={speed} w="full" />
        </div>
      ))}
    </div>
  ),
};

export const TextVariants: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-8">
      <SkeletonText />
      <SkeletonText lines={5} />
      <SkeletonText lastLineWidth="30%" lines={4} />
    </div>
  ),
};

export const AvatarVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="flex items-end gap-6">
        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
          <SkeletonAvatar key={size} size={size} />
        ))}
      </div>
      <div className="flex items-end gap-6">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <SkeletonAvatar key={size} hasLabel size={size} />
        ))}
      </div>
    </div>
  ),
};

export const ButtonVariants: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <div className="flex items-center gap-4">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <SkeletonButton key={size} size={size} />
        ))}
      </div>
      <SkeletonButton size="md" width="full" />
    </div>
  ),
};

export const IsLoadedTransition: Story = {
  render: () => <IsLoadedDemo />,
};

export const CardSkeleton: Story = {
  render: () => (
    <div className="border-border-base bg-surface w-72 overflow-hidden rounded-xl border shadow-md">
      <Skeleton h="40" radius="none" w="full" />
      <div className="flex flex-col gap-3 p-5">
        <Skeleton h="5" radius="md" w="3/4" />
        <SkeletonText lines={3} />
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <Skeleton h="6" radius="full" w="6" />
            <Skeleton h="3" radius="md" w="20" />
          </div>
          <SkeletonButton size="sm" />
        </div>
      </div>
    </div>
  ),
};

export const ProfileSkeleton: Story = {
  render: () => (
    <div className="border-border-base bg-surface flex w-80 items-center gap-4 rounded-xl border p-4">
      <SkeletonAvatar size="lg" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton h="4" radius="md" w="32" />
        <Skeleton h="3" radius="md" w="24" />
        <Skeleton h="3" radius="md" w="full" />
      </div>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    w: 'full',
    h: '6',
    radius: 'md',
    animation: 'shimmer',
    speed: 'normal',
    color: 'default',
    isLoaded: false,
  },
  render: (args) => (
    <div className="w-64">
      <Skeleton {...args} />
    </div>
  ),
};
